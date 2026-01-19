# Task Manager Backend API

A scalable and secure Node.js backend application developed as part of a Backend Developer Internship assignment. This project implements JWT-based authentication, role-based access control, and a task management system using MongoDB.

**Status:** Complete Backend Implementation
**Level:** Internship / Junior Developer

---

## Table of Contents

* Features
* Tech Stack
* Project Structure
* Setup Instructions
* API Documentation
* Security Practices
* Scalability Notes
* Common Mistakes to Avoid

---

## Features

### Core Features

* User registration and login using JWT authentication
* Secure password hashing using bcrypt
* Task management with full CRUD operations
* Authorization ensuring users can access only their own tasks
* Admin-level access to view all users’ tasks
* Task filtering by status and priority
* Task statistics summary by status
* Centralized global error handling
* API versioning using `/api/v1`
* Environment-based configuration using `.env`

### Security Features

* JWT tokens with configurable expiration
* Passwords never stored in plain text
* Configurable CORS support
* Input validation via Mongoose schemas
* Role-based access control (User / Admin)
* Strict user data isolation

---

## Tech Stack

| Layer                  | Technology            |
| ---------------------- | --------------------- |
| Runtime                | Node.js (v20+)        |
| Framework              | Express.js            |
| Database               | MongoDB Atlas         |
| ODM                    | Mongoose              |
| Authentication         | JSON Web Tokens (JWT) |
| Password Hashing       | Bcrypt                |
| Environment Management | Dotenv                |
| Development Tooling    | Nodemon               |

---

## Project Structure

```
task-manager-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── jwtHelper.js
│   │   └── responseFormatter.js
│   └── app.js
├── server.js
├── .env
├── .gitignore
├── package.json
├── Task-Manager-API.postman_collection.json
├── API_DESIGN.md
└── README.md
```

---

## Setup Instructions

### Prerequisites

* Node.js v20 or higher
* MongoDB Atlas account (free tier)
* Postman
* Git

---

### Step 1: Clone the Project

```bash
cd D:\Projects\task-manager-backend
```

---

### Step 2: Install Dependencies

```bash
npm install
```

---

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/task-manager?retryWrites=true&w=majority

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRE=7d
```

**MongoDB Atlas Setup:**

1. Create a free MongoDB Atlas cluster
2. Create a database user
3. Whitelist your IP address
4. Copy the connection string

---

### Step 4: Start Development Server

```bash
npm run dev
```

Expected output:

```
MongoDB connected successfully
Server running on http://localhost:5000
Environment: development
```

---

### Step 5: Test APIs

* Open Postman
* Import `Task-Manager-API.postman_collection.json`
* Test authentication and task endpoints

---

## API Documentation

### Base URL

```
http://localhost:5000/api/v1
```

### Authorization Header

```
Authorization: Bearer <jwt_token>
```

### Standard Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {},
  "timestamp": "2026-01-19T12:00:00.000Z"
}
```

---

## Security Practices

* Passwords are hashed using bcrypt with salt rounds
* JWT tokens include expiration to reduce misuse
* Environment variables protect sensitive data
* Middleware enforces authentication and authorization
* Mongoose schemas validate user inputs
* Users cannot access or modify other users’ data

---

## Scalability Notes

### Current Architecture

* Single Express-based Node.js service
* MongoDB Atlas handles database scaling
* Modular project structure for maintainability

### Future Improvements

* Redis caching for frequently accessed data
* Database indexing and pagination
* Load balancing using PM2 and Nginx
* Microservices separation (Auth, Task services)
* Docker containerization
* Centralized logging and monitoring

---

## Common Mistakes to Avoid

* Storing passwords in plain text
* Exposing sensitive fields in API responses
* Hardcoding secrets in source code
* Skipping authorization checks
* Missing error handling for database operations
* Using decoded JWTs without verification

---

## NPM Scripts

```bash
npm run dev     # Start development server
npm start       # Start production server
npm install     # Install dependencies
```

---

## License

This project was developed as part of a Backend Developer Internship assignment.

---

## Support

For detailed endpoint design and API behavior, refer to `API_DESIGN.md`.
