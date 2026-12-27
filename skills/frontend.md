# Frontend skill (React)

Adapted from anthropics/skills (frontend-design) and vercel-labs/agent-skills (react-best-practices).
`AGENTS.md` and `PRD.md` win over this file.

## Stack
- React 19, Vite, JavaScript (`.jsx`), Tailwind CSS 4, inside `src/client/src/`.
- `pages/` for screens, `components/` for reused UI, `api/` for all `fetch` calls.
- Use relative `/api/...` URLs. Ask before adding a library.

## React
- Run independent requests together with `Promise.all`.
- Work out derived values during render, not in an effect.
- Put logic caused by a click or submit in the event handler, not an effect.
- Use effects only to sync with outside systems. Clean up and ignore stale responses.
- Use `setItems(prev => ...)` when new state depends on old state.
- Never define a component inside another component.
- Use stable ids as keys. Use a ternary when `&&` could render `0`.
- Lazy load heavy screens with `React.lazy`. Avoid barrel files.
- Add `useMemo` or `memo` only for a measured slowness.

## Design
- Design for the job: users report problems, agents work through tickets quickly.
- Reuse the tokens in `index.css` and match `pages/AuthPage.jsx`.
- Before a new screen, plan layout, hierarchy and the one main action.
- Use borders, labels and numbers only when they carry information.
- Avoid template looks: identical card grids, decorative gradients, all-caps labels.
- Animate only to show what changed.

## Quality
- Loading, empty and error states on every data screen.
- Mobile first. Semantic HTML, labelled inputs, visible focus, reduced motion respected.
- Status is shown with text, not colour alone.
- Buttons say what they do. Errors say what happened and what to do next.
- Run `bash tools/check.sh`.