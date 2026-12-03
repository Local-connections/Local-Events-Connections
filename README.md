# inTown Events

inTown is a local events platform for discovering community events, managing event listings, and purchasing tickets. Attendees can browse and filter events, view event and venue details, buy tickets, and review their orders. Organizers can create, edit, reschedule, and delete their events.

## Project structure

- `client/` — React single-page application built with Vite. Pages, shared components, API helpers, and authentication context live under `client/src/`.
- `server/` — Express API and PostgreSQL data layer. API routes live in `server/api/`, SQL queries in `server/db/queries/`, schema and seed data in `server/db/`, and API documentation in `server/docs/`.
- `package.json` — root-level development command for the server.

The frontend uses React Router for navigation and Axios for API requests. The backend uses PostgreSQL (`pg`), bcrypt password hashing, and JWT authentication.

## Requirements

Install a current Node.js release with npm, and have PostgreSQL available locally or through a hosted database.

## Configuration

The server reads these environment variables:

- `DATABASE_URL` — PostgreSQL connection string.
- `JWT_SECRET` — secret used to sign and verify authentication tokens.
- `CLIENT_URL` — allowed browser origin for CORS; defaults to `http://localhost:5173`.
- `PORT` — server port; defaults to `3000`.
- `NODE_ENV` — set to `production` for production behavior.

The client reads `VITE_API_URL` as the base URL for API requests. Set it to the address of your running API. Do not commit real credentials or secret values.

## Local development

1. Create a PostgreSQL database.
2. Create a root `.env` file with the server settings above, and a client environment file with `VITE_API_URL` set to your API base URL.
3. Install dependencies:

   ```sh
   npm install
   cd client
   npm install
   ```

4. Start the API from the repository root:

   ```sh
   npm run start:dev
   ```

5. In another terminal, start the frontend:

   ```sh
   cd client
   npm run dev
   ```

Open the local URL printed by Vite. The API listens on port `3000` by default.

### Database initialization

On startup, `server/index.js` runs `server/db/seed.js` whenever `NODE_ENV` is not `production`. The seed script executes `server/db/schema.sql`, which drops and recreates the application tables before loading sample records. **Use a disposable development database:** starting the server this way erases existing data in those tables.

In production, the seed is skipped; provision the schema and data separately before starting the server.

## Available scripts

From the repository root:

- `npm run start:dev` — start the API with nodemon and load the root `.env` file.

From `client/`:

- `npm run dev` — start the Vite development server.
- `npm run build` — build the frontend for deployment.
- `npm run preview` — serve the built frontend locally.
- `npm run lint` — run ESLint on the client source.

The server package also defines `npm start` and `npm run dev` when run from `server/`; its development script expects an environment file in that directory.

## Main application routes

The frontend provides public pages for Home, About, event listings, and event details. Account pages cover registration, login, and profile. Signed-in users can access organizer event management, ticket purchasing, and order history.

The API is organized under these prefixes:

| Prefix | Main operations |
| --- | --- |
| `/users` | Register, log in, and fetch the current user (`/me`) |
| `/events` | List and view events; create, edit, reschedule, and delete events; list ticket types and the current organizer's events |
| `/locations` | List, view, and create locations |
| `/categories` | List event categories |
| `/orders` | Purchase tickets and view or update the current user's orders |

See `server/docs/` for endpoint details and example payloads. Authenticated requests use a Bearer JWT in the `Authorization` header.

## Deployment notes

Build the client with `cd client && npm run build`, then serve the generated `client/dist/` files with your frontend host. Start the API with `node server/index.js` and configure the production environment variables. Ensure the deployed client origin is allowed by `CLIENT_URL`, and that `VITE_API_URL` points to the deployed API when building the frontend.
