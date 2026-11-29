#!/bin/sh
# Static check of the page's structure, run from anywhere: one column (no sidebar), no "Decisions so far"
# drawer, no question arrows or search box, one accent (blue) and no other colour in the shell, and the
# page skeleton in references/page-contract.md carrying the shell's exact tokens and the blue .now outline.
# Exit 0 and no output on pass, else one line per failed rule. The rendered side is redesign.check.js.
cd "$(dirname "$0")/../.." || exit 2
exec python3 - skills/consulting/assets/index.html skills/consulting/references/page-contract.md <<'PY'
import re, sys
shell, contract = (open(p, encoding="utf-8").read() for p in sys.argv[1:3])
fails = []
css = "".join(re.findall(r"<style>(.*?)</style>", shell, re.S))
for pat, why in [(r"Decisions so far|class=\"sofar\"|<details", "a \"Decisions so far\" drawer"),
                 (r"<dialog|type=\"search\"|Find a question", "a search box or dialog"),
                 (r"Previous question|Next question", "question arrows"),
                 (r"c2410c|fb923c|--ok\b|--muted\b", "the old orange or green tokens")]:
    if re.search(pat, shell): fails.append("shell has " + why)
if re.search(r"<aside|class=\"side\"", shell) or re.search(r"\.split\b|\.side\b|grid-template-columns:clamp", css): fails.append("shell has a sidebar")
root = re.findall(r":root\{[^}]*\}", css)
if not any("--accent:#0070f3" in r for r in root) or "--accent:#3291ff" not in css:
    fails.append("shell accent is not #0070f3 / #3291ff")
def grey(h):
    h = h.lstrip("#"); h = "".join(c * 2 for c in h) if len(h) == 3 else h[:6]
    v = [int(h[i:i + 2], 16) for i in (0, 2, 4)]; return max(v) - min(v) <= 12
odd = sorted({c for c in re.findall(r"#[0-9a-fA-F]{3,8}\b", shell) if not grey(c) and c.lower() not in ("#0070f3", "#3291ff")})
if odd: fails.append("shell has colours other than the accent: " + ", ".join(odd))
m = re.search(r"## Page skeleton.*?```html\n(.*?)```", contract, re.S)
if not m: fails.append("page-contract.md has no skeleton")
else:
    sk = m.group(1)
    def toks(s): return re.findall(r":root\{color-scheme:light dark;[^}]*\}", s)
    if toks(sk)[:1] != toks(css)[:1] or not toks(sk): fails.append("skeleton light tokens differ from the shell's")
    dk = lambda s: re.findall(r"prefers-color-scheme:dark\)\{:root\{[^}]*\}", s)[:1]
    if dk(sk) != dk(css) or not dk(sk): fails.append("skeleton dark tokens differ from the shell's")
    if ".now{outline:2px solid var(--accent);outline-offset:3px" not in sk: fails.append("skeleton .now is not a 2px accent outline at 3px")
    if re.search(r"c2410c|fb923c", sk): fails.append("skeleton has the old orange")
print("\n".join(fails)); sys.exit(1 if fails else 0)
PY
