#!/bin/sh
# Run in Replit's Shell:  sh sync.sh
# Brings down website changes from GitHub, then sends Replit's own
# "Published your App" commits back up, so the Git panel shows 0.
# Needs the GITHUB_TOKEN secret (a GitHub token for keals-kitchen only).
set -e
git pull --no-rebase --no-edit origin main
git -c credential.helper= push "https://x-access-token:${GITHUB_TOKEN}@github.com/Bertcarder/keals-kitchen.git" main
git fetch -q origin
git status -sb | head -1
