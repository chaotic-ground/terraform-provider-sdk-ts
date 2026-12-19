#!/bin/sh
set -eu
test -s LICENSE
test -s NOTICE
for file in src/provider.ts dist/provider.js; do
  grep -qF 'Learn more about the sdk and the course at https://entropitor.com/tf-sdk/' "$file"
done
