# Taskify - Mini Project Management Portal

A full-stack project and task management portal built with a React frontend (Vite, Tailwind CSS, Axios) and a Node.js + Express backend using SQLite3.

---

## Features

- **User Authentication**: Secure registration and login using JWT tokens and password hashing via `bcryptjs`.
- **Task Management (CRUD)**: Create, Read, Update (Complete / Start progress), and Delete tasks.
- **Search & Filtering**: Live search by task title, status filtering (All, Pending, In Progress, Completed), and date sorting.
- **Responsive Layout**: Mobile-first grid/list layouts, plus custom Grid/Table layout toggling for desktop views.
- **Dark Mode**: Smooth light/dark mode transitions toggled from the navigation bar, persisting choice in `localStorage`.
- **Data Pagination**: 6 tasks per page with complete pagination buttons and indicators.
- **Form Validations**: Server-side and client-side checks for task title (minimum 3 chars) and description (minimum 20 chars).
- **Error Handling**: Global server-side error capturing, and user-friendly error banners on frontend.

---

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Axios, Lucide React (Icons), React Router v6
- **Backend**: Node.js, Express, SQLite3 (es modules - `"type": "module"`)
- **Database**: SQLite3 (automatically initialized and created at startup)

---

## Folder Structure

```
project-root/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection and table creation
│   ├── controllers/
│   │   ├── authController.js  # Registration and Login logic
│   │   └── taskController.js  # Task CRUD handlers and validation
│   ├── models/
│   │   └── taskModel.js       # SQLite3 raw query promise wrappers
│   ├── routes/
│   │   ├── authRoutes.js      # Auth router binding
│   │   └── taskRoutes.js      # Protected task router binding
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT verifying middleware
│   │   └── errorHandler.js    # Express error interceptor
│   ├── database.sqlite        # Database file (auto-created)
│   ├── server.js              # Express app entrypoint
│   └── package.json           # Backend dependencies and configuration
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Navigation bar, toggles, logout
│   │   │   ├── TaskCard.jsx    # Individual task card block
│   │   │   ├── TaskTable.jsx   # Tabular layout for desktop viewport
│   │   │   ├── FilterBar.jsx   # Status select pill buttons
│   │   │   ├── SearchBar.jsx   # Search text input
│   │   │   ├── Pagination.jsx  # Paginated page switch buttons
│   │   │   ├── StatsCard.jsx   # Summary stat counter box
│   │   │   ├── EmptyState.jsx  # Clean view state placeholder
│   │   │   └── Loader.jsx      # Loading page spin ring
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx   # Task stats, dashboard panels
│   │   │   ├── AddTask.jsx     # Task input form with validations
│   │   │   └── Auth.jsx        # Login/Register tabbed form
│   │   ├── services/
│   │   │   └── api.js          # Axios API service module
│   │   ├── context/
│   │   │   └── ThemeContext.jsx# Theme (Light/Dark) store context
│   │   ├── App.jsx            # Routing and layouts configuration
│   │   └── main.jsx           # React app renderer
│   ├── index.html             # Main entry html
│   ├── tailwind.config.js     # Tailwind setup
│   ├── postcss.config.js      # PostCSS configurations
│   ├── vite.config.js         # Vite compile setups
│   └── package.json           # Frontend dependencies
│
└── README.md                  # Project documentation
```

---

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   JWT_SECRET=super_secret_project_management_portal_key_12345
   ```
4. Start the server:
   - For production / standard start:
     ```bash
     npm start
     ```
   - For development (with nodemon reload):
     ```bash
     npm run dev
     ```
   *(The server will start on port `5000` and automatically create the SQLite database at `backend/database.sqlite`.)*

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *(The React site will start on port `5173`. Open [http://localhost:5173](http://localhost:5173) in your browser.)*

---

## API Endpoints

### Authentication

#### Register a user
- **URL**: `POST /api/auth/register`
- **Body**:
  ```json
  {
    "username": "johndoe",
    "password": "secretpassword"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "user": {
      "id": "23a1a9e8-b80c-4c6e-b3d9-69f83f23bf39",
      "username": "johndoe"
    }
  }
  ```

#### Login a user
- **URL**: `POST /api/auth/login`
- **Body**:
  ```json
  {
    "username": "johndoe",
    "password": "secretpassword"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "user": {
      "id": "23a1a9e8-b80c-4c6e-b3d9-69f83f23bf39",
      "username": "johndoe"
    }
  }
  ```

### Tasks (Protected by JWT)
*All requests below must contain `Authorization: Bearer <token>` in headers.*

#### Get user tasks
- **URL**: `GET /api/tasks`
- **Query Parameters**:
  - `status`: Filter by status (`All`, `Pending`, `In Progress`, `Completed`) - Defaults to `All`
  - `search`: Case-insensitive title lookup string - Defaults to empty
  - `page`: Page index (default: `1`)
  - `limit`: Number of tasks per page (default: `6`)
  - `sort`: Order by created date (`desc` = newest, `asc` = oldest) - Defaults to `desc`
- **Response (200 OK)**:
  ```json
  {
    "tasks": [
      {
        "id": "4e74ca80-a618-40e1-ad77-ff47c87c71ba",
        "user_id": "23a1a9e8-b80c-4c6e-b3d9-69f83f23bf39",
        "title": "Build portal backend",
        "description": "Design node express API endpoints and set up sqlite3 with migrations.",
        "status": "In Progress",
        "created_at": "2026-06-20 08:30:00"
      }
    ],
    "total": 1,
    "page": 1,
    "limit": 6,
    "totalPages": 1
  }
  ```

#### Create a task
- **URL**: `POST /api/tasks`
- **Body**:
  ```json
  {
    "title": "Configure SQLite database",
    "description": "Create db connection script and schema configurations for both users and tasks.",
    "status": "Pending"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "id": "4e74ca80-a618-40e1-ad77-ff47c87c71ba",
    "userId": "23a1a9e8-b80c-4c6e-b3d9-69f83f23bf39",
    "title": "Configure SQLite database",
    "description": "Create db connection script and schema configurations for both users and tasks.",
    "status": "Pending"
  }
  ```

#### Update a task
- **URL**: `PUT /api/tasks/:id`
- **Body**:
  ```json
  {
    "status": "Completed"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "id": "4e74ca80-a618-40e1-ad77-ff47c87c71ba",
    "status": "Completed"
  }
  ```

#### Delete a task
- **URL**: `DELETE /api/tasks/:id`
- **Response (200 OK)**:
  ```json
  {
    "message": "Task deleted successfully",
    "id": "4e74ca80-a618-40e1-ad77-ff47c87c71ba"
  }
  ```

---

## Assumptions & Design Choices

1. **Authentication State**: Logged-in state is checked synchronously on mount using `localStorage`. Axios request interceptors inject the header dynamically. If any API endpoint returns 401, the user is logged out automatically.
2. **Dashboard Statistics**: To maintain accurate totals in the StatsCards regardless of search pagination or status tabs, two concurrent fetches are executed on refresh: one returns *all* user tasks (`limit: 100000`) to compute totals, and one fetches the current active page.
3. **Database Schema**: The database matches the user's design parameters. On startup, SQLite establishes table schemas automatically.
4. **Style Choices**: Styled with Indigo and Slate color palettes, using a Tailwind dark mode config, custom grid layouts, cards, and smooth scale transformations.
