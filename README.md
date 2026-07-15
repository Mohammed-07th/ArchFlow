# ArchFlow — Software Architecture Builder

ArchFlow is a drag-and-drop web application for designing software
architectures. Unlike generic drawing tools, ArchFlow understands
software components — Frontend, Backend, API Gateway, Database, Cache,
Storage, CDN, Message Queue, Authentication, External API — and lets
students and engineers rapidly build organized, reusable diagrams.

Everything runs fully offline in the browser: authentication, projects,
and diagrams are stored securely in LocalStorage. No backend, no
external APIs.

## Author

| | |
| --- | --- |
| **Name** | Mohammed ALSHAIGI |
| **Group members** | 1 (solo project) |

## Features

- **Authentication** — register, login, logout. Passwords are hashed
  with bcryptjs; plain text is never stored. Sessions persist across
  refreshes.
- **Dashboard** — recent projects, live search, create and delete
  (with confirmation dialog).
- **Architecture Builder** — drag components from the palette onto a
  React Flow canvas; connect, rename, recolor, describe, and delete
  nodes; zoom, pan, minimap, and background grid.
- **Autosave** — every change is persisted automatically and survives
  a page reload.
- **Export** — download diagrams as PNG images or JSON files.
- **Responsive** — works on desktop, tablet, and mobile.
- **Accessible** — labelled controls, keyboard navigation, visible
  focus states, live-region toasts.

## Tech Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + Vite |
| Diagramming | React Flow |
| Routing | React Router |
| State | Zustand |
| Password hashing | bcryptjs |
| Image export | html-to-image |
| Icons | react-icons |
| Testing | Vitest + React Testing Library |
| Linting | ESLint |
| Storage | LocalStorage (no backend) |

## Installation

```bash
npm install
npm run dev        # start the dev server
npm run build      # production build
npm run preview    # preview the production build
```

## Testing

```bash
npm test           # run all tests once
npm run test:watch # watch mode
npm run lint       # ESLint
```

The suite has 60 tests covering authentication (hashing, duplicate
users, invalid credentials, sessions), project CRUD and ownership
isolation, search, LocalStorage corruption handling, form validation,
route protection, dashboard UI, and XSS safety. Tests live in
`src/tests/`.

### TDD Process

Every feature followed RED → GREEN → REFACTOR:

1. **RED** — write a failing test that describes the behaviour
   (e.g. *"rejects duplicate usernames"*).
2. **GREEN** — implement just enough code to make it pass.
3. **REFACTOR** — clean up while keeping the suite green.

## Folder Structure

```
archflow/
├── src/
│   ├── components/
│   │   ├── auth/        # PasswordInput
│   │   ├── builder/     # Sidebar, Toolbar, FlowCanvas, PropertyPanel
│   │   ├── dashboard/   # ProjectCard
│   │   ├── layout/      # Navbar
│   │   ├── nodes/       # ArchNode + node catalog
│   │   └── common/      # Toast, ConfirmDialog, Spinner, inputs, ProtectedRoute
│   ├── pages/           # Login, Register, Dashboard, Builder
│   ├── hooks/           # useDebouncedCallback
│   ├── context/         # Zustand stores (auth, toasts)
│   ├── services/        # authService, projectService
│   ├── storage/         # safe LocalStorage wrapper
│   ├── utils/           # validation, exporters
│   ├── tests/           # Vitest test suite
│   └── assets/
├── public/
├── PRD.md               # product requirements document
├── AGENTS.md            # rules the AI agent follows
├── SECURITY_REVIEW.md   # documented vulnerability + manual review
└── README.md
```

## Security Review

See [SECURITY_REVIEW.md](SECURITY_REVIEW.md) for the full review. Highlights:

- Passwords hashed with bcryptjs (10 rounds); a test scans all of
  LocalStorage to prove the plain-text password never lands anywhere.
- **Documented vulnerability:** the session originally stored the full
  user object including the password hash; it now stores only
  `userId` + `username`, verified by a regression test.
- Ownership checks prevent one user from reading, editing, or deleting
  another user's projects (covered by four tests).
- `<script>` in user input renders as plain text — React escaping plus
  an explicit XSS test; `eval()` and inline HTML are banned via ESLint.
- No secrets in the codebase; `.env` is git-ignored.

## Screenshots

### Login

![Login page](docs/screenshots/login.png)

### Dashboard

![Dashboard with projects and search](docs/screenshots/dashboard.png)

### Architecture Builder

![Builder canvas with a payment-system diagram](docs/screenshots/builder.png)

## Data Model

```
User    { id, username, passwordHash, createdAt }
Project { id, name, owner, createdAt, updatedAt, nodes[], edges[] }
Session { userId, username }
```

All keys are prefixed with `archflow_` in LocalStorage.
