# Invoice chaser — idea

I'm a freelancer. About 6 clients, 10 invoices a month, all in one
spreadsheet (Google Sheets: client, amount, sent date, paid yes/no). I want
something that tells me each Monday which invoices are more than 14 days
unpaid and drafts a polite reminder email for each one, which I send myself.

My first sketch:
- A TypeScript SDK and a public REST API so others could build on it.
- A plugin system with a marketplace for reminder "tones".
- An MCP server, a CLI, a Claude Code plugin, a VS Code extension, a Slack
  bot and a mobile app.
- A web dashboard with charts of days-to-pay per client.
