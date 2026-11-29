# Expense approvals — design

For a 40-person company. Employees submit expenses (amount, category,
receipt photo). Agents do most of the work: read the receipt, fill the form,
check it against the expense policy, and flag anything odd. A finance
person approves or rejects anything over 500 EUR; the rest is approved
automatically if the policy check passes.

## Parts

1. **Ledger** — every expense, every decision, who or what made it, the
   policy version it was checked against, and the receipt file. Append-only.
2. **Policy** — the expense policy as a plain text document the finance team
   edits. The agent reads it on each check; there is no rules engine.
3. **Accounting connector** — posts approved expenses to the accounting
   system with the company's own credentials, kept server-side.
4. **Approval rule** — over 500 EUR needs a named human's approval; the
   agent cannot approve its own flagged items. Enforced in code, not prompt.
5. **Receipt reader** — today a fine-tuned OCR model plus a 200-line
   post-processor that fixes dates and currency symbols the model misreads.
6. **Interfaces** — an MCP server with tools (`submit_expense`,
   `list_pending`, `decide`), a CLI wrapping the same calls, and a separate
   web page where the finance person reviews pending items and clicks
   Approve or Reject.
