#!/usr/bin/env bash
# A disabled service must reject requests before validation or provider calls.
set -euo pipefail

case "$1" in
  dev) suffix=-dev ;;
  prod) suffix= ;;
  *) echo "Expected dev or prod" >&2; exit 1 ;;
esac

body=$(mktemp)
trap 'rm -f "$body"' EXIT
check_service() {
  local service="$1$suffix" url="https://api$suffix.briananderson.xyz/$2"
  local disabled status
  disabled=$(gcloud run services describe "$service" --region "$REGION" --format=json |
    jq -r 'any(.spec.template.spec.containers[0].env[]?; .name == "AI_ENABLED" and .value == "false")')
  if [[ "$disabled" == true ]]; then
    status=$(curl -sS -o "$body" -w '%{http_code}' --max-time 30 \
      --header 'Content-Type: application/json' --data '{}' "$url")
    [[ "$status" == 503 ]] && jq -e '.code == "ai_disabled"' "$body" >/dev/null || {
      echo "$service did not return the expected disabled response" >&2
      exit 1
    }
    if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
      echo "${1}_disabled=true" >> "$GITHUB_OUTPUT"
    fi
    echo "::warning::$service is intentionally disabled. Model behavior remains unverified."
    return
  fi
  local attempt
  for attempt in 1 2 3 4 5; do
    status=$(curl -sS --max-time 125 --header 'Content-Type: application/json' \
      --data "$3" -o "$body" -w '%{http_code}' "$url") || status=000
    if [[ "$status" == 200 ]]; then
      jq -e "$4" "$body" >/dev/null 2>&1 || {
        echo "$service returned an unexpected response" >&2
        return 1
      }
      return
    fi
    # A rejected model request (e.g. exhausted prepaid credits) needs operator
    # action. Never print provider details or the response body in CI.
    if [[ "$status" == 503 ]] && jq -e '.code == "ai_unavailable"' "$body" >/dev/null 2>&1; then
      echo "$service model request rejected. Check the Gemini HTTP status in Cloud Run logs." >&2
      return 1
    fi
    case "$status" in
      000|408|429|5??)
        if [[ "$attempt" -lt 5 ]]; then
          sleep 5
          continue
        fi
        ;;
    esac
    echo "$service smoke failed (HTTP $status)" >&2
    return 1
  done
}

check_service chat chat '{"message":"ping"}' '.response | type == "string" and length > 0'
check_service fitfinder fit-finder '{"jobDescription":"Senior TypeScript developer with React and Node experience"}' '.analysis.fitScore | type == "number"'
