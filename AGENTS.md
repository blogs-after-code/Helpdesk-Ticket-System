# AGENTS.md: Helpdesk Ticket System

Rules for every AI agent and developer working on this project.

## Start of every session
1. Read `PRD.md`, then `PHASES.md`.
2. **Check the ticks in `PHASES.md` to see what is done and what is next, and verify it in the code.** If a tick and the code do not match, tell the owner before doing anything else.
3. Take only the next unfinished task, or a few tightly linked ones under one heading.
4. Read the matching file in `skills/` before writing code (frontend, backend, database, x, aiml).

## While working
- All application code goes in `src/`.
- Choose the simplest solution that meets the PRD.
- Do not add features, libraries or services that the PRD does not mention. Ask first.
- Never delete data, files or migrations without asking.
- Never write secrets into code. Add new variable names to `.env.example` with empty values.
- Explain non-obvious code briefly, so the owner can explain it too.
- Use dummy data only.

## After each step
1. Run `bash tools/check.sh` and fix every FAIL.
2. Tick only the **Agent** box. Never tick or untick **Developer verified**.
3. Add an entry to the progress log in `PHASES.md`, without being asked, even if the work is unfinished.
4. Tell the owner what changed and how to test it, then **stop and wait** for verification.

## End of every phase
1. Both boxes must be ticked for every task in the phase before the next phase starts.
2. If the design changed, update `PRD.md`.
3. Commit with a clear message.
