# PRD — ArchFlow: Software Architecture Builder

## Product Overview

ArchFlow is a web-based architecture design tool that lets users
visually create software system diagrams using drag-and-drop components
such as Frontend, Backend, API Gateway, Database, Cache, Storage, CDN,
and Message Queue.

Unlike generic drawing tools, ArchFlow understands software
architecture components and helps students rapidly build organized,
reusable diagrams.

### Problem

Students and junior developers often design architectures in PowerPoint
or draw.io, which takes time and doesn't provide reusable projects.
ArchFlow simplifies this process.

### Target Users

- CS students
- Software engineers
- System designers

### Objectives

Users can create projects, log in securely, save diagrams, reopen
diagrams, export diagrams, and design architectures visually.

## Scope

### In Scope

- User authentication (register, login, logout)
- Dashboard with recent projects
- Project CRUD
- React Flow architecture builder
- Export PNG and JSON
- LocalStorage persistence
- Search projects
- Responsive UI
- Unit tests
- Security review
- AGENTS.md and README

### Out of Scope (must NOT be implemented)

Cloud databases (Firebase, MongoDB, PostgreSQL), backend servers,
AI integrations (OpenAI/Gemini APIs), collaboration or real-time
editing, user roles beyond owner, email verification, password reset,
payments, and notifications.

## Tech Stack & Constraints

- React + Vite, React Flow, React Router, Zustand (no Redux/MobX)
- bcryptjs for password hashing, html-to-image for PNG export,
  react-icons, uuid
- Vitest + React Testing Library + user-event, ESLint
- All data stored in LocalStorage — no backend, no external APIs,
  fully offline, responsive
- No additional libraries unless absolutely necessary

## Data Model

```
User    { id, username, passwordHash, createdAt }
Project { id, name, owner, createdAt, updatedAt, nodes, edges }
Session { userId, username }
```

## Features

### Authentication

Register, login, logout. Passwords are hashed with bcryptjs and never
stored as plain text. Sessions persist after refresh. Invalid
credentials show an error. Guests cannot access the dashboard or
builder.

### Dashboard

Recent projects, search, create project, delete project (with
confirmation), open project.

### Builder

- **Sidebar** — palette of components: Frontend, Backend, Database,
  Cache, CDN, Storage, Message Queue, API Gateway, Authentication,
  External API
- **Canvas** — drag nodes, delete nodes, connect nodes, delete edges,
  zoom, pan, minimap, controls, background grid
- **Property panel** — edit node name, description, and color
- **Toolbar** — export PNG / JSON, back to dashboard, save status
- **Autosave** — every change is saved automatically

### UX Flow

Login → Dashboard → Create Project → Architecture Builder → Save → Export

## UX Requirements

- Loading indicators where work takes time
- Confirmation dialog before destructive deletes
- Toast notifications for save, delete, export, and login
- User-friendly error messages: invalid login, corrupted LocalStorage,
  empty project name, duplicate username — never uncaught errors

## Accessibility

Buttons have `aria-label`s, forms support keyboard navigation, and
focus states are visible.

## Coding Standards

- Single-responsibility components, under 300 lines, functional only
- Documented/typed props
- `const`/`let` only — never `var`
- ESLint clean; Conventional Commits

## Testing & Quality Assurance

Strict TDD: every major feature follows **RED → GREEN → REFACTOR**.

Required coverage: registration (validation, duplicates, hashing),
login/logout/sessions, route protection, project CRUD and ownership
isolation, search, LocalStorage persistence and corruption handling,
form validation, XSS safety, and dashboard UI.

## Security Requirements

- Passwords hashed with bcryptjs; plain text never stored
- No secrets, API keys, or passwords in the code; `.env` git-ignored
- Input validated; HTML in user input rendered as plain text (no XSS)
- No `eval()`, no inline scripts, no unsafe HTML rendering
- Users cannot read or modify another user's projects
- Manual security review of authentication, project storage, and
  environment files
- At least one discovered vulnerability documented and fixed
  (see SECURITY_REVIEW.md)

## Definition of Done

A feature is complete only when: implemented, tests written and
passing, security reviewed, ESLint clean, no console errors,
responsive, and README updated.

## Success Criteria

- Users can register and log in successfully
- Users can create, edit, delete, and search projects
- Diagrams are built by drag-and-drop and persist after refresh
- Projects export as PNG and JSON
- 100% of required tests pass
- No plain-text passwords, no console errors or warnings
- All course deliverables satisfied

## Non-Functional Requirements

Responsive (desktop/tablet/mobile), fully offline, initial load under
2 seconds, keyboard accessible, reusable components, no critical
security vulnerabilities, no runtime crashes during normal use.

## Assumptions

LocalStorage is sufficient (no backend), single-user environment,
modern browsers only, no internet required after installation.

## Risks

- LocalStorage can be cleared by the browser
- Hashing improves security but client-side auth can never be fully
  secure
- Export quality depends on browser support

## Deliverables

- PRD (this document)
- AGENTS.md with enforced rules
- Working React project with authentication, input forms, and secure
  local storage
- RED → GREEN → REFACTOR demonstration
- Security vulnerability found, fixed, and documented
- Final source code (GitHub) and a 5-minute presentation

## Implementation Order

1. Initialize React + Vite project
2. Configure ESLint and Vitest
3. Create AGENTS.md
4. Write README
5. Implement authentication (TDD)
6. Implement LocalStorage user service
7. Build Dashboard
8. Build React Flow Builder
9. Implement Project CRUD
10. Implement node editing
11. Implement export (PNG/JSON)
12. Implement search
13. Perform security review
14. Refactor
15. Run all tests
16. Final acceptance checklist
