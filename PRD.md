# PRD: Helpdesk Ticket System

## 1. Overview
Users raise support tickets, the system suggests category and priority, and agents resolve them while everyone can track status.

**Problem:** Complaints sent by phone or chat get lost and have no owner.

**Stack:** React (Vite) + Tailwind, Node.js + Express 5, MongoDB (Mongoose)

## 2. Goals and non-goals
**Goals**
- Every ticket has a number, owner, status and history.
- Category and priority are suggested automatically and can be changed.
- Overdue tickets are easy to spot.

**Non-goals (v1)**
- Email integration, live chat, file attachments, ML model training.

## 3. Roles
| Action | User | Agent | Admin |
|---|---|---|---|
| Create ticket | Yes | Yes | Yes |
| View tickets | Own | Assigned + unassigned | All |
| Public comment | Own | Visible tickets | All |
| Internal note | No | Yes | Yes |
| Self-assign | No | Unassigned only | Yes |
| Assign to others | No | No | Yes |
| Change category / priority | No | Own assigned | Yes |
| Manage user roles | No | No | Yes |

Signup creates a `user`. Admin promotes agents. First admin comes from a seed script.

## 4. Features
| ID | Feature | Acceptance criteria |
|---|---|---|
| F1 | Auth and roles | Each role sees only what the table allows |
| F2 | Create ticket | Title 5-120 chars, description 10-2000 chars; gets number like `TKT-0001` |
| F3 | Suggestion | Category and priority are pre-filled before submit |
| F4 | List | Filter by status, priority, category; search by title; paginated |
| F5 | Assignment | Two agents cannot both claim one ticket |
| F6 | Status workflow | Invalid change returns 409 |
| F7 | Comments | Internal notes are never sent to a `user` |
| F8 | History | Who changed what and when |
| F9 | Dashboard | Counts by status and category, overdue, average resolution time |

## 5. Status workflow
```
open -> assigned -> in_progress -> resolved -> closed
                        ^              |
                        +-- reopened --+
```
| From | To | Who |
|---|---|---|
| open | assigned | Agent (self) or Admin |
| assigned | in_progress | Assigned agent or Admin |
| in_progress | resolved | Assigned agent or Admin (resolution note required) |
| resolved | closed | Requester or Admin |
| resolved | in_progress | Requester (reason required) |

Keep this table as one object on the server. Do not scatter `if` checks.

**Target time by priority:** critical 4 h, high 24 h, medium 72 h, low 120 h. `dueAt = createdAt + target`, recalculated if priority changes. A ticket is overdue if it is not resolved/closed and `now > dueAt`.

## 6. Architecture
```
React  ->  Express API  ->  MongoDB
```
One backend service. Category and priority suggestion is a plain function inside Express.

## 7. Database
**users**
```js
{ name, email /* unique */, passwordHash, role: 'user'|'agent'|'admin', createdAt }
```
**tickets**
```js
{
  number,                 // unique
  title, description,
  category, priority,
  suggested: { category, priority, matched: [String] },
  status,
  requester,              // ObjectId -> users
  assignee,               // ObjectId -> users, null
  resolutionNote,
  dueAt, resolvedAt, closedAt,
  history: [{ by, action, from, to, at }],
  createdAt, updatedAt
}
```
**comments**
```js
{ ticket, author, body, internal: Boolean, createdAt }
```
**counters**
```js
{ _id: 'ticket', seq: Number }
```

**Indexes:** unique `users.email`, unique `tickets.number`, `{requester, createdAt}`, `{assignee, status}`, `{ticket, createdAt}` on comments.

- Ticket number: `findOneAndUpdate` with `$inc` and `upsert` on counters, so numbers never repeat.
- Self-assign: update with filter `{ _id, assignee: null, status: 'open' }`. If nothing matched, return 409.

