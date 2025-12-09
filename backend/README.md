# Todo App Backend

This is the FastAPI backend for the Todo application. It provides a RESTful API for user authentication and managing todo tasks.

## Features

- User registration and login (JWT authentication)
- CRUD operations for tasks
- Task ownership protection (users can only manage their own tasks)

## Technology Stack

- FastAPI
- SQLModel (with Pydantic and SQLAlchemy)
- PostgreSQL (via Neon)
- Python-JOSE (for JWT handling)
- Passlib (for password hashing)

## Setup

### Prerequisites

- Python 3.9+
- Poetry (recommended for dependency management) or pip
- A PostgreSQL database (e.g., using Neon.tech)

### Environment Variables

Create a `.env` file in the `backend/` directory based on `backend/.env.example`:

```
DATABASE_URL="postgresql://user:password@host:port/dbname"
SECRET_KEY="your-super-secret-key-that-is-long-and-random"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

- `DATABASE_URL`: Connection string for your PostgreSQL database.
- `SECRET_KEY`: A strong, random string used for signing JWT tokens.
- `ALGORITHM`: The algorithm used for JWT signing (e.g., HS256).
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Lifetime of the access token in minutes.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd todo-app/backend
    ```

2.  **Install dependencies (using Poetry):**
    ```bash
    poetry install
    poetry shell
    ```
    (or using pip: `pip install -r requirements.txt`)

### Running the Application

```bash
uvicorn app.main:app --reload --port 8000
```
The API documentation (Swagger UI) will be available at `http://localhost:8000/docs`.

### Database Migrations (using Alembic)

This project is set up to use Alembic for database migrations.

1.  **Initialize Alembic (one-time setup):**
    ```bash
    alembic init -t sqlmodel alembic
    ```
    *Note: This command generates the `alembic/` directory and `alembic.ini`.*

2.  **Edit `alembic.ini`:**
    Uncomment and set `sqlalchemy.url` to your `DATABASE_URL` (or configure it to read from environment variables).

3.  **Edit `alembic/env.py`:**
    - Import `SQLModel.metadata`: `from sqlmodel import SQLModel`
    - Set `target_metadata = SQLModel.metadata`
    - Import your models, e.g., `from app.models.user import User` and `from app.models.task import Task`

4.  **Generate a new migration:**
    ```bash
    alembic revision --autogenerate -m "Initial migration"
    ```

5.  **Apply migrations:**
    ```bash
    alembic upgrade head
    ```

### Testing

```bash
pytest
```

## API Endpoints

-   `/api/users/`: User registration.
-   `/api/auth/token`: User login, returns JWT access token.
-   `/api/tasks/`: CRUD operations for tasks (requires authentication).
-   `/api/tasks/{task_id}`: Specific task CRUD operations (requires authentication).
