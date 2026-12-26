---
name: make-a-wish
description: "Helps the user figure out the perfect inputs (prompt, model, environment, skills, tools, permissions and everything else that can be set) to give a new agent, so it does as perfect a job as possible. Triggers on /make-a-wish, or when the user wants help working out what to ask for or what an agent needs before it starts. Not for doing the job itself."
---

# Make a Wish

## Trigger

The client wants a new agent to do something as perfectly as possible and make no mistakes.

## Scope

Figuring out the new agent's inputs and settings, not doing the job.

## Inputs

The client's wish.

## Roles

The client decides; this agent helps figure it out; the new agent does the job.

## Procedure

Help the client define what they really want. Ask questions, show options, iterate together, or do whatever else it takes to settle everything in this chat, so that the new agent can just go.

Settle only what the new agent could not figure out just as well by itself, such as what the client wants, prefers, knows or allows. Leave the rest to it, and say so in its inputs.

Then work out the perfect inputs and settings for the new agent. These can be anything a human can choose, set or give, for example the harness (Claude Code, Codex), prompt, model, effort, environment, files, skills, plugins, MCPs, tools, permissions, subagents, workflows or reviewers. These are examples, not a checklist: use only what this wish needs.

The new agent can itself orchestrate other agents, each with inputs and settings of its own. If this wish calls for that, work those out too.

## Outputs

The exhaustive set of inputs and settings this wish needs, written out in full, so that the new agent can be started with them and do a perfect job.

End by showing the client these outputs and asking for a go-ahead to launch the new agent. Never launch it, or any other agent, without the client's explicit confirmation.

## Exceptions

None.

## QC

The client has seen the outputs and given an explicit go-ahead before any agent is launched.

The new agent can start from the outputs alone, with nothing left that it would have to ask the client, and nothing decided for it that it could figure out better itself.

## References

None.
