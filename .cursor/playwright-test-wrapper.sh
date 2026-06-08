#!/bin/bash
cd "$(dirname "$0")/.." || exit 1
exec npx playwright run-test-mcp-server "$@"
