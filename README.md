# Task Manager Backend API

A scalable, secure Node.js backend for a Task Management system with JWT authentication, role-based access control, and MongoDB integration.

**Status**: ✅ Complete Backend Implementation
**Level**: Internship/Junior Developer

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Security Practices](#security-practices)
- [Scalability Notes](#scalability-notes)
- [Common Mistakes to Avoid](#common-mistakes-to-avoid)

---

## ✨ Features

### Core Features

- ✅ **User Authentication** - Register & Login with JWT tokens
- ✅ **Password Security** - Bcrypt hashing with salt rounds
- ✅ **Task Management** - Full CRUD operations
- ✅ **Authorization** - Users can only access their own tasks
- ✅ **Admin Access** - Admins can view all user tasks
- ✅ **Task Filtering** - Filter by status, priority, and custom sorting
- ✅ **Task Statistics** - Get count of tasks by status
- ✅ **Global Error Handling** - Consistent error responses
- ✅ **API Versioning** - `/api/v1/` structure for future upgrades
- ✅ **Environment Configuration** - `.env` file for secrets

### Security Features

- ✅ **JWT Token Expiration** - Tokens expire in 7 days by default
- ✅ **Password Hashing** - Never stored in plain text
- ✅ **CORS Protection** - Configurable cross-origin requests
- ✅ **Input Validation** - Mongoose schema validation
- ✅ **Role-Based Access Control** - User vs Admin roles
- ✅ **User Data Isolation** - Users can't access other users' tasks

---

## 🛠️ Tech Stack

| Layer              | Technology         |
| ------------------ | ------------------ |
| **Runtime**        | Node.js v20+       |
| **Framework**      | Express.js 5.x     |
| **Database**       | MongoDB (Atlas)    |
| **ODM**            | Mongoose 9.x       |
| **Authentication** | JWT (jsonwebtoken) |
| **Password Hash**  | Bcrypt             |
| **Environment**    | Dotenv             |
| **Dev Tool**       | Nodemon            |

---

## 📁 Project Structure

```
task-manager-backend/
├── src/
│   ├── config/
│   │   └── database.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js                  # User schema (name, email, password, role)
│   │   └── Task.js                  # Task schema (title, description, status)
│   ├── controllers/
│   │   ├── authController.js        # Register, Login, GetMe logic
│   │   └── taskController.js        # CRUD, Stats logic
│   ├── routes/
│   │   ├── authRoutes.js            # /auth endpoints
│   │   └── taskRoutes.js            # /tasks endpoints
│   ├── middleware/
│   │   ├── authMiddleware.js        # JWT verification
│   │   └── errorHandler.js          # Global error handling
│   ├── utils/
│   │   ├── jwtHelper.js             # Token generation/verification
│   │   └── responseFormatter.js     # Standard response format
│   └── app.js                       # Express app setup
├── server.js                        # Server entry point
├── .env                             # Environment variables
├── .gitignore                       # Git ignore rules
├── package.json                     # Dependencies
├── Task-Manager-API.postman_collection.json  # Postman collection
├── API_DESIGN.md                    # API design documentation
└── README.md                        # This file
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js v20 or higher
- MongoDB Atlas account (free tier available)
- Postman (for testing APIs)
- Git (for version control)

### Step 1: Clone/Download Project

```bash
cd D:\Projects\task-manager-backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create `.env` File

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/task-manager?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_key_here_change_in_production
JWT_EXPIRE=7d
```

**Get MongoDB URI:**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Whitelist your IP
5. Copy connection string

### Step 4: Start Development Server

```bash
npm run dev
```

**Expected Output:**

```
✅ MongoDB Connected: ac-qdmjinm-shard-00-01.imrdxyn.mongodb.net
📊 Database: task-manager
✅ Server running on http://localhost:5000
📝 Health check: http://localhost:5000/api/v1/health
🔧 Environment: development
```

### Step 5: Test Endpoints

1. Open Postman
2. Import `Task-Manager-API.postman_collection.json`
3. Run requests to test APIs

---

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api/v1
```

### Authentication Header

```
Authorization: Bearer <jwt_token>
```

### Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    /* response data */
  },
  "timestamp": "2026-01-19T12:00:00.000Z"
}
```

---

### Authentication Endpoints

#### Register User

```http
POST /auth/register

Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login User

```http
POST /auth/login

Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { /* user data */ }
}
```

#### Get Current User

```http
GET /auth/me
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "user": { /* user profile */ }
}
```

---

### Task Endpoints

#### Create Task

```http
POST /tasks
Authorization: Bearer <token>

Request:
{
  "title": "Complete project",
  "description": "Finish the backend API",
  "priority": "high",
  "dueDate": "2026-02-01"
}

Response (201):
{
  "success": true,
  "message": "Task created successfully",
  "task": { /* task data */ }
}
```

#### Get All Tasks

```http
GET /tasks?status=pending&priority=high&sort=-createdAt
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "count": 5,
  "tasks": [ /* array of tasks */ ]
}
```

**Query Parameters:**

- `status`: pending | in-progress | completed
- `priority`: low | medium | high
- `sort`: -createdAt (newest) | createdAt (oldest)

#### Get Task Statistics

```http
GET /tasks/stats/summary
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "stats": {
    "pending": 3,
    "in-progress": 2,
    "completed": 5
  }
}
```

#### Get Task by ID

```http
GET /tasks/:id
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "task": { /* task data */ }
}
```

#### Update Task

```http
PUT /tasks/:id
Authorization: Bearer <token>

Request:
{
  "status": "in-progress",
  "priority": "medium"
}

Response (200):
{
  "success": true,
  "message": "Task updated successfully",
  "task": { /* updated task */ }
}
```

#### Delete Task

```http
DELETE /tasks/:id
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## 🔒 Security Practices

### 1. Password Hashing

```javascript
// Never store plain text passwords!
// Bcrypt automatically hashes with 10 salt rounds
const hashedPassword = await bcrypt.hash(password, 10);
```

### 2. JWT Tokens

```javascript
// Tokens expire after 7 days
// If token expired, user must login again
const token = jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: "7d" });
```

### 3. User Isolation

```javascript
// Users can only see their own tasks
const userTasks = await Task.find({ userId: req.userId });
// Admins can see all tasks
```

### 4. Input Validation

```javascript
// Mongoose schema validates all inputs
// Email format, password length, etc.
userSchema.pre("save", async function (next) {
  this.password = await bcrypt.hash(this.password, 10);
});
```

### 5. Environment Variables

```bash
# Never commit .env file to git!
# Store secrets in .env (local) or environment variables (production)
MONGO_URI=mongodb+srv://...
JWT_SECRET=super-secret-key
```

### 6. CORS Configuration

```javascript
// Control which domains can access your API
app.use(cors()); // Allow all (dev), restrict in production
```

---

## 📈 Scalability Notes

### Current Architecture (Good for MVP/Internship)

- ✅ Single Node.js server
- ✅ MongoDB cloud (Atlas) handles scaling
- ✅ RESTful API design
- ✅ Modular folder structure

### Future Improvements (Production)

#### 1. Caching (Redis)

```javascript
// Cache frequently accessed data
const redis = require("redis");
const client = redis.createClient();

