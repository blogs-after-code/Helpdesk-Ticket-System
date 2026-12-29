# Phase Tracker: Helpdesk Ticket System

Details are in `PRD.md`.

Each task has two boxes. The agent ticks only **Agent**. You test it, then tick **Developer verified**.

## Phase 1: Setup and auth

### Frontend

- Vite + React + Tailwind
  - [x] Agent
  - [x] Developer verified
- Signup and login pages
  - [x] Agent
  - [x] Developer verified
- Protected routes by role
  - [x] Agent
  - [x] Developer verified
- Admin: users and roles page
  - [x] Agent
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

### 2026-12-27, Phase 1: Frontend setup

- **Tasks done:** Finished wiring Tailwind CSS into the existing Vite and React starter.
- **Files added or changed:** `src/client/src/index.css`, `src/client/src/App.jsx`, `src/client/index.html`, `PHASES.md`.
- **How it was checked:** `bash tools/check.sh` passed lint and build with 0 failures and 2 skips (no client test script and no running API). Confirmed that the build emitted the Tailwind utility used for the green badge.
- **How you can verify:** Run `npm --prefix src/client run dev`, open the URL Vite prints, check for the green “Frontend setup ready” badge, and click the counter to confirm it increments.
- **Problems or decisions:** Vite, React, and the Tailwind plugin were already configured; the stylesheet needed the Tailwind import.
- **Waiting for your verification:** Vite + React + Tailwind.
- **Next task:** Signup and login pages.

### 2026-12-27, Phase 1: Signup and login pages

- **Tasks done:** Replaced the starter screen with responsive signup and login forms. The forms submit to the same-origin auth API and show pending, error, and success states.
- **Files added or changed:** `src/client/src/App.jsx`, `src/client/src/pages/AuthPage.jsx`, `src/client/src/api/auth.js`, `src/client/src/index.css`, `src/client/vite.config.js`, `PHASES.md`.
- **How it was checked:** `bash tools/check.sh` passed lint and build with 0 failures and 2 skips. A Chrome smoke check with a temporary local API stub covered mobile layout, signup validation and submission, login errors and retry, and receipt of an HttpOnly cookie.
- **How you can verify:** Run `npm --prefix src/client run dev` and open `/` for login or `/signup` to create an account. Check the form links, required fields, and error message when submitting with the API offline.
- **Problems or decisions:** The Vite dev server proxies `/api` to port 5000. The Express auth routes are pending, so successful submissions were tested against a stub using dummy data.
- **Waiting for your verification:** Signup and login pages.
- **Next task:** Protected routes by role.

### 2026-12-29, Phase 1: Protected routes by role

- **Tasks done:** Added a session check to `/tickets`, `/dashboard`, and `/admin/users`. Tickets are available to all signed-in roles, dashboard to agents and admins, and users and roles to admins. Signed-out visitors return to their requested page after login.
- **Files added or changed:** `src/client/src/protectedRoutes.js`, `src/client/src/components/ProtectedRoute.jsx`, `src/client/src/App.jsx`, `src/client/src/api/auth.js`, `src/client/src/pages/AuthPage.jsx`, `PHASES.md`.
- **How it was checked:** `bash tools/check.sh` passed with 0 failures and 2 skips. A Chrome smoke check with a temporary local API stub verified all three roles, signed-out redirects, the allowed return path after login, and retry after API errors.
- **How you can verify:** Run `npm --prefix src/client run dev` and open `/admin/users`. With the API offline, the session check should show an error and a retry button. With the auth API running, a signed-out visit should redirect to login; a non-admin should see “Access denied” and an admin should see the page heading.
- **Problems or decisions:** The protected URLs have placeholders pending their respective screens. Role decisions use `/api/auth/me`; the API will enforce authorization independently.
- **Waiting for your verification:** Protected routes by role.
- **Next task:** Admin: users and roles page.

### 2026-12-29, Phase 1: Admin users and roles

- **Tasks done:** Finished the Phase 1 frontend with an admin-only user list and role editor. Changes go through `PATCH /api/users/:id/role`; the displayed role updates after the API confirms the save.
- **Files added or changed:** `src/client/src/App.jsx`, `src/client/src/components/ProtectedRoute.jsx`, `src/client/src/pages/AdminUsersPage.jsx`, `src/client/src/api/auth.js`, `src/client/src/api/request.js`, `src/client/src/api/users.js`, `PHASES.md`.
- **How it was checked:** `bash tools/check.sh` passed with 0 failures and 2 skips. A Chrome smoke check against a temporary API stub covered mobile layout, admin-only access, list errors and empty state, a failed save and retry, a promotion that persisted on reload, and self-demotion.
- **How you can verify:** Once the Phase 1 API is running, sign in as the seeded admin, open `/admin/users`, change a dummy user from User to Agent, click **Save role**, and reload to confirm the role persisted.
- **Problems or decisions:** Verified against a stub because the Express auth and users endpoints are pending. The developer will handle the frontend commit.
- **Waiting for your verification:** Admin: users and roles page.
- **Next task:** Phase 1 backend: Express skeleton and error handler.

### 2026-12-29, Phase 1: Frontend commit

- Added `/notes/` to `.gitignore` for the frontend commit. `git check-ignore -v notes/` confirmed the rule, and `bash tools/check.sh` reported 0 failures and 2 skips. Admin page developer verification is pending.
