📝 Todo Backend (Node.js)

A simple REST API for managing todos with user authentication.
Built using Node.js and Express.js.
This project is backend-only (no frontend).

🚀 Features
User registration and login
JWT-based authentication
Protected routes using middleware
Create, read, update, and delete todos
📡 API Routes
🔐 Authentication
POST /api/auth/register
Register a new user
POST /api/auth/login
Login user and receive token
🛡️ Protected Routes (Require Token)

These routes use authMiddleware to verify the user via token before access.

GET /dashboard
Access user dashboard
GET /todo
Get all todos
POST /addTodo
Create a new todo
PUT /todos/:todoId
Update a todo
DELETE /todos/:todoId
Delete a todo
🛠️ Tech Stack
Node.js
Express.js
MongoDB (if used)
JWT Authentication

⚠️ Note
This project does not include a frontend
Protected routes require a valid authentication token
.env and node_modules are ignored using .gitignore
👨‍💻 Author

Kishor Gharti
