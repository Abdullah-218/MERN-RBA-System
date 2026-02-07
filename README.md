# MERN Authentication System

A full-stack MERN (MongoDB, Express, React, Node.js) application with role-based authentication, user management dashboard, and admin controls.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Project](#running-the-project)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [User Roles & Permissions](#user-roles--permissions)
- [Troubleshooting](#troubleshooting)

## 🎯 Project Overview

This is a complete authentication and authorization system built with the MERN stack. It features:

- **User Authentication**: Secure registration and login with JWT tokens
- **Role-Based Access Control**: Two roles - `user` and `admin`
- **User Dashboards**: Role-specific dashboards with different features
- **Admin Panel**: Manage all users, view system analytics
- **Database**: MongoDB for data persistence
- **Containerization**: Docker support for easy deployment

## ✨ Features

### Authentication
- ✅ User registration with email validation
- ✅ Secure login with JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Persistent login sessions using localStorage

### User Dashboard
- 👤 View personal profile information
- 📊 Access user-specific features
- ⚙️ Account management
- 🚪 Secure logout

### Admin Dashboard  
- 👥 **Total Users**: View all regular users with detailed profiles
  - 👁️ View user details
  - 🗑️ Delete users (with confirmation)
- 👨‍💼 **Total Admins**: View all admin accounts (view-only, no deletion)
- 📱 **Active Sessions**: Monitor currently logged-in sessions
- 🔍 Click on stats cards to open modals with user information

### Security
- 🔐 JWT token authentication
- 🔒 Password encryption with bcrypt
- 🚫 Protected routes (frontend & backend)
- ✋ Admin-only endpoints with middleware protection
- 🛡️ CORS enabled for cross-origin requests

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool
- **React Router v7** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS-in-JS** - Inline styling for components

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web server framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment configuration

### DevTools
- **Nodemon** - Auto-restart server on file changes
- **ESLint** - Code quality
- **Docker** - Containerization

## 📁 Project Structure

```
MERN-Auth/
├── backend/                       # Express server
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   └── authController.js     # Auth logic (register, login, getMe, getAllUsers, deleteUser)
│   ├── middlewares/
│   │   └── authMiddleware.js     # JWT verification & admin check
│   ├── models/
│   │   └── User.js               # User schema & methods
│   ├── routes/
│   │   └── authRoutes.js         # Auth endpoints
│   ├── .env                       # Backend environment variables
│   ├── server.js                  # Express app setup
│   └── package.json               # Backend dependencies
│
├── frontend/                      # React application
│   ├── public/                    # Static assets
│   ├── src/
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx   # Auth state management
│   │   ├── pages/
│   │   │   ├── Login.jsx         # Login page
│   │   │   ├── Register.jsx      # Registration page
│   │   │   ├── UserDashboard.jsx # User dashboard
│   │   │   └── AdminDashboard.jsx # Admin dashboard with user management
│   │   ├── services/
│   │   │   └── api.js            # Axios instance & API calls
│   │   ├── App.jsx               # Main app with routing
│   │   ├── main.jsx              # React entry point
│   │   ├── index.css             # Global styles
│   │   └── App.css               # App styles
│   ├── .env                       # Frontend environment variables
│   ├── vite.config.js            # Vite configuration
│   ├── eslint.config.js          # ESLint rules
│   ├── index.html                # HTML template
│   └── package.json               # Frontend dependencies
│
├── docker-compose.yml            # Docker services configuration
└── README.md                      # This file
```

## 📦 Prerequisites

Before running this project, ensure you have installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MongoDB** (for local development) OR **Docker** (recommended)
- **Git** - For version control

### Check Installation
```bash
node --version
npm --version
docker --version
```

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd MERN-Auth
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env  # or create it manually

# Add environment variables (see Environment Variables section)
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file if needed
```

## ▶️ Running the Project

### Option 1: Using Docker (Recommended)

Docker handles MongoDB and the backend automatically.

#### Prerequisites
- Install Docker and Docker Compose from [docker.com](https://www.docker.com/)

#### Steps

1. **Start MongoDB and other services:**

```bash
cd /path/to/MERN-Auth

# Start MongoDB in Docker
docker-compose up -d
```

This command will:
- ✅ Start MongoDB container (`mern-auth-mongodb`)
- ✅ Create MongoDB volumes for data persistence
- ✅ Set up networking between services

2. **Start Backend Server** (in a new terminal):

```bash
cd backend

# Install dependencies (first time only)
npm install

# Run development server
npm run dev

# Backend will be running on http://localhost:3000
```

3. **Start Frontend** (in another new terminal):

```bash
cd frontend

# Install dependencies (first time only)
npm install

# Run development server
npm run dev

# Frontend will be running on http://localhost:5173
```

4. **Access the Application:**

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:3000](http://localhost:3000)
- MongoDB: `localhost:27017`

---

### Option 2: Local MongoDB Setup

If you don't want to use Docker:

1. **Install MongoDB locally** from [mongodb.com](https://www.mongodb.com/try/download/community)

2. **Start MongoDB:**

```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Windows (from MongoDB installation directory)
mongod

# On Linux
sudo systemctl start mongod
```

3. **Run Backend:**

```bash
cd backend
npm run dev
```

4. **Run Frontend:**

```bash
cd frontend
npm run dev
```

---

### Option 3: Production Build

Build the frontend for production:

```bash
cd frontend

# Build optimized production bundle
npm run build

# Preview the production build locally
npm run preview
```

The build output will be in `frontend/dist/`

## 🔐 Environment Variables

### Backend (.env)

Create `backend/.env` file with:

```env
# Server configuration
PORT=3000
NODE_ENV=development

# MongoDB configuration
MONGO_URI=mongodb://admin:securepassword123@localhost:27017/mern_auth_db?authSource=admin

# JWT configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)

Create `frontend/.env` file with:

```env
VITE_API_URL=http://localhost:3000/api
```

### Docker MongoDB Credentials

```
Username: admin
Password: securepassword123
Database: mern_auth_db
```

## 📡 API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| `POST` | `/register` | Register new user | ❌ No |
| `POST` | `/login` | Login user | ❌ No |
| `GET` | `/me` | Get current user profile | ✅ Yes |
| `GET` | `/users` | Get all users | ✅ Yes (Admin) |
| `DELETE` | `/users/:id` | Delete user by ID | ✅ Yes (Admin) |

### Request/Response Examples

#### Register
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Get Current User
```bash
GET /api/auth/me
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2024-02-06T10:00:00.000Z",
    "updatedAt": "2024-02-06T10:00:00.000Z"
  }
}
```

#### Get All Users (Admin Only)
```bash
GET /api/auth/users
Authorization: Bearer <admin-token>

Response:
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-02-06T10:00:00.000Z"
    },
    ...
  ]
}
```

#### Delete User (Admin Only)
```bash
DELETE /api/auth/users/507f1f77bcf86cd799439011
Authorization: Bearer <admin-token>

Response:
{
  "success": true,
  "message": "User deleted successfully"
}
```

## 👥 User Roles & Permissions

### User Role
- ✅ Register & Login
- ✅ View personal dashboard
- ✅ View own profile
- ❌ Cannot delete users
- ❌ Cannot access admin dashboard

### Admin Role
- ✅ All user permissions
- ✅ Access admin dashboard
- ✅ View all users
- ✅ View user details
- ✅ Delete regular users
- ✅ View all admin accounts (read-only)
- ✅ Monitor active sessions
- ❌ Cannot delete other admins

## 🔧 Troubleshooting

### MongoDB Connection Error
```
❌ MongoDB Connection Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
- Ensure MongoDB is running: `brew services list` (macOS)
- Or use Docker: `docker-compose up -d`
- Check `MONGO_URI` in `.env` file

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solution:**
- Check `CORS_ORIGIN` in backend `.env`
- Ensure frontend URL matches (default: `http://localhost:5173`)
- Restart backend server

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### JWT Token Expired
```
Not authorized, token failed
```

**Solution:**
- Logout and login again
- Token expires in 7 days by default
- Check `JWT_SECRET` configuration

### Frontend Not Loading
```
Cannot GET /
```

**Solution:**
- Ensure frontend dev server is running: `npm run dev`
- Check address: `http://localhost:5173`
- Clear browser cache and refresh

### Docker Container Issues
```bash
# View running containers
docker-compose ps

# View container logs
docker-compose logs mongodb

# Stop containers
docker-compose down

# Remove volumes (⚠️ deletes data)
docker-compose down -v

# Rebuild containers
docker-compose up -d --build
```

## 📝 Test Credentials

### Register New User
1. Go to [http://localhost:5173/register](http://localhost:5173/register)
2. Fill in name, email, and password
3. Click "Register"

### Create Admin User
Contact system administrator or modify the registration:
```javascript
// In authController.js, temporarily change:
role: role || 'admin'  // Change 'user' to 'admin'
```

### Default Test User
After registration:
- **Email**: test@example.com
- **Password**: password123
- **Role**: user

## 📚 API Testing

### Using cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'

# Get current user
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Import the API endpoints
3. Set Base URL: `http://localhost:3000/api`
4. Create requests for each endpoint
5. For protected routes, add in Authorization tab:
   - Type: `Bearer Token`
   - Token: `<your_jwt_token>`

## 🚀 Deployment

### Deploy to Heroku

1. Create `Procfile` in root:
```
web: cd backend && npm start
```

2. heroku create your-app-name
3. heroku config:set JWT_SECRET=your_secret
4. git push heroku main

### Deploy to Vercel (Frontend)

```bash
cd frontend
npm install -g vercel
vercel
```

**Happy Coding! 🎉**

Made with ❤️ using MERN Stack
