#!/bin/sh
# Install Herdr App (and herdr-core) with Herdr's own installer when it is missing.
# Running Herdr's installer again would update the app, so an existing install is left alone:
# the app keeps itself current from then on.
set -eu
if command -v herdr-app >/dev/null 2>&1 || [ -x "$HOME/.local/bin/herdr-app" ]; then
  echo "Herdr App is installed: $(herdr-app --version 2>/dev/null || echo "$HOME/.local/bin/herdr-app")"
  exit 0
fi
installer=$(mktemp)
trap 'rm -f "$installer"' EXIT
# Downloaded whole before it runs, so a dropped connection never runs half a script.
curl -fsSL --retry 3 https://releases.herdr.dev/app/install.sh -o "$installer"
sh "$installer"
