# Full Stack Student Management System — Week 4 (Codomax Digital Solutions Internship)

A complete Full Stack Student Management System combining a **React.js + Vite** frontend with a **Node.js + Express.js + MySQL** REST API.

## Architecture

```text
week4-fullstack-student-system/
├── sql/schema.sql          # MySQL database schema & seed data
├── backend/                # Express.js REST API + MySQL repository
│   ├── src/
│   ├── tests/
│   └── package.json
└── frontend/               # React.js + Vite SPA
    ├── src/
    ├── tests/
    └── package.json
```

## Setup & Running Locally

1. **Initialize MySQL Database:** Run `sql/schema.sql` in MySQL.
2. **Backend:**
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm start
   ```
3. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. **Production Single-Server Mode:** Build `frontend` (`npm run build`), and `backend/src/app.js` automatically serves `frontend/dist` alongside `/api/students` and `/api/health`.
