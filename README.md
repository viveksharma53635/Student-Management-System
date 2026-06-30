# Student Management System

A simple beginner-friendly Student Management System built with Node.js, Express.js, PostgreSQL, React, Axios, and Bootstrap 5.

## Project Structure

```text
backend/
  config/db.js
  controllers/studentController.js
  controllers/markController.js
  models/studentModel.js
  models/markModel.js
  routes/studentRoutes.js
  sql/database.sql
  .env.example
  index.js
  package.json

frontend/
  src/components/Navbar.jsx
  src/components/StudentForm.jsx
  src/components/StudentTable.jsx
  src/services/studentService.js
  src/App.jsx
  src/main.jsx
  src/index.css
  index.html
  package.json
```

## Setup Instructions

1. Create the PostgreSQL database and tables.

```bash
psql -U postgres -f backend/sql/database.sql
```

If `CREATE DATABASE` works but the tables are not created, open PostgreSQL, connect to `student_management`, and run the table commands from `backend/sql/database.sql`.

2. Configure backend environment variables.

```bash
cd backend
cp .env.example .env
```

Update `DB_PASSWORD` in `.env`.

3. Install and run the backend.

```bash
cd backend
npm install
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

4. Install and run the frontend.

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/students` | Create a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |
| POST | `/api/marks` | Create marks |
| GET | `/api/marks` | Get all marks |
| PUT | `/api/marks/:id` | Update marks |
| DELETE | `/api/marks/:id` | Delete marks |

## Example API Requests

Create student:

```json
{
  "first_name": "Amit",
  "last_name": "Sharma",
  "email": "amit@example.com",
  "phone": "9876543210",
  "dob": "2002-05-14",
  "course": "Computer Science"
}
```

Example response:

```json
{
  "success": true,
  "message": "Student created successfully.",
  "data": {
    "student_id": 1,
    "first_name": "Amit",
    "last_name": "Sharma",
    "email": "amit@example.com",
    "phone": "9876543210",
    "dob": "2002-05-14T00:00:00.000Z",
    "course": "Computer Science",
    "created_at": "2026-06-29T10:00:00.000Z"
  }
}
```

Create mark:

```json
{
  "student_id": 1,
  "subject": "Mathematics",
  "marks": 88
}
```

Example response:

```json
{
  "success": true,
  "message": "Mark created successfully.",
  "data": {
    "mark_id": 1,
    "student_id": 1,
    "subject": "Mathematics",
    "marks": 88,
    "created_at": "2026-06-29T10:10:00.000Z"
  }
}
```

## Common Errors and Fixes

`password authentication failed for user postgres`

Check `DB_USER` and `DB_PASSWORD` in `backend/.env`.

`database "student_management" does not exist`

Run `backend/sql/database.sql` in PostgreSQL.

`relation "students" does not exist`

Connect to the `student_management` database and run the table creation SQL.

`Network Error` in React

Make sure the backend is running on `http://localhost:5000`.

`A student with this email already exists.`

Use a different email because the `students.email` column is unique.

## Complete Request Flow

React sends an Axios request from `frontend/src/services/studentService.js`.

The request reaches an Express route in `backend/routes/studentRoutes.js`.

The route calls the correct controller function in `backend/controllers`.

The controller validates the request, handles success or error responses, and calls the model.

The model runs a parameterized SQL query using `$1`, `$2`, and similar placeholders.

PostgreSQL returns rows to the model, then the controller sends JSON back to React.
