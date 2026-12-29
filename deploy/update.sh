#!/bin/bash
# Puts the newest main on the NUC. Run by portfolio-update.timer; does nothing when main has not moved.
# The image build runs the site's tests, and a version that does not come up healthy is swapped back.
set -euo pipefail
cd "$(dirname "$0")/.."
export CONFIG="${CONFIG:-$HOME/.config/portfolio}" HOST_UID="$(id -u)"
exec 9>"$CONFIG/update.lock"; flock -n 9 || exit 0
git fetch -q origin main
new=$(git rev-parse origin/main); old=$(cat "$CONFIG/live" 2>/dev/null || true)
[ "$new" = "$old" ] && exit 0
[ "$new" = "$(cat "$CONFIG/failed" 2>/dev/null || true)" ] && { echo "$new failed before, waiting for a newer one"; exit 0; }
git reset -q --hard "$new"
up() { TAG="$1" docker compose -f deploy/compose.yml up -d --wait --wait-timeout 60; }
if docker build -q -f deploy/Dockerfile -t "portfolio-site:$new" . && up "$new"; then
  echo "$new" > "$CONFIG/live"; echo "live: $new"
  docker images portfolio-site --format '{{.Tag}}' | grep -vxF -e "$new" -e "${old:-none}" | sed 's/^/portfolio-site:/' | xargs -r docker rmi >/dev/null || true
  docker image prune -f --filter label=portfolio=build >/dev/null || true
else
  echo "$new" > "$CONFIG/failed"; echo "FAILED: $new"
  [ -n "$old" ] && up "$old"
  exit 1
fi
