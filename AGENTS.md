# AGENTS.md

## Project overview

This repository contains **inTown Events**, a local events and ticketing app.

- `client/` is the React single-page application built with Vite.
- `server/` is the Express API and PostgreSQL data layer.
- The frontend uses React Router, Axios, and `AuthContext` for login state.
- The backend uses ES modules, PostgreSQL through `pg`, bcrypt for password hashes, and JWTs for authentication.

For setup and deployment instructions, see `README.md`. API behavior is documented in `server/docs/`.

## Project layout

- `client/src/pages/` — route-level page components.
- `client/src/Components/` — shared UI components.
- `client/src/api/` — Axios API helpers.
- `client/src/context/` — shared React context, including authentication.
- `server/api/` — Express route handlers.
- `server/middleware/` — request middleware.
- `server/db/schema.sql` — PostgreSQL schema.
- `server/db/queries/` — parameterized SQL queries.
- `server/db/seed.js` — development seed routine.

## Development commands

Run commands from the indicated directory:

- Repository root: `npm run start:dev` starts the API using the root `.env` file.
- `client/`: `npm run dev` starts Vite; `npm run build` builds the client; `npm run lint` runs ESLint.
- `server/`: `npm start` starts the API. Its `npm run dev` script expects an environment file in `server/`.

The API defaults to port `3000`; Vite defaults to port `5173`. The client uses `VITE_API_URL` as its API base URL. Check the active environment configuration when troubleshooting API connectivity; the Vite `/api` proxy does not automatically rewrite client requests that use a different base URL.

## Working conventions

- Use the existing ES module style and keep client code consistent with the surrounding React components and hooks.
- Put client HTTP calls in `client/src/api/` and call those helpers from pages or components rather than duplicating request details.
- Put database access in `server/db/queries/`. Use parameterized SQL values; do not interpolate request data into SQL strings.
- Keep route handlers in `server/api/` and follow existing response and error-handling patterns.
- Enforce authentication and resource ownership in the API. Client-side checks improve the interface but do not replace server authorization.
- When changing an API endpoint or payload, check its client callers and update the relevant documentation in `server/docs/`.
- When changing database relationships or fields, inspect `server/db/schema.sql`, affected query functions, seed data, and any API/client code that uses them.
- Keep changes focused. Preserve existing behavior unless the requested work requires changing it, and call out any necessary behavior changes.
- Do not add dependencies, migrations, or new architectural patterns unless the task calls for them.

## Database and configuration safety

- **Development startup runs `server/db/seed.js` whenever `NODE_ENV` is not `production`.** The seed executes `server/db/schema.sql`, which drops and recreates the application tables. Use only a disposable development database when starting the server in this mode.
- Never run the development seed against a database containing data that must be kept.
- Do not print, commit, or replace secret values from `.env` files. Refer to configuration by variable name only. The server uses `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, `PORT`, and `NODE_ENV`; the client uses `VITE_API_URL`.
- Do not expose passwords, tokens, or other credentials in logs, documentation, examples, or responses.

## Verification and reporting

- For code changes, run the relevant existing checks when requested or appropriate to the task, and report exactly what was run and its result.
- Do not claim that a change was tested if no check was run.
- For documentation-only changes, review the rendered text and verify commands and paths against the repository.
- Mention important limitations, assumptions, or checks that could not be run in the completion summary.

## Permissions and Approval

- Allow routine source code changes, local builds,
  linting, and testing within the repository.
- Request explicit approval before installing or
  removing dependencies.
- Request approval before modifying database schemas
  or executing destructive database operations.
- Do not modify secrets or production configuration.
- Do not commit, push, or deploy without approval.
- Avoid modifying files outside the project.
- Explain potentially destructive operations
  before executing them.

## Planning and Implementation

- Use a planning-first approach for complex features,
  architectural changes, and significant refactoring.
- Analyze the existing implementation before proposing changes.
- Identify affected files, layers, and dependencies.
- Consider security, performance, and maintainability.
- Define acceptance criteria and verification procedures.
- Request approval before implementing significant changes.
- Avoid unnecessary planning for simple, low-risk tasks.