// Get tasks from cache (1 second)
app.get("/tasks", async (req, res) => {
  const cached = await client.get("user-tasks");
  if (cached) return res.json(JSON.parse(cached));
  // Fetch from DB and cache...
});
```

#### 2. Database Optimization

```javascript
// Add indexes for faster queries
taskSchema.index({ userId: 1, status: 1 });

// Pagination for large datasets
const page = req.query.page || 1;
const limit = req.query.limit || 10;
const tasks = await Task.find({ userId })
  .skip((page - 1) * limit)
  .limit(limit);
```

#### 3. Load Balancing (Nginx/PM2)

```bash
# Run multiple Node.js instances
pm2 start server.js -i max  # Use all CPU cores
# Nginx distributes traffic among instances
```

#### 4. Microservices Architecture

```
├── Auth Service (separate)
├── Task Service (separate)
├── User Service (separate)
└── API Gateway (routes requests)
```

#### 5. Docker Containerization

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

#### 6. Logging & Monitoring

```javascript
// Winston for logging
const logger = require("winston");
logger.info("User login", { userId: 123, timestamp: new Date() });

// Sentry for error tracking
Sentry.captureException(error);
```

---

## ❌ Common Mistakes to Avoid

### 1. ❌ Storing Passwords in Plain Text

```javascript
// WRONG
user.password = "password123";
await user.save();

