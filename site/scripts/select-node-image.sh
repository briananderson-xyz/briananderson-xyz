#!/usr/bin/env bash
# Run from site/functions. Keep the Dockerfile as the sole source of the image digest.
set -euo pipefail
image=$(sed -n 's/^ARG NODE_IMAGE=//p' Dockerfile)
[[ "$image" =~ ^node:[0-9.]+-slim@sha256:[0-9a-f]{64}$ ]] || {
  echo "Expected a pinned Node slim image in Dockerfile" >&2
  exit 1
}

# Check the layers too. A public mirror can evict an image at any time.
mirror="mirror.gcr.io/library/node@${image##*@}"
if docker pull --platform linux/amd64 "$mirror" >&2; then
  echo "$mirror"
else
  echo "Node mirror unavailable, using the same digest on Docker Hub" >&2
  echo "$image"
fi
