# ⚡ Quick Start Guide

Get your MERN Auth application running in 5 minutes!

## Prerequisites Checklist
- [ ] Node.js v14+ installed
- [ ] Docker installed (optional but recommended)
- [ ] Git installed

## 🚀 Quick Start (Recommended - Using Docker)

### Step 1: Clone & Install (2 minutes)
```bash
# Clone the repository
git clone <repository-url>
cd MERN-Auth

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install

# Return to root
cd ..
```

### Step 2: Start MongoDB (1 minute)
```bash
# Start MongoDB container (requires Docker)
docker-compose up -d

# Verify MongoDB is running
docker-compose ps
```

### Step 3: Create Environment Files

**Backend** - Create `backend/.env`:
```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://admin:securepassword123@localhost:27017/mern_auth_db?authSource=admin
JWT_SECRET=mysupersecretkey
CORS_ORIGIN=http://localhost:5173
```

**Frontend** - Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:3000/api
```

### Step 4: Start Services (1 minute)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Expected output: 🚀 Server running on port 3000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Expected output: Local: http://localhost:5173
```

### Step 5: Open in Browser (1 minute)
```
http://localhost:5173
```

✅ **You're done!** Start using the application.

---

## 🔐 Test the Application

### 1. Register a New User
- Go to the Register page
- Fill in: Name, Email, Password
- Click "Register"

### 2. Login
- Go to the Login page
- Enter: Email, Password
- Click "Login"

### 3. View Dashboards
- **Regular User**: See User Dashboard
- **Admin User**: See Admin Dashboard with user management

---

## 🛑 Troubleshooting

### MongoDB not running?
```bash
# Check containers
docker-compose ps

# Start MongoDB
docker-compose up -d

# View logs
docker-compose logs mongodb
```

### Port already in use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Dependencies not installed?
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Frontend can't connect to backend?
- Check if backend is running on port 3000
- Check `VITE_API_URL` in `frontend/.env`
- Check browser console for CORS errors

---

## 📁 Project Structure
```
MERN-Auth/
├── backend/          # Node.js + Express
│   ├── controllers/  # Business logic
│   ├── models/       # Database schemas
│   ├── routes/       # API endpoints
│   └── server.js     # Main server file
│
├── frontend/         # React + Vite
│   ├── public/       # Static files
│   ├── src/
│   │   ├── pages/    # React pages
│   │   ├── contexts/ # State management
│   │   └── services/ # API calls
│   └── index.html    # Entry point
│
└── docker-compose.yml # MongoDB setup
```

---

## 🔑 Key Features

✅ User Registration & Login  
✅ JWT Authentication  
✅ Role-Based Access (User/Admin)  
✅ Admin User Management  
✅ Protected Routes  
✅ Password Hashing  
✅ MongoDB Database  
✅ Docker Support  

---

## 📚 Learn More

- [Full README](README.md) - Complete documentation
- [Architecture](ARCHITECTURE.md) - Technical details
- [API Docs](README.md#-api-endpoints) - API endpoints

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot connect to MongoDB" | Ensure `docker-compose up -d` was run |
| "Port 3000 already in use" | Kill process: `lsof -ti:3000 \| xargs kill -9` |
| "Frontend blank page" | Check browser console, restart frontend |
| "401 Unauthorized" | Login again, token may have expired |
| "Cannot find module" | Run `npm install` in that directory |

---

## 💡 Next Steps

1. ✅ Register a test account
2. ✅ Explore user dashboard
3. ✅ Create another account with role: 'admin'
4. ✅ Test admin features
5. ✅ Review [ARCHITECTURE.md](ARCHITECTURE.md) for technical details

---

**Need help?** Check the [full README](README.md) or open an issue on GitHub.

**Happy coding! 🎉**
