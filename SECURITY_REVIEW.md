# Security Review — ArchFlow

Manual review completed on 2026-07-15 covering authentication, project
storage, and environment files, as required by the course.

## Documented Vulnerability (found and fixed)

### Vulnerability

The session record written to LocalStorage after login/register
initially contained the **entire user object — including the bcrypt
password hash**:

```js
// BEFORE (vulnerable)
function createSession(user) {
  saveData(SESSION_KEY, user) // user = { id, username, passwordHash, ... }
  return user
}
```

**Severity: High.** Any script, browser extension, or person with
access to DevTools could read the password hash from the
`archflow_session` key and attempt to crack it offline. The hash also
leaked into React state and component props.

### Root Cause

The register/login flow reused the full user record as the session
value instead of deriving a minimal session object.

### Fix

The session now stores only the non-sensitive fields
(`src/services/authService.js`):

```js
// AFTER (fixed)
function createSession(user) {
  const session = { userId: user.id, username: user.username }
  saveData(SESSION_KEY, session)
  return session
}
```

### Verification

- Regression test `login > does not put the password hash in the session`
  in `src/tests/authService.test.js` asserts the session contains no
  `passwordHash` and no bcrypt-formatted string.
- Test `register > never stores the plain-text password anywhere in storage`
  scans every LocalStorage value for the raw password.
- Login, logout, and session persistence still pass all tests.

## Manual Review Checklist

### Authentication

- [x] Register hashes the password with bcryptjs (10 salt rounds) — no plain text stored.
- [x] Login compares with `bcrypt.compare`; unknown user and wrong password return the same error, so usernames cannot be enumerated.
- [x] Logout removes the session key; `getSession()` then returns `null`.
- [x] `/` and `/builder/:id` are wrapped in `ProtectedRoute` — guests are redirected to `/login`.

### Project Storage

- [x] Create/read/update/delete are all scoped to the owner id; operating on another user's project throws "Project not found."
- [x] Ownership isolation is covered by four dedicated tests in `src/tests/projectService.test.js`.
- [x] Corrupted LocalStorage JSON falls back to defaults instead of crashing (`src/storage/localStorage.js` + test).

### XSS / Input Handling

- [x] All user input is rendered through React text interpolation — no `dangerouslySetInnerHTML`, no `eval()`, no inline scripts (both banned in ESLint config).
- [x] Test proves `<script>alert("XSS")</script>` as a project name renders as literal text and injects no script element.
- [x] Usernames are restricted to letters, numbers, and underscores; all forms validate before persisting.

### Secrets

- [x] No API keys, tokens, or passwords anywhere in the source code.
- [x] `.env` exists, is git-ignored, and contains no secrets (this app needs none).
- [x] `.env.example` is committed as documentation instead.

## Known Limitation

Client-side authentication can never be fully secure: anyone with
physical access to the browser profile can edit LocalStorage directly.
Hashing protects the password itself (which users often reuse across
sites), but real account security would require a backend — which is
out of scope for this course project.
