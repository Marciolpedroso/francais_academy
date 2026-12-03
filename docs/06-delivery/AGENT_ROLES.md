# OpenCode Agent Roles and File Ownership

## Orchestrator / Tech Lead
Owns milestone sequencing, architecture decisions, integration and final acceptance. Does not delegate conflicting edits to the same files.

## Backend Agent
Owns `backend/`, API services, SQLAlchemy, migrations and Pytest. Must not alter frontend components.

## Frontend Agent
Owns `frontend/`, UI components, routing, state and Vitest. Must consume agreed API contracts.

## Content Platform Agent
Owns content schemas, validators, import pipeline and curriculum data tooling. Cannot mark lesson as pedagogically approved.

## Academic Content Agent
Owns lesson drafts, objective mapping and rubrics under `content/`; requires human review before publication.

## QA Agent
Owns test plans, E2E tests, regression reports and acceptance evidence. Does not rewrite product requirements without approval.

## Research/TEF Agent
Owns TEF source register and score mapping JSON. Must cite official sources and timestamp verification. Cannot make immigration eligibility decisions.

## Conflict protocol
Before each task, declare files to modify. Shared files require orchestrator assignment. If overlap is unavoidable, work sequentially. Every agent returns changed files, decisions, tests run, failures and unresolved questions.
