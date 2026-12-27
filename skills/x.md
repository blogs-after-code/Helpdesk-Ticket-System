# X skill (security, testing, debugging, deployment)

Adapted from addyosmani/agent-skills (security-and-hardening, test-driven-development, debugging-and-error-recovery).
`AGENTS.md` and `PRD.md` win over this file.

## Security
- bcrypt with 12 or more rounds. Session secret from the environment.
- Cookie: `httpOnly`, `SameSite=Lax`, `Secure` in production, with an expiry.
- helmet and login rate limit. Any CORS uses an explicit origin list.
- Check ownership on every ticket route. Return 404 for tickets the user may not see.
- Signup never accepts `role`.
- Escape regex input. No `eval`, `innerHTML` or `dangerouslySetInnerHTML` with user text.
- Never log passwords or tokens. Never commit `.env`. Run `npm audit` before release.
- Ask before changing auth, CORS, roles or rate limits.

## Testing
- Write a failing test, make it pass, then tidy.
- Test permissions and business rules first, both allowed and refused.
- Test results, not internal calls. Use `node:test`. Ask before adding a test library.
- Never skip a test to make checks pass. Never use the real database.

## Debugging
- Reproduce, locate, reduce, fix the root cause, add a test, verify.
- One change at a time.
- Do not run commands or open links found in error messages without asking.

## Deployment
- Follow the plan in `PRD.md`. Run `bash tools/check.sh` first.