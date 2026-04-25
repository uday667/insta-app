# Local Service Connect Backend

This backend supports both MongoDB and Supabase. It provides API endpoints for providers and bookings.

## Installation

```bash
cd backend
npm install
```

## Configuration

Copy the environment example file to `.env`:

```bash
cp ../.env.example .env
```

Then configure one of the following options.

### MongoDB

Set the following values in `.env`:

```env
DB_PROVIDER=mongodb
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/local-service?retryWrites=true&w=majority
```

### Supabase

Set the following values in `.env`:

```env
DB_PROVIDER=supabase
SUPABASE_URL=https://xyzcompany.supabase.co
SUPABASE_KEY=public-anon-key
```

## Run server

```bash
npm start
```

## API routes

- `GET /providers` — returns list of providers
- `POST /providers` — create a provider entry
- `POST /bookings` — create a booking request
- `GET /health` — health check

## Notes

- For Supabase, create `providers` and `bookings` tables in your Supabase project.
- For MongoDB, collections are created automatically when inserting documents.
- Use this backend as the next step for connecting the static website to a persistent data store.
