# Phase Tracker: Helpdesk Ticket System

Details are in `PRD.md`.

Each task has two boxes. The agent ticks only **Agent**. You test it, then tick **Developer verified**.

## Phase 1: Setup and auth

### Frontend
- Vite + React + Tailwind
  - [ ] Agent
  - [ ] Developer verified
- Signup and login pages
  - [ ] Agent
  - [ ] Developer verified
- Protected routes by role
  - [ ] Agent
  - [ ] Developer verified
- Admin: users and roles page
  - [ ] Agent
  - [ ] Developer verified

### Backend
- Express skeleton and error handler
  - [ ] Agent
  - [ ] Developer verified
- Signup, login, logout, me
  - [ ] Agent
  - [ ] Developer verified
- Role middleware
  - [ ] Agent
  - [ ] Developer verified
- User list and role change
  - [ ] Agent
  - [ ] Developer verified

### Database
- User model
  - [ ] Agent
  - [ ] Developer verified
- Unique email index
  - [ ] Agent
  - [ ] Developer verified
- Seed admin
  - [ ] Agent
  - [ ] Developer verified

### X
- Git repo and `.env.example`
  - [ ] Agent
  - [ ] Developer verified
- bcrypt, helmet, login rate limit
  - [ ] Agent
  - [ ] Developer verified
- Test: role access
  - [ ] Agent
  - [ ] Developer verified

### AIML

**Done when:** The seeded admin can promote a user to agent from the UI.

## Phase 2: Create and view tickets

### Frontend
- New ticket form
  - [ ] Agent
  - [ ] Developer verified
- Ticket list with filters
  - [ ] Agent
  - [ ] Developer verified
- Ticket detail page
  - [ ] Agent
  - [ ] Developer verified

### Backend
- Create, list, detail routes
  - [ ] Agent
  - [ ] Developer verified
- Scope results by role
  - [ ] Agent
  - [ ] Developer verified
- zod validation
  - [ ] Agent
  - [ ] Developer verified

### Database
- Ticket model
  - [ ] Agent
  - [ ] Developer verified
- Counter for ticket numbers
  - [ ] Agent
  - [ ] Developer verified
- Indexes
  - [ ] Agent
  - [ ] Developer verified

### X
- Test: user sees only own tickets
  - [ ] Agent
  - [ ] Developer verified
- Pagination and safe regex search
  - [ ] Agent
  - [ ] Developer verified
- Deploy this bare version
  - [ ] Agent
  - [ ] Developer verified

### AIML

**Done when:** A ticket can be created and viewed on the live link.

## Phase 3: Assignment and workflow

### Frontend
- Buttons allowed for your role
  - [ ] Agent
  - [ ] Developer verified
- Resolution and reopen forms
  - [ ] Agent
  - [ ] Developer verified

### Backend
- Assign and status routes
  - [ ] Agent
  - [ ] Developer verified
- Transition table
  - [ ] Agent
  - [ ] Developer verified
- Due time by priority
  - [ ] Agent
  - [ ] Developer verified

### Database
- Atomic self-assign
  - [ ] Agent
  - [ ] Developer verified
- History array
  - [ ] Agent
  - [ ] Developer verified

### X
- Test: every transition
  - [ ] Agent
  - [ ] Developer verified
- Test: two agents claim one ticket
  - [ ] Agent
  - [ ] Developer verified

### AIML

**Done when:** Invalid changes return 409.

## Phase 4: Comments and history

### Frontend
- Comment box
  - [ ] Agent
  - [ ] Developer verified
- Internal note toggle
  - [ ] Agent
  - [ ] Developer verified
- Timeline view
  - [ ] Agent
  - [ ] Developer verified

### Backend
- Comment routes
  - [ ] Agent
  - [ ] Developer verified
- Hide internal notes from users
  - [ ] Agent
  - [ ] Developer verified

### Database
- Comment model
  - [ ] Agent
  - [ ] Developer verified
- Index on ticket and date
  - [ ] Agent
  - [ ] Developer verified

### X
- Test: note hidden from user
  - [ ] Agent
  - [ ] Developer verified

### AIML

**Done when:** A user never receives internal notes, even in the API response.

## Phase 5: Suggestion

### Frontend
- Pre-fill category and priority
  - [ ] Agent
  - [ ] Developer verified
- Allow override
  - [ ] Agent
  - [ ] Developer verified

### Backend
- `suggest()` function
  - [ ] Agent
  - [ ] Developer verified
- `/api/tickets/suggest` route
  - [ ] Agent
  - [ ] Developer verified

### Database
- Store `suggested` values
  - [ ] Agent
  - [ ] Developer verified

### X
- Test: samples for each category
  - [ ] Agent
  - [ ] Developer verified

### AIML

**Done when:** The form suggests values and you can explain why.

## Phase 6: Dashboard

### Frontend
- Count cards and charts
  - [ ] Agent
  - [ ] Developer verified
- Overdue list
  - [ ] Agent
  - [ ] Developer verified

### Backend
- `GET /api/dashboard`
  - [ ] Agent
  - [ ] Developer verified

### Database
- Aggregation pipelines
  - [ ] Agent
  - [ ] Developer verified

### X
- Test: counts match seed data
  - [ ] Agent
  - [ ] Developer verified

### AIML

**Done when:** Numbers match the database.

## Phase 7: Finish

### Frontend
- Mobile layout
  - [ ] Agent
  - [ ] Developer verified
- UI polish
  - [ ] Agent
  - [ ] Developer verified

### Backend
- Request logging
  - [ ] Agent
  - [ ] Developer verified

### Database
- Check indexes with `explain()`
  - [ ] Agent
  - [ ] Developer verified

### X
- Final deploy
  - [ ] Agent
  - [ ] Developer verified
- Security checklist (PRD section 11)
  - [ ] Agent
  - [ ] Developer verified
- README with screenshots and diagram
  - [ ] Agent
  - [ ] Developer verified
- Note: how would this scale?
  - [ ] Agent
  - [ ] Developer verified

### AIML

**Done when:** The full flow works with all 3 roles.

## Progress log

The agent adds a new entry at the bottom after every session. Old entries are never edited.

<!-- Copy this block for each entry
### YYYY-MM-DD, Phase N: <name>
- **Tasks done:**
- **Files added or changed:**
- **How it was checked:** commands run and their result
- **How you can verify:** steps to try
- **Problems or decisions:**
- **Waiting for your verification:**
- **Next task:**
-->

### 2026-12-27, Phase 1: Frontend setup plan
- **Tasks done:** Reviewed the project rules and outlined the Vite, React, and Tailwind setup. Implementation is pending.
- **Files added or changed:** `PHASES.md` (progress log only).
- **How it was checked:** `src/client/` contains only `.gitkeep`. `bash tools/check.sh` reported 0 failures and 3 skips.
- **How you can verify:** After setup, open the Vite dev server and confirm the starter page displays Tailwind styles. Run `bash tools/check.sh` again.
- **Problems or decisions:** Use the Tailwind Vite plugin and keep the existing `.gitkeep` when scaffolding.
- **Waiting for your verification:** No implementation to verify yet.
- **Next task:** Set up Vite + React + Tailwind in `src/client/`.
