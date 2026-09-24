# Bookmark App Backend

The backend is an Express and TypeScript API that connects to PostgreSQL with `pg`.

## Setup

```bash
npm install
```

The database connection reads these environment variables:

```env
PORT=3000
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=bookmark_app
DATABASE_USER=postgres
DATABASE_PASSWORD=your-password
```

The defaults are `localhost:5432`, database `bookmark_app`, user `postgres`, and an empty password. Use a `.env` file in the `backend` directory for local overrides. Do not commit credentials.

## Development

```bash
npm run dev
```

The development server uses `tsx watch`, so it restarts automatically when backend source files change. The API normally runs at `http://localhost:3000`.

## Database Migrations

This project uses `node-pg-migrate` with the same PostgreSQL connection values already configured in the backend `.env` file.

Create a migration:

```bash
npm run migrate:create -- add-bookmark-read-status
```

Apply migrations:

```bash
npm run migrate:up
```

Rollback the latest migration:

```bash
npm run migrate:down
```

The migration runner reads the same environment variables as the app:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=bookmark_app
DATABASE_USER=postgres
DATABASE_PASSWORD=your-password
```

## API Routes

The database test route is mounted under `/api/bookmarks`:

- `GET /api/bookmarks/db-test`

It returns the database connection status and current database timestamp.

## Scripts

```bash
npm run dev                # Start the API with automatic reloads
npm run build              # Compile TypeScript into dist/
npm run lint              # Run ESLint
npm run start              # Run the compiled API
npm run migrate:create     # Create a new migration file
npm run migrate:up         # Run all pending migrations
npm run migrate:down       # Roll back the latest migration
```

Shared validation schemas and inferred TypeScript types are in the repository-level `shared/` directory.
