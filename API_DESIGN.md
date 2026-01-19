# Task Manager Backend API - REST API Design

## API Versioning

All endpoints are prefixed with `/api/v1/` to support future versions:

- Version 1: `/api/v1/`
- Future versions: `/api/v2/`, `/api/v3/`, etc.

This allows backward compatibility when API changes are made.

---

## Standardized Response Format

All API responses follow a consistent structure:

### Success Response (2xx)

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    /* actual response data */
  },
  "timestamp": "2026-01-19T12:00:00.000Z"
}
```

### Error Response (4xx, 5xx)

```json
{
  "success": false,
  "message": "Descriptive error message",
  "error": {
    /* error details in development mode */
  },
  "timestamp": "2026-01-19T12:00:00.000Z"
}
```

### Paginated Response

```json
{
  "success": true,
  "data": [
    /* array of items */
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  },
  "timestamp": "2026-01-19T12:00:00.000Z"
}
```

---

## HTTP Status Codes

| Code | Meaning                            | Example                        |
| ---- | ---------------------------------- | ------------------------------ |
| 200  | OK - Success                       | User fetched successfully      |
| 201  | Created - Resource created         | New user registered            |
| 400  | Bad Request - Invalid input        | Missing required field         |
| 401  | Unauthorized - No/invalid token    | Token expired                  |
| 403  | Forbidden - Access denied          | User can't access other's task |
| 404  | Not Found - Resource doesn't exist | Task ID not found              |
| 409  | Conflict - Duplicate resource      | Email already registered       |
| 500  | Internal Server Error              | Database connection failed     |

---

## API Endpoints Summary

### Authentication (`/api/v1/auth`)

- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user (requires auth)

### Tasks (`/api/v1/tasks`)

- `POST /` - Create task (requires auth)
- `GET /` - Get all user tasks (requires auth)
- `GET /stats/summary` - Get task statistics (requires auth)
- `GET /:id` - Get task by ID (requires auth)
- `PUT /:id` - Update task (requires auth)
- `DELETE /:id` - Delete task (requires auth)

### Health Check

- `GET /health` - Check server status

---

## Authentication Header

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Format: `Bearer <token>`

---

## Common Error Scenarios

### 1. Missing Token

```json
{
  "success": false,
  "message": "No token provided. Use Authorization: Bearer <token>"
}
```

Status: 401

### 2. Invalid Token

```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

Status: 401

### 3. Unauthorized Access

```json
{
  "success": false,
  "message": "Not authorized to access this task"
}
```

Status: 403

### 4. Resource Not Found

```json
{
  "success": false,
  "message": "Task not found"
}
```

Status: 404

---

## Best Practices Implemented

✅ **RESTful URLs** - Resources in URLs, actions in HTTP methods
✅ **Consistent Response Format** - All responses follow same structure
✅ **Proper Status Codes** - Correct HTTP status for each scenario
✅ **API Versioning** - `/api/v1/` allows future upgrades
✅ **Error Handling** - Detailed error messages
✅ **Authentication** - JWT tokens on protected routes
✅ **Authorization** - Users can only access their data
✅ **Timestamps** - All responses include ISO timestamp
✅ **Validation** - Input validation at model & controller level
