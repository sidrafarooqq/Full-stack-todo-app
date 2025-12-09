# Todo App Frontend

This is the Next.js frontend for the Todo application. It consumes the FastAPI backend API for user authentication and task management.

## Features

- User registration and login
- Displaying a list of user's tasks
- Creating, editing, and deleting tasks
- Responsive design
- JWT-based authentication

## Technology Stack

- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS
- jwt-decode

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Environment Variables

Create a `.env.local` file in the `frontend/` directory.

```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

- `NEXT_PUBLIC_API_URL`: The URL of your FastAPI backend API.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd todo-app/frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### Running the Application

```bash
npm run dev
# or
yarn dev
```
The frontend application will be available at `http://localhost:3000`.

## Available Routes

-   `/`: Redirects to `/signin`.
-   `/signin`: User sign-in page.
-   `/signup`: User sign-up page.
-   `/dashboard`: Displays the list of tasks (requires authentication).

## Authentication

-   Users can sign up and log in using username and password.
-   A JWT (JSON Web Token) is received upon successful login and stored in local storage.
-   This token is automatically attached to subsequent API requests to authenticate the user.
