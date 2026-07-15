# ArchFlow Development Rules

Rules every AI agent (and human) working on this codebase must follow.

## Priority Order

1. Security
2. Correctness
3. Tests
4. Accessibility
5. Performance
6. UI Polish

Never sacrifice security for speed.

## General

- Never expose passwords.
- Never hardcode secrets.
- Validate all user inputs (see `src/utils/validation.js`).
- Use reusable React components with a single responsibility.
- Keep files under 300 lines.
- Prefer functional components; class components are not allowed.
- Use `const`/`let` only — `var` is banned (enforced by ESLint `no-var`).
- Only use the approved dependencies in `package.json`. No new libraries without approval.
- State management uses Zustand (`src/context/`). No Redux, no MobX.
- All data is stored in LocalStorage via `src/storage/localStorage.js`. No backend, no cloud database, no external APIs.

## Security

- Hash passwords with bcryptjs before storing. Never store plain-text passwords.
- The session record contains only `userId` and `username` — never the password hash.
- Validate every form input before it is persisted.
- Never render user input as HTML: no `dangerouslySetInnerHTML`, no `eval()` (enforced by ESLint `no-eval`), no inline scripts.
- Login errors must not reveal whether a username exists.
- Every project operation must be scoped to the owner (`src/services/projectService.js`).
- Reads from LocalStorage must tolerate corrupted data and fall back safely.
- Never commit secrets. Configuration belongs in `.env`, which is git-ignored.

## Code Style

- ESLint must be clean (`npm run lint`).
- Use descriptive names.
- Document component props in a JSDoc comment above the component.
- Use Conventional Commits (`feat:`, `fix:`, `test:`, `refactor:`, `docs:`).

## Testing

- Write tests before implementation (TDD).
- Follow RED → GREEN → REFACTOR.
- Test runner is Vitest with React Testing Library (`npm test`).
- Tests live in `src/tests/`.

## Never

- Use `eval()`
- Disable ESLint
- Ignore failing tests
- Store passwords in plain text
- Commit `.env`
- Use inline JavaScript
- Add unnecessary dependencies
- Skip validation
- Ignore accessibility

## Mandatory Course Rules

Before marking any task as complete, verify:

- [ ] Feature implemented
- [ ] Unit tests written first (RED)
- [ ] Tests passing (GREEN)
- [ ] Code refactored (REFACTOR)
- [ ] Input validation added
- [ ] Security implications reviewed
- [ ] No secrets committed
- [ ] No plain-text passwords stored
- [ ] No ESLint errors
- [ ] Components remain reusable
- [ ] Manual verification completed
- [ ] README updated if functionality changed