## 8. API
| Method | Route | Purpose |
|---|---|---|
| POST | /api/auth/signup, /login, /logout | Auth |
| GET | /api/auth/me | Current user |
| POST | /api/tickets/suggest | Preview category and priority |
| POST | /api/tickets | Create |
| GET | /api/tickets?status=&priority=&category=&q=&page= | List (scoped by role) |
| GET | /api/tickets/:id | Detail |
| PATCH | /api/tickets/:id/assign | Assign |
| PATCH | /api/tickets/:id/status | Change status |
| PATCH | /api/tickets/:id | Change category / priority |
| GET, POST | /api/tickets/:id/comments | Comments |
| GET | /api/users | Admin: list users |
| PATCH | /api/users/:id/role | Admin: change role |
| GET | /api/dashboard | Admin/Agent stats |

Error format: `{ "error": { "code": "...", "message": "..." } }`

## 9. Category and priority suggestion
`suggest(title, description)` in `server/src/services/suggest.js`

Input: `"WiFi not working"`, `"Whole team cannot connect"`

Output:
```json
{ "category": "network", "priority": "high", "matched": ["wifi", "cannot connect", "whole team"] }
```

**Rule-based, so you can explain every result**
- Categories: `hardware`, `software`, `network`, `account`, `other`
- Each category has a keyword list. Title matches count 2, description matches count 1. Highest score wins; tie or no match gives `other`.
- Priority: `critical` (server down, data loss, security breach), `high` (cannot, not working, whole team), `low` (request, suggestion, when possible), otherwise `medium`.
- Match whole words or phrases, ignoring case.

The server calls this again on create and stores the result in `suggested`, so you can measure how often the user kept the suggestion. This is not machine learning.

## 10. Screens
1. Login / Signup
2. New ticket (with suggestion)
3. Ticket list with filters
4. Ticket detail (timeline, comments, actions allowed for your role)
5. Dashboard
6. Admin: users and roles

Include loading, empty and error states, and a mobile layout.

## 11. Security
- bcrypt; JWT in `httpOnly`, `SameSite=Lax` cookie (`Secure` in production); same origin through a proxy or rewrite
- Ownership check on every ticket route; return 404 for tickets the user may not see
- zod validation, and accept only listed fields (no `req.body` passed straight to Mongoose)
- Escape user text used in regex search
- `helmet`, login rate limit, secrets in `.env`

## 12. Project structure

| Path | What it has / does |
|---|---|
| `AGENTS.md` | Rules every agent and developer follows |
| `PRD.md` | What we are building (this file) |
| `PHASES.md` | Phase-wise tasks and progress, updated after every phase |
| `src/client/` | React frontend |
| `src/server/` | Express API |
| `skills/` | Guides for frontend, backend, database, X and AIML |
| `tools/check.sh` | Health check |
| `tools/handoff.sh` | Makes a clean zip for sharing |

**Env** (`src/server/.env`): `MONGO_URI`, `JWT_SECRET`

## 13. Tests that matter
- Workflow table: every valid and invalid change
- Two agents claiming the same ticket
- Internal note hidden from user
- Suggestion samples for each category

## 14. Interview questions to prepare
- Why MongoDB here? Why is history embedded but comments separate?
- How did you stop two agents from claiming one ticket?
- How does the suggestion work, and where does it fail?
- What are indexes and which did you add?

## 15. Resume line (use only after you build it)
> Built a role-based helpdesk (MERN) with a controlled ticket workflow and rule-based category/priority suggestion.

*Use dummy data only.*

## 16. Deployment plan
| Part | Where |
|---|---|
| React | Vercel, root `src/client`; rewrite `/api/*` to the API URL |
| Express | Render web service, root `src/server`; health path `/api/health` |
| Database | MongoDB Atlas |

1. Create the database and copy its connection string.
2. Set environment variables on the host, never in git.
3. Deploy the API, then the frontend.
4. Test login on the live link.

Free plans can sleep or have limits. Check the current limits before a demo.

## 17. Tool commands

Run from the project root (Ubuntu).

First time only:
```bash
sudo apt install zip unzip
git init
```

Health check (files, secrets in git, lint, tests, build, running services):
```bash
bash tools/check.sh
```
`FAIL` must be fixed. `SKIP` means that part does not exist or is not running yet.

Clean zip for another developer or AI agent:
```bash
bash tools/handoff.sh
```
The zip is saved in `handoff/`. It leaves out `node_modules`, `.git`, `.env` files, builds, logs and uploads.
