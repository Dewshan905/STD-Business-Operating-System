# STD Business System Enterprise ERP

Enterprise ERP source repository for STD Group, designed from the business blueprint in `STD-Business-System-v1.0-Master-Business-Blueprint.md`.

## What Is Included

- NestJS backend with Prisma ORM, JWT authentication, RBAC guards, Swagger, Socket.IO notifications, Redis/BullMQ readiness, Helmet, compression, validation, and rate limiting.
- PostgreSQL Prisma schema covering branches, users, employees, inventory, sales, purchasing, finance, rental, agriculture, audit logs, and notifications.
- React + TypeScript + Vite frontend with dashboard, POS, inventory, purchasing, HR, finance, rental, agriculture, reports, admin, and settings screens.
- Docker Compose for PostgreSQL, API, and frontend.
- Seed data and documentation.

## Current Tooling Note

The active backend stack is Node.js/NestJS. Earlier ASP.NET files remain only as historical reference from the previous stack request.

## Quick Start

```powershell
cd "E:\STD\STD Business System"
docker compose up --build
```

For local frontend development:

```powershell
cd frontend
npm install
npm run dev
```

For local backend development:

```powershell
cd backend
npm install
npx prisma generate
npm run start:dev
```

## Default Seed Users

| User | Role | Password |
|---|---|---|
| owner@std.lk | Owner | ChangeMe#2026 |
| manager@std.lk | General Manager | ChangeMe#2026 |
| cashier@std.lk | Cashier | ChangeMe#2026 |

Change all seeded credentials before production use.
