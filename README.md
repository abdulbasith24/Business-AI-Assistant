# Business AI Assistant Platform

A reusable, production-ready AI chatbot platform designed for solo developers and teams. This project uses a modular monolith backend architecture combined with a feature-first frontend, managed inside an npm workspaces monorepo.

---

## Repository Structure

```text
business-ai-assistant/
├── apps/
│   ├── api/                     # NestJS Backend Application
│   └── web/                     # Next.js Frontend Application
├── packages/
│   ├── shared-types/            # Common TypeScript interfaces & database entity typings
│   ├── shared-constants/        # Centralized system constants & error codes
│   └── shared-utils/            # Hashing, text normalization, and formatting helpers
├── docs/                        # Context and architecture documentation
├── .env.example                 # Environment variables template
├── package.json                 # Monorepo configuration and workspaces definition
└── tsconfig.json                # Project-wide base TypeScript configuration
```

---

## Technology Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Shadcn/UI
- **Backend**: NestJS, TypeScript, Prisma (ORM)
- **Database**: PostgreSQL (with the `pgvector` extension)
- **AI Integration**: Gemini API (via AI Provider Abstraction)
- **Monorepo Manager**: Native `npm workspaces`

---

## Quick Start & Installation

### Prerequisites

- **Node.js**: `v20.x` LTS recommended
- **NPM**: `v10.x` or higher
- **PostgreSQL**: `v16.x` or higher with `pgvector` enabled

### Setup Steps

1. **Clone and Install Dependencies**:

   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and configure your local development parameters:

   ```bash
   cp .env.example .env
   ```

3. **Initialize Prisma (Backend)**:
   Build the database schema client:

   ```bash
   npm run db:generate
   ```

4. **Verify Monorepo Integrity**:
   Verify everything compiles, formats, and checks cleanly:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```

---

## Development Scripts

Run scripts from the monorepo root using workspaces:

| Command               | Description                                             |
| :-------------------- | :------------------------------------------------------ |
| `npm run dev:api`     | Run NestJS backend in hot-reload watch mode (Port 3001) |
| `npm run dev:web`     | Run Next.js frontend in development mode (Port 3000)    |
| `npm run build`       | Build all packages and applications                     |
| `npm run typecheck`   | Run TypeScript compilation check across all modules     |
| `npm run lint`        | Run ESLint validation checks                            |
| `npm run format`      | Run Prettier formatter                                  |
| `npm run db:generate` | Generate Prisma Client code for backend usage           |
| `npm run db:migrate`  | Run Prisma migrations against local database            |

---

## Core Development Standards

1. **Modular Monolith**: Enforce the pattern: `Controller -> Service -> Repository -> Prisma`. Never call database models directly in controllers.
2. **AI Independence**: Never access Gemini/AI APIs directly from business modules. Use the `AIProvider` interface abstraction.
3. **TypeScript Strict Mode**: Enforced across all apps and packages. Never use `any`.
4. **DTOs**: Every endpoint must use explicit DTOs (`class-validator`) for request validation.
