# School Management System

A work-in-progress school management system built to manage core school operations and academic records. The project is currently focused on the backend API; the Next.js frontend is planned.

> **Project status:** In development. Features and documentation will evolve as the project progresses.

## Tech Stack

### Backend
- Node.js
- Express 5
- TypeScript
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing
- Multer for image uploads
- CORS and dotenv

### Planned Frontend
- Next.js
- TypeScript

## Current Backend Modules

The backend currently contains route and controller modules for:

- **Authentication** — sign in, sign out, current-user lookup, and admin-controlled user registration.
- **User Management** — user listing, retrieval, update, and deletion.
- **Student Management** — student CRUD operations.
- **Parent Management** — parent CRUD operations.
- **Teacher Management** — teacher CRUD operations.
- **Subject Management** — subject CRUD operations.
- **Class Management** — class CRUD operations, including grade, section, room, and academic year.
- **Class-Subject Management** — associates subjects and teachers with classes.
- **Enrollment Management** — associates students with classes.
- **Attendance Management** — records and manages student attendance.
- **Exam Management** — manages exams associated with classes and subjects.
- **Grade Management** — records and manages student scores.
- **Image Upload** — uploads and removes image files.

The Academic Result calculation service is being developed. A Next.js frontend has not been added to this repository yet.

## Project Structure

Current repository layout:

```text
school-management-system/
├── backend/
│   ├── controller/
│   ├── database/
│   ├── guards/
│   ├── helper/
│   ├── models/
│   ├── routes/
│   ├── service/
│   ├── app.ts
│   ├── server.ts
│   ├── package.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- MongoDB database (local MongoDB or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/chetraemm-del/school-management-system.git
cd school-management-system
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend/` directory:

```env
PORT=8000
MONGO_URL=your_mongodb_connection_string

LOCAL_DOMAIN=http://localhost:3000
CLIENT_DOMAIN=http://localhost:3000

JWT_SECRET=replace_with_a_long_random_secret
JWT_LIFETIME=1d

COOKIE_EXPIRE=1
COOKIE_DOMAIN=localhost
COOKIE_SAMESITE=lax

NODE_ENV=development
```

Adjust the frontend origins and cookie settings for your local or production environment. Keep your real `.env` file private and never commit secrets to Git.

### 4. Run the backend in development

From the `backend/` directory:

```bash
npm run dev
```

The API uses port `8000` by default. When the server starts, visit:

```text
http://localhost:8000/
```

Expected response:

```text
Server is live!
```

### 5. Build and run

```bash
npm run build
npm start
```

## API Route Groups

All API routes are mounted under `/api`.

| Route prefix | Module |
|---|---|
| `/api/auth` | Authentication |
| `/api/user` | User management |
| `/api/student` | Student management |
| `/api/parent` | Parent management |
| `/api/teacher` | Teacher management |
| `/api/subject` | Subject management |
| `/api/class` | Class management |
| `/api/classSubject` | Class-subject assignments |
| `/api/enrollment` | Student enrollments |
| `/api/attendance` | Attendance |
| `/api/exam` | Exams |
| `/api/grade` | Grades |
| `/api/upload` | Image uploads |

Most management routes require authentication and apply role-based access checks. Available role names in the current backend include `super`, `admin`, `teacher`, `office`, and `librarian`. Access permissions vary by route.

## Development Notes

- Academic year is stored on the Class model.
- Enrollment connects a Student to a Class.
- Exams are associated with a Class and a Subject.
- Grades connect a Student to an Exam.
- Attendance records connect a Student to a Class and a date.
- Image uploads currently use local disk storage in the backend.

## Roadmap

- [x] Set up the Express and TypeScript backend
- [x] Connect MongoDB with Mongoose
- [x] Implement core management route and model modules
- [x] Add JWT authentication and role-based authorization
- [ ] Complete Academic Result calculations and API
- [ ] Build the Next.js + TypeScript frontend
- [ ] Connect the frontend to the backend API
- [ ] Add automated tests and API documentation
- [ ] Deploy the application

## Project Status

This project is actively being developed as a learning and portfolio project. Some modules and workflows may still need validation, refinement, and testing before production use.

## License

No license has been specified yet.
