#!/bin/sh
# Builds the installable package as the given version and checks it.
# Used by both CI and the release workflow.
set -eu
if [ $# -ne 1 ]; then
  echo "Usage: sh scripts/build.sh <version>" >&2
  exit 1
fi
node scripts/package.mjs "$1"
npm install --no-audit --no-fund
npx tsc -p tsconfig.build.json
sh scripts/check.sh
