# Backend skill (Node + Express)

Adapted from addyosmani/agent-skills (api-and-interface-design).
`AGENTS.md` and `PRD.md` win over this file.

## Structure
- Express 5 with routes, controllers, middleware and services kept separate.
- `app.js` builds the app, `server.js` connects the database and listens.
- One error handler, registered last. Async errors reach it automatically in Express 5.

## Contract first
- Before coding a route, state its input, output and error codes. Follow the `PRD.md` route table.
- One error format: `{ "error": { "code", "message" } }`. No stack traces to clients.
- 400 invalid input, 401 not logged in, 403 role not allowed, 404 missing or hidden, 409 conflict.
- Keep response field names and shapes consistent. Add fields rather than changing or removing them.
- Expose only what the client needs. Never return `passwordHash`.

## Input
- Validate body, params, query and environment variables with zod at the boundary.
- Accept only listed fields. Never pass raw `req.body` on.
- `req.query` is read-only in Express 5: put parsed values in `res.locals`.

## Behaviour
- Check login, role and ownership on the server.
- `PATCH` changes only the fields sent.
- Paginate lists as `{ items, page, total }` with a maximum page size.
- A repeated or simultaneous request must not corrupt data: use atomic conditions.
- Secrets come from environment variables. Add new names to `.env.example`.