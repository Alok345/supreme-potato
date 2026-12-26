# Justice & Public Safety Intelligence Platform

This repository contains planning documents and an early backend for the Justice & Public Safety Intelligence Platform (JPSIP). The documents describe a wider system for investigations, cases, evidence and court workflows; they are a roadmap, not a list of completed features.

The current code includes an Express authentication service and a shared MySQL connection. Docker Compose defines MySQL, Redis, RabbitMQ and MinIO for local development.

## Repository layout

- [`docs/`](docs/) — requirements, database design, API list, architecture and roadmap
- [`backend/auth-service/`](backend/auth-service/) — authentication service
- [`backend/shared-lib/`](backend/shared-lib/) — shared database and error handling code
- [`docker-compose.yml`](docker-compose.yml) — local infrastructure

## Local development

Start the infrastructure with Docker Compose:

```sh
docker compose up -d
```

Install the backend workspaces and start the authentication service:

```sh
cd backend
npm install
npm run dev:auth
```

The service defaults to port `4001` and mounts routes under `/api/v1/auth`. The database connection defaults to MySQL on `127.0.0.1:3307`; see [`db.ts`](backend/shared-lib/db.ts) for the environment variables. Database schema and application setup may need additional work before the endpoints can be used.

The credentials in the Compose file are development defaults. Change them before using this setup outside a local environment.
