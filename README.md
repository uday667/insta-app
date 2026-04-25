# Local Service Connect

A complete website prototype for a local services platform that helps farmers, daily wage workers, drivers, contractors, and households in small towns find verified labour, transport, and farming services.

## What is included

- Responsive website layout with hero, service categories, provider listings, and booking flow
- CSS animations with reveal-on-scroll interactions
- Local language accessibility note for Hindi support
- Provider registration and booking modal
- Backend-ready configuration for Supabase or MongoDB

## Project structure

- `frontend/index.html` — website structure and content
- `frontend/styles/main.css` — visual design, responsive layout, and animations
- `frontend/scripts/main.js` — interaction logic for search, booking, and provider registration
- `frontend/assets/hero-illustration.svg` — hero illustration asset
- `backend/package.json` — backend dependencies and run scripts
- `backend/server.js` — Express server supporting MongoDB and Supabase
- `backend/README.md` — backend setup guide
- `data/providers.json` — example provider listings
- `data/bookings.json` — example booking records
- `docs/structure.md` — repository layout documentation
- `docs/features.md` — feature list and improvement roadmap
- `.env.example` — environment variables for local backend configuration

## Run the website locally

### Frontend only

1. Open `frontend/index.html` in a browser.

### Full stack mode

1. Install root dependencies:
   ```bash
   npm install
   ```
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Run the frontend and backend together:
   ```bash
   npm run dev
   ```

### Direct frontend server

If you only need the frontend static site:

```bash
npm start
```

## Backend setup

### Option 1: MongoDB

1. Copy `.env.example` to `.env`.
2. Set `DB_PROVIDER=mongodb`.
3. Add your `MONGODB_URI`.
4. Install dependencies and start the server from the backend folder:
   ```bash
   cd backend
   npm install
   npm start
   ```

### Option 2: Supabase

1. Copy `.env.example` to `.env`.
2. Set `DB_PROVIDER=supabase`.
3. Add `SUPABASE_URL` and `SUPABASE_KEY`.
4. Install dependencies and start the server from the backend folder:
   ```bash
   cd backend
   npm install
   npm start
   ```

## Backend API

- `GET /providers` — list providers
- `POST /providers` — register a provider
- `POST /bookings` — submit a booking request

## Notes

- Use the `data/` files as sample payloads while you build the backend integration.
- The frontend is now separated under `frontend/` so it is easier to extend with a proper build tool later.

## Next steps

- Connect the frontend to the backend API endpoints
- Add provider verification and authentication
- Add real photos, user reviews, and payment support
- Expand language support and regional availability
