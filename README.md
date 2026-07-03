# payment-api

A gRPC microservice for managing payments and subscriptions. It communicates exclusively over gRPC and identifies callers via a short-lived internal JWT passed in the `authorization` metadata key.

## Architecture overview

- **Transport**: gRPC (port `5000` by default, configurable via `GRPC_PORT`)
- **Auth**: Internal JWT issued by the calling service, verified on every RPC call. The token's `sub` claim is the user ID.
- **Database**: PostgreSQL via [pgtyped](https://pgtyped.dev/) for fully typed SQL queries.
- **Queue**: BullMQ backed by Redis. Payment and subscription update events arrive as jobs and are processed by the respective consumers.
- **Providers**: Stripe and PayPal are supported. Both are currently stubs that model the real API request/response shapes.

## Proto contract

The gRPC service definition lives in [`proto/payments.proto`](proto/payments.proto). It defines two services:

- `PaymentsService` — `CreatePayment`
- `SubscriptionsService` — `CreateSubscription`, `ModifySubscription`, `CancelSubscription`

## Local development

### Prerequisites

- Node.js 20+
- Docker (for the local service dependencies)

### Infrastructure

Postgres and Redis are run via Docker Compose. The app container is also defined there but you typically run it locally with `npm run start:dev` instead.

```bash
# Start Postgres and Redis
docker compose up postgres redis -d
```

The Compose file exists to ensure parity between local development and deployed environments — both services are pinned to specific versions (`postgres:17-alpine`, `redis:7-alpine`) and include healthchecks so dependent services only start once they're ready.

### Environment

Copy the example env file and adjust if needed:

```bash
cp .env.example .env
```

| Variable       | Description                                      | Default                                              |
|----------------|--------------------------------------------------|------------------------------------------------------|
| `DATABASE_URL` | PostgreSQL connection string                     | `postgresql://postgres:postgres@localhost:5432/payment_api` |
| `JWT_SECRET`   | Secret used to verify incoming internal JWTs     | `dev-secret`                                         |
| `GRPC_PORT`    | Port the gRPC server listens on                  | `5000`                                               |
| `REDIS_URL`    | Redis connection string for BullMQ               | `redis://localhost:6379`                             |

### Install dependencies

```bash
npm install
```

### Database migrations

Migrations are managed with [node-pg-migrate](https://salsita.github.io/node-pg-migrate/). Migration files live in [`migrations/`](migrations/).

```bash
# Apply all pending migrations
npm run db:migrate

# Roll back the most recent migration
npm run db:migrate:down
```

Migrations must be run before starting the app for the first time and whenever new migration files are added.

### SQL codegen

SQL queries are written in [`src/**/queries/*.sql`](src/) and typed with [pgtyped](https://pgtyped.dev/). Generated types are committed to the repository under `src/**/gen/`.

```bash
npm run db:codegen
```

Run this after modifying any `.sql` file. It requires a running database with the latest migrations applied. The generated files should be committed alongside the SQL changes — they are the source of truth for query parameter and return types throughout the codebase.

### Start the server

```bash
# Development (watch mode)
npm run start:dev

# Production build then start
npm run build
npm run start:prod
```

## BullMQ consumers

Two consumers process incoming webhook-style updates from payment providers:

- **`payments` queue** — updates payment status by `external_id`
- **`subscriptions` queue** — updates subscription fields (`status`, `subscriptionType`, `lengthDays`, `renewDate`) by `external_id`

Both queues are configured with 5 retry attempts, exponential backoff starting at 1 s, and `removeOnFail: false` so failed jobs are retained for inspection. Each failed attempt is logged with the error reason and current attempt count.

Job data types are exported from the respective `*.types.ts` files (`UpdatePaymentJobData`, `UpdateSubscriptionJobData`) for use by the enqueuing service.
