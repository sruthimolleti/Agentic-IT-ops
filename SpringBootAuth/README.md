# SpringBootAuth

A standalone **Java Spring Boot** login/auth API for the Agentic-IT-ops project. It is fully self-contained — it does **not** touch or depend on the existing TypeScript/Node.js monorepo.

## Stack

- Java 17
- Spring Boot 3.3.x (Web, Security, Data JPA, Validation)
- JWT auth (JJWT 0.12.x) with BCrypt password hashing
- H2 in-memory database (no external DB needed to run locally)
- Maven

## Prerequisites

- JDK 17+ (`java -version`)
- Maven 3.9+ (`mvn -version`) — or use the Maven wrapper if you add one

## Run it

From the `SpringBootAuth/` directory:

```bash
mvn spring-boot:run
```

The service starts on **http://localhost:8085** (override with `PORT`, e.g. `PORT=9000 mvn spring-boot:run`).

To build a runnable jar instead:

```bash
mvn clean package
java -jar target/springboot-auth-0.0.1-SNAPSHOT.jar
```

## Running URLs / endpoints

| Method | URL                          | Auth        | Description                          |
|--------|------------------------------|-------------|--------------------------------------|
| GET    | `/`                          | public      | Service info + endpoint list         |
| GET    | `/api/health`                | public      | Health check                         |
| POST   | `/api/auth/register`         | public      | Create an account, returns JWT       |
| POST   | `/api/auth/login`            | public      | Log in, returns JWT                  |
| GET    | `/api/auth/me`               | Bearer JWT  | Returns the current authenticated user |
| GET    | `/h2-console`                | public (dev)| H2 database web console              |

## Try it with curl

Register:

```bash
curl -X POST http://localhost:8085/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","password":"password123"}'
```

Login:

```bash
curl -X POST http://localhost:8085/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ada@example.com","password":"password123"}'
```

Both return:

```json
{
  "token": "<jwt>",
  "tokenType": "Bearer",
  "expiresInMs": 86400000,
  "email": "ada@example.com",
  "name": "Ada Lovelace"
}
```

Call a protected endpoint with the token:

```bash
curl http://localhost:8085/api/auth/me \
  -H "Authorization: Bearer <jwt>"
```

## Configuration

Set these as environment variables (defaults are for local dev only):

| Variable            | Default                                             | Notes                                   |
|---------------------|-----------------------------------------------------|-----------------------------------------|
| `PORT`              | `8085`                                              | HTTP port                               |
| `JWT_SECRET`        | `change-this-super-secret-key-min-32-characters-long` | **Change in production.** Min 32 chars. |
| `JWT_EXPIRATION_MS` | `86400000` (24h)                                    | Token lifetime in milliseconds          |

## Notes

- The H2 database is **in-memory** — all users are wiped on restart. Swap the datasource in `application.properties` for PostgreSQL/MySQL to persist data.
- Passwords are stored as BCrypt hashes; plaintext passwords are never persisted.
- The API is stateless (no server sessions) — clients authenticate by sending the JWT on each request.
