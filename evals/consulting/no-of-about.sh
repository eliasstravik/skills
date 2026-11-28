#!/bin/sh
# Fails when the old up-front count ("of about", "more to come") is anywhere in the shipped skill
# or its eval sources. Exit 0 and no output on pass.
cd "$(dirname "$0")/../.." || exit 2
hits=$(grep -rniE "of about|more to come" skills/consulting evals/consulting --exclude-dir=runs --exclude=no-of-about.sh --exclude=open-count.check.js)
[ -z "$hits" ] && exit 0
echo "$hits"; exit 1
