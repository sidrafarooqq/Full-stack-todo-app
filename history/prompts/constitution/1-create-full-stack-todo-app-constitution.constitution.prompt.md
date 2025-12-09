---
id: 1
title: Create Full-Stack Todo App Constitution
stage: constitution
date: 2025-12-09
surface: agent
model: gemini-2.5-flash
feature: none
branch: master
user: user
command: /sp.constitution
labels: ["constitution", "architecture", "monorepo"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
 - .specify/templates/tasks-template.md
tests:
 - "none"
---

## Prompt

/sp.constitution /speckit.constitution

Create a complete development constitution for a full-stack "Multi-User Todo Web Application"
that will be entirely generated and maintained by Spec-Kit Plus + Claude Code.

The constitution must enforce:

1. Project Architecture Rules
   - Monorepo structure containing /frontend, /backend, /specs.
   - Frontend: Next.js 16 App Router + Tailwind + TypeScript + Better Auth.
   - Backend: FastAPI + SQLModel + Python.
   - Database: Neon Serverless PostgreSQL.
   - Authentication: Better Auth issuing JWT tokens to be verified by FastAPI.

2. Coding Standards
   - Clean architecture, modular structure, reusable components.
   - Consistent naming conventions, no unused files or dead code.
   - Server components by default in Next.js; client components only when required.
   - All backend endpoints must follow RESTful patterns.

3. API Security Rules
   - Every API request must include a JWT in the Authorization: Bearer <token> header.
   - Backend must verify and decode JWT using shared secret BETTER_AUTH_SECRET.
   - All task operations MUST be scoped to the authenticated user.

4. Database Guidelines
   - users table (Better Auth managed)
   - tasks table: id, user_id, title, description, completed, timestamps.
   - Foreign keys + indexes for performance.

5. UI/UX Guidelines
   - Fully responsive, mobile-first.
   - Simple, clean, modern dashboard layout.
   - Error states + loading states required.

6. Development Workflow Rules
   - Every feature begins by updating specs.
   - AI must read specs before modifying code.
   - No manual coding; everything through Spec-Kit AI commands.
   - Specs → Plan → Tasks → Implement.

7. Deployment Standards
   - Frontend deployed on Vercel.
   - Backend deployed on Render / Railway.
   - Database on Neon.
   - All environment variables documented in README.

Generate a complete constitution with sections, bullet points, and crystal-clear rules.

## Response snapshot

Successfully created the project constitution (v1.0.0) and updated related templates (`plan-template.md`, `tasks-template.md`) to align with the new standards. The constitution establishes a full-stack development framework for a multi-user todo application, defining the architecture, coding standards, security rules, and deployment procedures.

## Outcome

- ✅ Impact: High. Established foundational governance for the project.
- 🧪 Tests: N/A. No tests were run.
- 📁 Files: 3 files were modified.
- 🔁 Next prompts: /sp.specify to define the first feature.
- 🧠 Reflection: The process of creating the constitution and updating related files was successful. Using `write_file` was more robust than `replace` for large content changes.

## Evaluation notes (flywheel)

- Failure modes observed: The `replace` tool failed when updating a large file, likely due to whitespace inconsistencies.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): null
- Next experiment: Use `write_file` for multi-section file updates instead of `replace`.
