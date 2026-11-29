# Examples

Checked November 2026. Cite these, not memory; re-check before quoting numbers.

## Everything is a plugin

**DeepSeek Harness** (github.com/deepseek-ai/deepseek-harness, CLI `dsh`, developer preview). Its tagline is "Everything is a Plugin". Its architecture doc: "Every part of the product is a plugin … including the model adapter, the tool registry, the session log, and the agent loop itself, so each is replaceable from configuration," and "There is no privileged core to patch." Built on the Cordis plugin framework: each plugin adds services, typed events and reversible effects to a shared context (`ctx.tools`, `ctx.sessions`, `ctx.agentLoop`), and all of it is undone when the plugin unloads. Hooks are waterfalls that call `next()`. Front ends (web, headless, SDK, ACP) are separate bundles of plugins.

**opencode v2** (opencode.ai/v2, repo anomalyco/opencode). A plugin is `Plugin.define({ id, setup(ctx) })` with a server, TUI and GUI part. Hooks go on the domain that owns the operation, e.g. `ctx.tool.hook("execute.before")`, `ctx.permission.hook("evaluate")`. Every built-in tool (read, edit, grep, shell, webfetch…), agent, command and provider is registered as a plugin with a stable id, and a user can turn a built-in off in config with a `-` prefix. Unlike DeepSeek Harness, the plugins run on a fixed core of services (session, tool, provider, bus, permission, config); it does not claim everything is a plugin.

The lesson from both: the core loads and connects; features, even the shipped ones, use the same plugin door as anyone else's.

## The bitter lesson

Rich Sutton, "The Bitter Lesson" (2019): over 70 years, general methods that use more computation beat methods that build in human knowledge, by a large margin, and the built-in knowledge ends up in the way. For products: hand-built help for the model's current weaknesses gets replaced; what the model cannot supply (the owner's data, credentials, approvals, policy and goals) does not.

## MCP Apps

An official MCP extension: an MCP server ships an interactive HTML view as a `ui://` resource tied to a tool, and the host renders it in the conversation, where the user can act on it and the view can call the server's tools. Supporting hosts include Claude and other MCP clients; check the host's own docs for the current list before promising one.
