---
name: future-proof
description: "Triggers on /future-proof or when the user asks whether a plan, design, product or codebase will hold up as agents get far better, more plentiful and cheaper: \"future-proof this\", \"will this survive better models\", \"build for the bitter lesson\", \"agent-first design\", \"everything is a plugin\", \"which agent surfaces (plugin, MCP, CLI, skill, SDK/API) should this have\", \"should this be an MCP App\". It checks the thing against five principles (tiny core with everything as a plugin; only build what agents never will; agents first, humans second; fit the agent surfaces that fit; MCP App first when people must see or act) and gives a verdict per principle with the change each failure needs. Works alone or alongside /midwit, /first-principles and /consulting. Not for general code review, picking the simplest or null option on its own (midwit), clean-slate redesign without these principles (first-principles), or interview-led planning (consulting)."
---

# Future-proof

## Trigger

Apply this standard to the plan, design, product or code the client invokes it on, and to follow-ups on that same thing, until the client ends it.

## Scope

It judges what to build and where it plugs in; it does not implement, and carrying a change out still needs the client's usual approvals.
Alongside /midwit, the smaller of two passing answers wins; alongside /first-principles, these principles are part of the fundamental truths; inside /consulting, apply them to each option and to the plan.

## Inputs

- The thing at hand and its goal, as the client states them.
- Who uses it today and who will: which agents, which people, how often.
- [Reference examples](references/examples.md) of the principles done well.

## Roles

The agent checks and gives verdicts; the client owns the goal and decides what changes.

## Procedure

Assume agents get 1000x better, more plentiful and cheaper. Check every part against the five principles, in order:

1. **Everything is a plugin.** The core only loads plugins and connects them; every feature, built-in ones too, is a plugin that can be swapped, turned off or replaced from config. Pass: the email-verify vendor is one plugin among others, picked in config. Fail: a fixed 14-step chain where adding a step means editing the core. Scale it to the thing: a one-person script needs no plugin system, only no hard-wired vendor or step.
2. **Build what agents never will.** Keep what stays stable and gets more valuable as agents improve: ground-truth data and records of where it came from, connections holding the owner's credentials, permissions and human approvals enforced in code, the owner's own policy, taste and goals, and the interfaces agents call. Cut what a better model replaces: output repair, hand-tuned prompts and few-shots, chunking for small context windows, if/else rules overriding the model's judgement, fixed step chains, re-rank "smart modes". When cutting would break today's model, keep it thin, behind a plugin, labelled with the model weakness it covers so it is easy to delete. Pass: the policy is a plain document the agent reads. Fail: 300 lines of rules because last spring's model chose badly.
3. **Agents first, humans second.** The main user is an agent: every action has a typed call, results are structured, errors say what to do next. People steer, approve and look. Fail: "agents can use the dashboard with a browser".
4. **Fit the agent surfaces that fit.** Pick each surface only for a user who will use it, and name that user:
   - **Skill**: the know-how for doing the job well; almost always.
   - **MCP server**: an agent must call tools or reach data or credentials it should not hold.
   - **CLI**: scripts, CI and coding agents with a shell; often a thin wrapper of the same calls.
   - **Plugin** for an agent host (Claude Code, Codex, opencode): bundles skill, MCP and hooks for that host's users.
   - **SDK/API**: other programs build on it; only when they really will.
   One core, many thin surfaces over the same calls. Fail: an SDK, a marketplace and a mobile app for one freelancer's ten invoices.
5. **MCP App first, when people must see or act.** Approving, reviewing, choosing or looking at rich results shows as an MCP App view inside agents like Claude and Codex, beside the conversation; a separate web app is extra, never the only place. Pass: the finance lead approves the expense in the view the agent opened. Fail: a "go to the dashboard and click Approve" link.

Then give the verdict: for each principle, Pass, Fail or Not relevant, with the parts it covers and, for each Fail, the change in one line. End with the most important change first.

## Outputs

The verdict per principle and the ordered list of changes, in chat; no separate work product.

## Exceptions

- The goal or the users are unclear: ask the client before judging.
- A principle does not fit the thing (no human ever sees it, so no MCP App): say Not relevant and why, never force it.

## QC

- Confirm every part of the thing was checked against every principle.
- Confirm each kept part gets more valuable as agents improve, and each cut part names the weakness a better model removes.
- Confirm each chosen surface names its user, and no surface was added only because it exists.
- Confirm the answer is no bigger than the thing needs.

## References

Read [examples](references/examples.md) when the client asks how the principles are done in practice, or before citing DeepSeek Harness, opencode v2, the bitter lesson or MCP Apps.
