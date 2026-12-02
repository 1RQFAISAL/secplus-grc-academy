#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! lsof -iTCP:8080 -sTCP:LISTEN -t >/dev/null 2>&1; then
  nohup python3 -m http.server 8080 >/dev/null 2>&1 &
  sleep 1
fi
open "http://localhost:8080/index.html"
