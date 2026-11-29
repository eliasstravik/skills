#!/bin/sh
# Fails when an older count wording ("of about", "more to come", or "<d> decided, <o> open") is anywhere in
# the shipped skill or its eval sources. The count is "Question <n> of <m>". Exit 0 and no output on pass.
cd "$(dirname "$0")/../.." || exit 2
hits=$(grep -rniE "of about|more to come|decided, *[<0-9]|<decided>" skills/consulting evals/consulting --exclude-dir=runs --exclude=no-of-about.sh --exclude=open-count.check.js --exclude=redesign.check.js --exclude=shipping.md --exclude=iteration-1-results.md)
[ -z "$hits" ] && exit 0
echo "$hits"; exit 1