// RIGHT
user.password = await bcrypt.hash("password123", 10);
await user.save();
```

### 2. ❌ Exposing Passwords in API Responses

```javascript
// WRONG
res.json({ user: user }); // includes password!

// RIGHT
res.json({ user: { name: user.name, email: user.email } });
// or use .select('-password')
```

### 3. ❌ No Input Validation

```javascript
// WRONG
const task = new Task(req.body);

// RIGHT
if (!req.body.title) return res.status(400).json({ error: "Title required" });
const task = new Task(req.body);
```

### 4. ❌ Hardcoding Secrets

```javascript
// WRONG
const JWT_SECRET = "my-secret-key";

// RIGHT
const JWT_SECRET = process.env.JWT_SECRET;
// Store in .env file
```

### 5. ❌ Not Checking User Authorization

```javascript
// WRONG
const task = await Task.findById(id);
res.json(task); // Anyone can access any task!

// RIGHT
const task = await Task.findById(id);
if (task.userId !== req.userId && req.userRole !== "admin") {
  return res.status(403).json({ error: "Unauthorized" });
}
res.json(task);
```

### 6. ❌ Not Handling Errors Properly

```javascript
// WRONG
const task = await Task.findById(id); // Might crash!
res.json(task);

// RIGHT
try {
  const task = await Task.findById(id);
  if (!task) return res.status(404).json({ error: "Not found" });
  res.json(task);
} catch (error) {
  res.status(500).json({ error: error.message });
}
```

### 7. ❌ Not Checking Token Expiration

```javascript
// WRONG
const decoded = jwt.decode(token); // No verification!

// RIGHT
const decoded = jwt.verify(token, JWT_SECRET); // Verifies signature + expiration
```

### 8. ❌ Database Queries Without Indexes

```javascript
// WRONG
const userTasks = await Task.find({ userId: id }); // Slow for large datasets

// RIGHT
// Add index: taskSchema.index({ userId: 1 });
// Then query will be fast
```

---

## 📝 NPM Scripts

```bash
# Start development server (with auto-restart)
npm run dev

# Start production server
npm start

# Install dependencies
npm install
```

---

## 📚 Additional Resources

- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Guide](https://mongoosejs.com/)
- [JWT Introduction](https://jwt.io/)
- [Bcrypt Documentation](https://github.com/dcodeIO/bcrypt.js)
- [REST API Best Practices](https://restfulapi.net/)

---

## ✅ Checklist for Deployment

- [ ] Update `JWT_SECRET` with a strong key
- [ ] Change `MONGO_URI` to production database
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Set up logging & monitoring
- [ ] Configure CORS for specific domains
- [ ] Set up database backups
- [ ] Test all endpoints
- [ ] Add rate limiting
- [ ] Document API endpoints

---

## 📝 License

This project is created as part of a Backend Developer Internship assignment.

---

## 🤝 Support

For questions or issues, refer to the API_DESIGN.md file for endpoint documentation.

**Happy coding!** 🚀
#   t a s k - m a n a g e r - b a c k e n d  
 