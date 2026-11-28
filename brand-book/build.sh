#!/bin/sh
# Assemble the brand book from its parts. index.html is what gets published.
cd "$(dirname "$0")"
cat src/01-head.html src/02-strategy.html src/03-identity.html src/04-packaging.html src/05-spaces.html src/06-digital.html src/07-apps.html > index.html
{ printf '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body style="margin:0">'; cat index.html; printf '</body></html>'; } > _preview.html
