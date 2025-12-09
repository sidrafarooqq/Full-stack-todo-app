<!--
Sync Impact Report:

- Version change: 0.0.0 -> 1.0.0
- Added sections:
  - Core Principles (complete rewrite)
  - Principle 1: Project Architecture Rules
  - Principle 2: Coding Standards
  - Principle 3: API Security Rules
  - Principle 4: Database Guidelines
  - Principle 5: UI/UX Guidelines
  - Principle 6: Development Workflow Rules
  - Principle 7: Deployment Standards
  - Governance
- Removed sections:
  - All placeholder principles and sections from the previous template.
- Templates requiring updates:
  - ✅ updated: .specify/templates/plan-template.md
  - ✅ updated: .specify/templates/tasks-template.md
  - ⚠ pending: Review .specify/templates/spec-template.md for any required alignment.
- Follow-up TODOs:
  - None.
-->
# Multi-User Todo Web Application Constitution

## Core Principles

### I. Project Architecture Rules
This principle enforces a standardized monorepo structure and technology stack to ensure consistency and streamline development.
- **Structure**: The project MUST be a monorepo containing `/frontend`, `/backend`, and `/specs` directories.
- **Frontend**: The frontend MUST be built with Next.js (v16+ App Router), TypeScript, and Tailwind CSS. Authentication UI MUST be handled by Better Auth.
- **Backend**: The backend API MUST be built with Python, using the FastAPI framework and SQLModel for database interactions.
- **Database**: The application MUST use Neon Serverless PostgreSQL as its database.
- **Authentication**: Authentication MUST be handled by Better Auth, which will issue JWT tokens for client-side session management.

### II. Coding Standards
This principle mandates clean, modular, and maintainable code to promote long-term project health.
- **Style**: Code MUST adhere to clean architecture principles, with a modular structure and an emphasis on reusable components.
- **Consistency**: The project MUST maintain consistent naming conventions and contain no unused files or dead code.
- **Frontend Components**: Next.js components MUST be Server Components by default. Client Components (`'use client'`) are only to be used when client-side interactivity is explicitly required.
- **Backend Endpoints**: All backend endpoints MUST follow RESTful API design patterns.

### III. API Security Rules
This principle establishes strict security protocols for the API to protect user data.
- **Authorization**: Every API request that requires authentication MUST include a JSON Web Token (JWT) in the `Authorization: Bearer <token>` header.
- **Verification**: The backend MUST verify and decode the JWT on every protected endpoint using a shared secret (`BETTER_AUTH_SECRET`).
- **Data Scoping**: All database operations for tasks (Create, Read, Update, Delete) MUST be strictly scoped to the `user_id` extracted from the authenticated JWT. Users must NEVER be able to access or modify another user's data.

### IV. Database Guidelines
This principle defines the database schema and standards for data integrity.
- **User Management**: The `users` table is managed by the Better Auth library.
- **Tasks Table**: A `tasks` table MUST exist with the following columns: `id` (Primary Key), `user_id` (Foreign Key to users), `title` (String), `description` (Text), `completed` (Boolean), `created_at` (Timestamp), `updated_at` (Timestamp).
- **Integrity**: Foreign keys and appropriate indexes MUST be implemented to ensure data integrity and query performance.

### V. UI/UX Guidelines
This principle ensures a high-quality, modern, and accessible user experience.
- **Responsiveness**: The user interface MUST be fully responsive and mobile-first.
- **Aesthetics**: The UI MUST have a simple, clean, and modern dashboard layout, styled with Tailwind CSS.
- **User Feedback**: The application MUST provide clear visual feedback for loading states (e.g., spinners) and error states (e.g., toast notifications or error messages) for all asynchronous operations.

### VI. Development Workflow Rules
This principle enforces a strict, AI-driven, Spec-Driven Development (SDD) process.
- **Spec-First**: Every new feature or modification MUST begin by creating or updating a specification file in the `/specs` directory.
- **AI-Driven**: The AI agent MUST read and fully comprehend the relevant specification before generating or modifying any code.
- **No Manual Code**: All application code MUST be generated and maintained by Spec-Kit AI commands. Manual coding is strictly forbidden to ensure consistency.
- **Process**: The development process MUST follow the `Specs -> Plan -> Tasks -> Implement` sequence.

### VII. Deployment Standards
This principle defines the deployment targets and operational requirements for the application.
- **Hosting**:
  - The frontend MUST be deployed to Vercel.
  - The backend MUST be deployed to Render or Railway.
  - The database MUST be hosted on Neon.
- **Configuration**: All environment variables required for deployment and local development MUST be clearly documented in the root `README.md` file.

## Governance
This Constitution is the single source of truth for all development standards and practices. All generated code, specifications, and architectural plans must comply with these principles.
- **Compliance**: All automated and manual review processes must validate compliance with this constitution.
- **Amendments**: Any changes to this constitution require a documented proposal, review, and an update to the version number.

**Version**: 1.0.0 | **Ratified**: 2025-12-09 | **Last Amended**: 2025-12-09