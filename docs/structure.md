# Project Structure

This repository is organized to support a clear frontend/backend split, sample data, and documentation.

## Root files

- `README.md` — project overview, setup instructions, and structure guide.
- `.gitignore` — ignore local node modules and environment files.
- `.env.example` — example environment config for backend connections.
- `package.json` — root scripts for running frontend and backend together.

## Frontend

- `frontend/index.html` — main website page.
- `frontend/styles/main.css` — page styling, animations, layout, and responsive design.
- `frontend/scripts/main.js` — search, booking, and registration interaction logic.
- `frontend/assets/` — static assets and illustrations.

## Backend

- `backend/package.json` — backend dependencies and run scripts.
- `backend/server.js` — Express server with MongoDB/Supabase support.
- `backend/README.md` — backend configuration and API documentation.

## Data samples

- `data/providers.json` — sample provider listings.
- `data/bookings.json` — example booking records.

## Documentation

- `docs/structure.md` — project structure explanation.

This layout makes it easy to extend the app with a real API, add authentication, and connect the frontend to persistent storage.
