# Submission Note

## Repository

This repository contains the full source code for the task manager application.
The main project folders are:

- `backend/`
- `frontend/`

## Setup and Run Instructions

1. Start the backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend server: http://localhost:5000

2. Start the frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend app: http://localhost:3000

## Assumptions and Trade-Offs

- Local MongoDB is the primary persistence option. MongoDB Atlas or a local
  instance should be configured via `backend/.env`.
- Docker support was intentionally removed to keep this submission focused on
  local development and simplicity.
- The feature is implemented as a small task manager with core CRUD flows and
  task filtering, not as a full production-ready deployment setup.
- Clarity and correctness were prioritized over extra production features like
  authentication, role-based access, or advanced deployment automation.
