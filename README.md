# HireMate AI

**AI-assisted recruitment, resume analysis, job matching, and interview evaluation.**

HireMate AI is a full-stack recruitment platform built as a pnpm monorepo: Next.js web client, Express + TypeScript API, and Prisma/PostgreSQL data layer. It showcases authentication, role-aware workflows, document processing, API boundaries, and AI-assisted candidate insights.

> **Status:** Active portfolio project. Some AI integrations and production-readiness work remain on the roadmap; see below.

## Features / modules

- Candidate and recruiter recruitment workflows
- JWT authentication and role-aware API routes
- PDF/DOCX resume upload and text extraction
- Resume analysis and job-matching modules
- Interview workflow and evaluation routes
- Next.js frontend, Express API, Prisma data layer, PostgreSQL

## Architecture

```mermaid
flowchart LR
  U[Candidate / Recruiter] --> W[Next.js Web App]
  W --> A[Express + TypeScript API]
  A --> Auth[JWT Authentication / Role Checks]
  A --> Resume[Resume Upload & Parsing]
  A --> Match[Resume Analysis & Job Matching]
  A --> Interview[Interview Workflow / Evaluation]
  Auth --> DB[(PostgreSQL via Prisma)]
  Resume --> DB
  Match --> DB
  Interview --> DB
```

## Repository structure

```text
apps/
  web/                 Next.js frontend
  api/                 Express + TypeScript API
packages/
  database/            Prisma schema and generated client
.github/workflows/     CI automation
```

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| API | Node.js, Express 5, TypeScript |
| Data | PostgreSQL, Prisma |
| Auth | JWT, role-aware access control |
| Resume processing | PDF/DOCX text extraction |
| Tooling | pnpm workspaces, TypeScript, GitHub Actions |

## Run locally

**Prerequisites:** Node.js 24.x, pnpm 10.11.x, PostgreSQL.

```bash
git clone https://github.com/dc-pixel/hiremate-ai.git
cd hiremate-ai
pnpm install
cp .env.example .env
pnpm db:generate
pnpm db:push
pnpm dev
```

Set the database connection and application secrets in `.env` before starting. The root dev command starts the web and API workspaces in parallel; check workspace configuration for ports.

## Quality checks

```bash
pnpm build
pnpm lint
pnpm test
```

Current lint/test scripts include TypeScript validation. Database automated tests are marked pending; type-checking alone does not replace integration, security, or end-to-end tests.

## Security & responsible use

- Never commit API keys, JWT secrets, database credentials, candidate resumes, or PII.
- Use `.env.example` as a configuration template only.
- Validate uploaded files, enforce size/type limits, and restrict access to candidate documents.
- Before production use, review authorization on sensitive routes, rate limiting, logging, error handling, data retention, and authentication/session handling.
- AI-generated assessments should support human review and must not be the sole basis for hiring decisions.

## Roadmap

- [ ] Complete candidate and recruiter dashboard flows
- [ ] Production AI provider integration and failure handling
- [ ] Embedding-based matching with documented evaluation
- [ ] Interview rubric, explainable scoring, and audit trail
- [ ] Automated unit and API integration tests
- [ ] Docker-based full-stack development environment
- [ ] Deployment guide and safe demo environment
- [ ] Accessibility, loading, empty, and error states

## Contributing

1. Create a focused branch for one change.
2. Install dependencies with pnpm.
3. Run build and type checks before opening a PR.
4. Add tests and update docs for behavior changes.
5. Never commit secrets or real candidate data.

## License

MIT
