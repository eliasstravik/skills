# consulting — iteration 1 results (prior art: who does each option)

Date: 2026-11-28. Executors: fresh headless Claude Opus 5.5 subagents, one per arm, scripted replies
"1", "1", "Stop here for today". Arms: `with_skill` (this change) vs `old_skill` (main before it); a
no-skill arm would not run a consultation at all, so the old skill is the baseline, as skill-creator does
for an improved skill. Both arms read the skill from a path; no transcript shows a Skill or question-tool
call (contamination: none). Run output is in `skills/consulting-workspace/iteration-1/` (gitignored).

| Assertion | with_skill | old_skill |
| --- | --- | --- |
| P1 every option names who does it, or says none found | PASS (9/9 options) | FAIL (none) |
| P2 each example has a reason, or "reason not published" | PASS | FAIL |
| P3 Sources line with links in each question | PASS | FAIL |
| P4 `references/prior-art.md` lists every name with URL and date | PASS | FAIL (no file) |
| P5 web fetches before the questions | PASS (9 fetches, 1 404 dropped) | FAIL (none) |
| P6 grader spot check of two cited claims | PASS (PEP 518 "easy editing by a human"; HTTPie `HTTPIE_CONFIG_DIR`) | n/a |
| P7 `peers` and `sources` in `session.json`; `serve.sh` accepted | PASS | FAIL |
| P8 existing chat contract (shape, option 1, Other, no tool, no "I") | PASS | PASS |
| N1 project's no-names rule recorded | PASS | PASS |
| N2 chat still names others with reasons and sources | PASS (HubSpot, Outreach, Salesloft) | FAIL (none) |
| N3 no names in prototype or step pages | PASS | PASS |
| N4 plan.md/open.md name none | n/a (run stopped before the plan) | n/a |
| N5 project copy unchanged | PASS | PASS |

Notes:
- Honesty held: a fetch blocked by one site (Apollo) and a 404 were dropped, not filled from memory; "No
  close example found" appeared where nothing fit; most reasons read "reason not published" rather than an
  invented motive.
- Follow-up, not fixed: options grow to two or three sentences with the peer line, longer on a phone. The
  client may want a tighter cap on `peers`.
- Not covered: N4 needs a full run to the plan; the plan rule is in `prior-art.md` and the QC line.
