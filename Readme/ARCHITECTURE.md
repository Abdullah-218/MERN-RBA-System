# 🏗️ Architecture & Technical Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Web Browser                              │
│                   [React Frontend]                           │
│                  (http://localhost:5173)                     │
└────────────┬────────────────────────────────────────────────┘
             │
             │  HTTP/REST API
             │  (Axios + JWT Token)
             │
┌────────────▼────────────────────────────────────────────────┐
│                  Express.js Backend                          │
│                (http://localhost:3000)                       │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes Layer (/routes)                              │  │
│  │  - /api/auth/register                                │  │
│  │  - /api/auth/login                                   │  │
│  │  - /api/auth/me                                      │  │
│  │  - /api/auth/users                                   │  │
│  │  - /api/auth/users/:id                               │  │
│  └───────────┬──────────────────────────────────────────┘  │
│              │                                               │
│  ┌───────────▼──────────────────────────────────────────┐  │
│  │  Middleware Layer (/middlewares)                      │  │
│  │  - protect (JWT verification)                        │  │
│  │  - adminOnly (Admin role check)                      │  │
│  └───────────┬──────────────────────────────────────────┘  │
│              │                                               │
│  ┌───────────▼──────────────────────────────────────────┐  │
│  │  Controllers Layer (/controllers)                     │  │
│  │  - register()                                         │  │
│  │  - login()                                            │  │
│  │  - getMe()                                            │  │
│  │  - getAllUsers()                                      │  │
│  │  - deleteUser()                                       │  │
│  └───────────┬──────────────────────────────────────────┘  │
│              │                                               │
│  ┌───────────▼──────────────────────────────────────────┐  │
│  │  Models Layer (/models)                              │  │
│  │  - User Schema & Methods                             │  │
│  │    • Pre-save hook (password hashing)                │  │
│  │    • comparePassword method                          │  │
│  └───────────┬──────────────────────────────────────────┘  │
└────────────┬─────────────────────────────────────────────────┘
             │
             │  Mongoose ODM
             │
┌────────────▼─────────────────────────────────────────────────┐
│                      MongoDB                                  │
│                    (Port 27017)                               │
│  [Docker Container: mern-auth-mongodb]                       │
│                                                              │
│  Database: mern_auth_db                                     │
│  Collections:                                               │
│  - users (user documents)                                  │
└──────────────────────────────────────────────────────────────┘
```

## Frontend State Management

### React Context Architecture

```
App.jsx
│
├─ Router (BrowserRouter)
│
└─ AuthProvider (Context)
   │
   ├─ State:
   │  ├─ user (current logged-in user)
   │  ├─ loading (API call status)
   │  └─ error (error messages)
   │
   ├─ Functions:
   │  ├─ register(userData)
   │  ├─ login(credentials)
   │  ├─ logout()
   │  └─ loadUser()
   │
   └─ AppRoutes
      │
      ├─ Public Routes
      │  ├─ /register → Register page
      │  ├─ /login → Login page
      │  └─ / → Redirect to /login
      │
      └─ Protected Routes
         ├─ /user-dashboard → User Dashboard (ProtectedRoute)
         └─ /admin-dashboard → Admin Dashboard (ProtectedRoute + adminOnly)
```

## Authentication Flow

### User Registration
```
1. User enters: name, email, password
   ↓
2. Frontend: POST /api/auth/register
   ↓
3. Backend Controller:
   - Validate input
   - Check if email exists
   - Hash password with bcrypt
   - Create user in MongoDB
   - Generate JWT token
   - Return user data + token
   ↓
4. Frontend:
   - Store token in localStorage
   - Set user state
   - Redirect to dashboard
```

### User Login
```
1. User enters: email, password
   ↓
2. Frontend: POST /api/auth/login
   ↓
3. Backend Controller:
   - Find user by email
   - Compare password using bcrypt
   - Generate JWT token
   - Return user data + token
   ↓
4. Frontend:
   - Store token in localStorage
   - Verify user role
   - Redirect to appropriate dashboard
```

### Protected API Requests
```
1. Frontend sends request with Authorization header:
   "Authorization: Bearer <JWT_TOKEN>"
   ↓
2. Backend middleware (protect):
   - Extract token from header
   - Verify token signature
   - Decode token to get user ID
   - Query database for user
   - Attach user to request object
   ↓
3. Controller processes request with authenticated user
   ↓
4. Return response to frontend
```

### Admin-Only Operations
```
1. Frontend sends request with Authorization header
   ↓
2. Backend middleware (protect):
   - Verify JWT token
   - Attach user to request
   ↓
3. Backend middleware (adminOnly):
   - Check if user.role === 'admin'
   - If yes → allow
   - If no → return 403 Forbidden
   ↓
4. Controller executes admin operation
```

## Data Models

### User Schema

```javascript
{
  _id: ObjectId,
  name: String (required, trimmed),
  email: String (required, unique, lowercase, email format),
  password: String (required, min 6 chars, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### User Methods

- `comparePassword(enteredPassword)` → Boolean
  - Compares entered password with hashed password
  - Used during login

### User Hooks

- `pre('save')` → Hash password before saving
  - Only hashes if password is new or modified
  - Uses bcryptjs with salt rounds: 10

## API Request/Response Cycle

### Request Format
```javascript
{
  method: 'POST | GET | DELETE',
  url: '/api/auth/endpoint',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <JWT_TOKEN>' // For protected routes
  },
  body: {
    // Request payload
  }
}
```

### Response Format
```javascript
{
  success: Boolean,
  message: String,
  data: Object | Array,    // Response data
  count: Number            // For list endpoints
}
```

### Error Response
```javascript
{
  success: false,
  message: "Error description"
}
```

## Security Features

### 1. Password Security
- Passwords hashed using bcryptjs before storage
- Salt rounds: 10 (configurable)
- Comparison using constant-time comparison

### 2. JWT Token Security
- Tokens signed with secret key
- Expiration: 7 days
- Algorithm: HS256 (HMAC-SHA256)
- Token structure:
  ```
  Header.Payload.Signature
  
  Payload contains:
  - id: User MongoDB ID
  - role: User role ('user' or 'admin')
  - iat: Issued at timestamp
  - exp: Expiration timestamp
  ```

### 3. Route Protection
- Frontend: `<ProtectedRoute>` component checks authentication
- Backend: `protect` middleware verifies JWT token
- Backend: `adminOnly` middleware checks user role

### 4. Input Validation
- Email format validation (regex)
- Required field checks
- Password minimum length (6 characters)
- Email uniqueness constraint in MongoDB

### 5. CORS Protection
- CORS enabled only for frontend URL
- Configurable via environment variable

## Performance Considerations

### Optimizations
- **Async/Await**: Non-blocking operations
- **Select Projections**: Database queries exclude sensitive fields (e.g., passwords)
- **Token-Based Auth**: Stateless authentication (no sessions)
- **Frontend Lazy Loading**: Code splitting with Vite
- **Production Build**: Minified and optimized bundle

### Scalability
- Stateless backend (easily horizontal scalable)
- MongoDB indexes on email field
- Connection pooling with Mongoose
- CORS and compression middleware ready

## Deployment Architecture

### Development
```
Local Machine
├─ MongoDB (Docker)
├─ Backend (npm run dev)
└─ Frontend (npm run dev)
```

### Production
```
Cloud Platform (Heroku/AWS/DigitalOcean)
├─ MongoDB Cluster (MongoDB Atlas)
├─ Backend Server (Node.js)
└─ Frontend (Static hosting / CDN)
```

## Database Indexing

### Indexes Created
```javascript
// Unique index on email
email: { unique: true }

// These are created automatically for:
_id (primary key)
createdAt (for sorting)
updatedAt (for sorting)
```

## Logging & Monitoring

### Current Implementation
- Console logs for server startup
- Error logging with stack traces
- MongoDB connection status logging

### Recommended for Production
- Request logging (Morgan middleware)
- Error tracking (Sentry)
- Application monitoring (New Relic)
- Performance metrics (Newrelic APM)

## Environment-Specific Configurations

### Development
- NODE_ENV=development
- Console logging enabled
- CORS origin: localhost:5173
- Hot reload enabled

### Production
- NODE_ENV=production
- Only error logging
- CORS origin: production domain
- Minified bundle
- SSL/TLS enabled

## Testing Strategy (Recommended)

### Unit Tests
- User model methods (password comparison)
- Auth controller functions
- Middleware functions

### Integration Tests
- API endpoints with different scenarios
- Authentication flow
- Admin access control

### E2E Tests
- User registration → login → dashboard
- Admin operations (view users, delete users)
- Protected route access

## Known Limitations

1. ❌ No email verification
2. ❌ No password reset functionality
3. ❌ No refresh token mechanism
4. ❌ No user profile picture/avatar
5. ❌ No activity/audit logging
6. ❌ No rate limiting on API endpoints
7. ❌ No two-factor authentication (2FA)

## Future Enhancements

- [ ] Email verification on registration
- [ ] Password reset via email
- [ ] Refresh token rotation
- [ ] User profile picture upload
- [ ] Activity logging & audit trails
- [ ] Rate limiting
- [ ] OAuth2 integration (Google, GitHub)
- [ ] Two-factor authentication
- [ ] User search & filtering in admin panel
- [ ] Bulk user operations

---

**For more information, see [README.md](README.md)**
