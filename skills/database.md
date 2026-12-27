# Database skill (MongoDB + Mongoose)

Adapted from mongodb/agent-skills (mongodb-schema-design).
`AGENTS.md` and `PRD.md` win over this file.

## Design
- Data read together is stored together. Design from the screens and queries.
- Embed small, bounded data read with its parent (`suggested`, `history`).
- Reference data that grows without limit or is read on its own (`comments`, users).
- A document cannot exceed 16 MB, so avoid unbounded arrays.
- Follow the collections in `PRD.md`.

## Schemas
- Types, required fields, enums, length limits and `timestamps: true`.
- `unique` is an index, not a validator: turn error `11000` into 409.
- Ask before changing the shape of existing data, and suggest a backup first.

## Indexes
- Add the indexes in `PRD.md`. Add others only for a real query.
- Remove nothing without asking. Check queries with `.explain()`.

## Safe queries and updates
- Never pass raw request data into a query.
- Put the role filter inside the query.
- Claim or change status in one atomic update that filters on the old state. No match means 409.
- Push the `history` entry in that same update. Use `runValidators: true`.
- Ticket numbers come from `counters` with `$inc` and `upsert`.
- `.lean()` for read-only queries, `populate` only needed fields, paginate with a stable sort.
- Never drop or bulk delete data without asking.