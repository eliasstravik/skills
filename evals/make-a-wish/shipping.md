# make-a-wish: shipping record

Date: 2026-12-26.

- Admission: the client's own definition of the job (figure out the inputs, never do the work) and of what counts as an input.
- Type: Task SOP, verb-first name, all nine sections in order.
- Kept to one line per section at the client's request. Earlier drafts of 750 to 900 words, with fixed steps, question rules and an output format, were rejected as too prescriptive.
- Frontmatter parses; third person; 352 characters; positive and negative triggers.

## Trigger test

`trigger-eval.json`: 20 messages, 3 runs each, claude-opus-5-6. Result: 19 of 20 (9 of 10 should start, 10 of 10 should not).
Miss, 0 of 3: the "messy idea for an iOS app" message. The client accepted it.

skill-creator's `run_eval.py` shares one project folder between parallel workers, so several identical copies of the skill are visible and only one counts. Scores fall to about 1 in 5. Each run here had its own folder.

## Deviations

- The description is hand-written and tested, not the optimizer's `best_description`, which was about three times longer. The client chose the short one.
- No with-skill versus no-skill comparison has been run yet, so better results are unproven.
