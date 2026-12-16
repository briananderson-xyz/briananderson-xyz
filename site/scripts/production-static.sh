#!/usr/bin/env bash
# Run from site/. Only mutable, already-public site files enter the recovery archive.
set -euo pipefail
umask 077
bucket=gs://briananderson.xyz
archive="${RUNNER_TEMP:?}/previous-site.tar.gz"
immutable='^(_app/immutable/|content-index\.[0-9a-f]+\.json$)'
# Keep all cached versions available. Publish the pointer last in both directions.
separate='^(_app/immutable/|content-index(-latest|\.[0-9a-f]+)?\.json$)'

validate_site() {
  local dir=$1 name
  for name in index.html resume/index.html projects/index.html blog/index.html _app/version.json content-index.json; do
    [[ -s "$dir/$name" ]] || { echo "Missing required site file: $name" >&2; return 1; }
  done
  jq -e '.version | type == "string" and length > 0' "$dir/_app/version.json" >/dev/null || return 1
  jq -e '(.projects | length > 0) and (.blog | length > 0)' "$dir/content-index.json" >/dev/null || return 1
  jq -er 'select(.hash | test("^[a-f0-9]{8}$")) |
    select(.filename == ("content-index." + .hash + ".json")) | .filename' "$dir/content-index-latest.json"
}

case "${1:-}" in
  snapshot)
    dir=$(mktemp -d "$RUNNER_TEMP/site-backup.XXXXXXXX")
    gcloud storage rsync "$bucket/" "$dir/" --recursive --exclude="$immutable"
    filename=$(validate_site "$dir")
    gcloud storage cp "$bucket/$filename" "$dir/$filename"
    cmp "$dir/$filename" "$dir/content-index.json"
    tar -czf "$archive" -C "$dir" .
    (cd "$RUNNER_TEMP" && shasum -a 256 previous-site.tar.gz >previous-site.sha256)
    exit 0
    ;;
  unpack) ;;
  publish|restore)
    [[ "${CONFIRMATION:-}" == DEPLOY_PRODUCTION ]] || { echo "Missing deployment confirmation" >&2; exit 1; }
    ;;
  *) echo "Expected snapshot, publish or restore" >&2; exit 1 ;;
esac

if [[ "$1" == restore || "$1" == unpack ]]; then
  (cd "$RUNNER_TEMP" && shasum -a 256 -c previous-site.sha256)
  dir="$RUNNER_TEMP/restored-site"
  mkdir "$dir"
  tar -xzf "$archive" -C "$dir"
else
  dir=build
  [[ -d "$dir/_app/immutable" ]]
fi
filename=$(validate_site "$dir")
cmp "$dir/$filename" "$dir/content-index.json"
if [[ "$1" == unpack ]]; then exit 0; fi
long='public, max-age=31536000, immutable'
short='public, max-age=60, must-revalidate'
if [[ "$1" == publish ]]; then
  gcloud storage rsync "$dir/_app/immutable" "$bucket/_app/immutable" --recursive --cache-control="$long"
fi
gcloud storage cp "$dir/$filename" "$bucket/$filename" --cache-control="$long"
gcloud storage rsync "$dir/" "$bucket/" --recursive --checksums-only \
  --delete-unmatched-destination-objects --exclude="$separate" --cache-control="$short"
gcloud storage cp "$dir/content-index.json" "$bucket/content-index.json" --cache-control="public, max-age=300, must-revalidate"
gcloud storage cp "$dir/content-index-latest.json" "$bucket/content-index-latest.json" --cache-control="$short"
