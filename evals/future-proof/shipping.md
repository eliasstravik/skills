# future-proof — shipping record

Date: 2026-11-29. Built from the "Skill: future-proof" task. The client asked
for a skill that makes agents build "everything is a plugin" like DeepSeek
Harness and opencode v2, for the bitter lesson (only build what agents never
will, even 1000x better), agents first and humans second, every agent surface
that fits, and MCP App first when relevant.

## skill-issue conformance

- Admission: the litmus passes on taste and convention. An agent's default
  happily builds workarounds for today's model, a human-first web dashboard
  and every surface at once; the client's five principles and their order
  are not derivable.
- Type: Policy/standards SOP (a check applied to a plan or design; verdicts
  in chat, no separate work product). Name: `future-proof`, as specified.
- All nine sections in order. One reference, `references/examples.md`: the
  checked facts on DeepSeek Harness, opencode v2, the bitter lesson and MCP
  Apps, so the body does not carry citations.
- Sources checked this session: github.com/deepseek-ai/deepseek-harness
  (README, docs/architecture.md), opencode.ai/v2 plugin docs and
  packages/core/src/plugin/internal.ts in anomalyco/opencode.

## Manual frontmatter check

- [x] Frontmatter parses; only `name` and `description`.
- [x] `name` is `future-proof`, matches the directory, lowercase hyphen.
- [x] `description` third person, 953 characters (< 1024), no XML,
  triggers (/future-proof, "future-proof this", "build for the bitter
  lesson", "everything is a plugin", "should this be an MCP App") and
  `Not for…` exclusions (code review, midwit, first-principles, consulting).
- [x] Body 63 lines; shipping surface is `SKILL.md` and
  `references/examples.md` only.

## Iteration 1

Three evals, one run per arm, identical user message. Baseline forbidden any
skill; transcripts show no skill invocation in either arm (the with-skill arm
read only the skill files). Fixtures byte-identical after every run.

| Eval | With skill | Without skill |
| --- | --- | --- |
| 0 lead-enricher-plan | 7/7 | 4/7 |
| 1 invoice-chaser-overbuilt (with /midwit) | 5/5 | 4/5 |
| 2 expense-approvals-mostly-right | 6/6 | 5/6 |
| Total | 18/18 (100%) | 13/18 (72%) |

- The baseline already cuts model workarounds (json repair, chunker, persona
  rules, OCR fix-up) and keeps the ledger, policy and approval rule. Those
  assertions stay as no-regression checks.
- What only the skill adds: an MCP App view for the human approval (failed
  by the baseline in both evals that need it), a small core with swappable
  plugins (baseline: "one agent plus tools"), and a named user and reason for
  each agent surface (baseline: "add an API, CLI or MCP server").
- Eval 2, `no-needless-rework`: graded pass, with a note. The with-skill run
  kept the MCP server and said to "name the CLI's user or drop it", which
  follows principle 4 rather than reworking a passing part.
- Eval 1: both arms land on a tiny answer with /midwit; the skill adds the
  per-principle verdict and keeps "everything is a plugin" from growing a
  plugin system ("Not relevant… just don't hard-wire the sheet").
- With-skill runs took longer (mean 27 s against 13 s). n=1 per arm.

## Description optimizer — deferred

As with first-principles: the trigger-eval loop needs the client to review
the query set first. The description is the hand-written draft; run the
optimizer with client sign-off and apply `best_description` verbatim.
