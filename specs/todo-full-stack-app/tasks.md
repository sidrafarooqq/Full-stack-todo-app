# Tasks for Todo Full-Stack App

This document outlines the tasks required to implement the Todo Full-Stack App.

## Feature: Todo Full-Stack App

A full-stack application for managing a todo list, with a FastAPI backend, Next.js frontend, and a Neon PostgreSQL database.

## User Stories

- **[US1] User Authentication**: As a user, I want to be able to sign up and sign in to the application so that I can securely access my tasks.
- **[US2] Task Management**: As an authenticated user, I want to create, view, update, and delete my tasks so that I can manage my to-do list.

## Implementation Strategy

The implementation will follow a phased approach, starting with an MVP that includes user authentication and basic task management.

1.  **MVP Scope (US1 & US2):** Implement user sign-up, sign-in, and full CRUD functionality for tasks.
2.  **Incremental Delivery:** Each user story is designed to be an independently testable and deliverable increment.

---

## Phase 1: Project Setup

### Goal
Initialize the backend and frontend project structures.

### Tasks

-   [X] T001 [P] Initialize FastAPI project in `backend/`
-   [X] T002 [P] Initialize Next.js with App Router project in `frontend/`
-   [X] T003 [P] Install and configure Tailwind CSS in `frontend/`

---

## Phase 2: Foundational & Database

### Goal
Set up the database, and establish foundational configurations that user stories will depend on.

### Tasks

-   [X] T004 Setup Neon PostgreSQL instance and obtain connection string
-   [X] T005 Create `tasks` table in the Neon database
-   [X] T006 [P] Configure `DATABASE_URL` in the backend environment (`backend/.env`)
-   [X] T007 [P] Create a `User` model with SQLModel for authentication in `backend/app/models/user.py`

---

## Phase 3: [US1] User Authentication

### Goal
Implement user sign-up and sign-in functionality.

### Independent Test Criteria
-   A new user can create an account.
-   An existing user can sign in and receive a JWT.
-   API routes related to tasks are protected and cannot be accessed without a valid JWT.

### Tasks

-   [X] T008 [US1] Create a `User` schema for request and response in `backend/app/schemas/user.py`
-   [X] T009 [US1] Implement user registration endpoint in `backend/app/api/endpoints/users.py`
-   [X] T010 [US1] Implement user login endpoint that returns a JWT in `backend/app/api/endpoints/auth.py`
-   [X] T011 [US1] Implement JWT verification middleware in `backend/app/middleware/auth.py`
-   [X] T012 [P] [US1] Create a reusable API client module in the frontend in `frontend/lib/api.ts`
-   [X] T013 [P] [US1] Set up sign-up and sign-in forms in `frontend/app/(auth)/`
-   [X] T014 [US1] Implement logic to securely store JWT on the client-side in `frontend/lib/auth.ts`
-   [X] T015 [US1] Create a test for the user registration endpoint in `backend/tests/api/test_users.py`
-   [X] T016 [US1] Create a test for the user login endpoint in `backend/tests/api/test_auth.py`

---

## Phase 4: [US2] Task Management

### Goal
Implement CRUD (Create, Read, Update, Delete) functionality for tasks.

### Independent Test Criteria
-   An authenticated user can create a new task.
-   An authenticated user can view a list of their tasks.
-   An authenticated user can update an existing task.
-   An authenticated user can delete a task.
-   Users cannot view or modify tasks belonging to other users.

### Tasks

-   [X] T017 [US2] Create `Task` SQLModel model in `backend/app/models/task.py`
-   [X] T018 [US2] Create `Task` Pydantic schemas for CRUD operations in `backend/app/schemas/task.py`
-   [X] T019 [US2] Implement CRUD API routes for tasks in `backend/app/api/endpoints/tasks.py`
-   [X] T020 [US2] Protect task routes using `user_id` from the JWT in `backend/app/api/endpoints/tasks.py`
-   [X] T021 [P] [US2] Implement API client functions for all task CRUD operations in `frontend/lib/api.ts`
-   [X] T022 [P] [US2] Implement UI page to display a list of tasks in `frontend/app/dashboard/page.tsx`
-   [X] T023 [P] [US2] Implement UI component for creating a new task in `frontend/components/CreateTaskForm.tsx`
-   [X] T024 [P] [US2] Implement UI component for editing a task in `frontend/components/EditTaskForm.tsx`
-   [X] T025 [US2] Create tests for all task CRUD endpoints in `backend/tests/api/test_tasks.py`

---

## Phase 5: Polish & Cross-Cutting Concerns

### Goal
Improve user experience and add documentation.

### Tasks

-   [X] T026 [P] Implement responsive design for all pages in `frontend/`
-   [X] T027 [P] Implement user-friendly error notifications (e.g., using toasts) in `frontend/`
-   [X] T028 [P] Write a comprehensive `README.md` for the backend service in `backend/README.md`
-   [X] T029 [P] Write a comprehensive `README.md` for the frontend application in `frontend/README.md`

---

## Phase 6: Integration & Deployment

### Goal
Connect and test the full application, then deploy to production environments.

### Tasks

-   [X] T030 [P] Create schema migration scripts using a tool like Alembic in `backend/alembic/`
-   [X] T031 Test all user flows end-to-end (signup -> login -> create task -> edit -> delete)
-   [X] T032 Deploy backend to Render
-   [X] T033 Deploy frontend to Vercel
-   [X] T034 Configure final production environment variables for all services

---

## Dependencies & Parallel Execution

### Story Dependencies
-   **US1** is a prerequisite for **US2**.

### Parallel Opportunities

-   **Phase 1**: Backend and Frontend setup (`T001`, `T002`, `T003`) can be done in parallel.
-   **Phase 3 (US1)**: While backend authentication (`T008`-`T011`) is being built, frontend UI (`T012`-`T014`) can be developed concurrently against a mock API.
-   **Phase 4 (US2)**: Similar to US1, backend task logic (`T017`-`T020`) and frontend task UI (`T021`-`T024`) can be developed in parallel.
-   **Phase 5**: All polishing tasks (`T026`-`T029`) are independent and can be parallelized.

### Task Summary
-   **Total Tasks**: 34
-   **US1 Tasks**: 9
-   **US2 Tasks**: 9
