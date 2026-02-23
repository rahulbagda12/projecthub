# 🚀 Quick Setup Guide

## Prerequisites
Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas account)
- npm or yarn
- Git (optional)

## Step 1: Install Backend Dependencies

Open a terminal and navigate to the backend directory:

```bash
cd backend
npm install
```

This will install all required dependencies including:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- multer
- express-validator

## Step 2: Configure Backend Environment

The `.env` file is already created with default settings. If you're using MongoDB Atlas or want to change settings, edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_secure_jwt_secret_here
NODE_ENV=development
```

### MongoDB Setup Options:

**Option A: Local MongoDB**
- Install MongoDB on your system
- Start MongoDB service
- Use: `mongodb://localhost:27017/project-submission`

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Replace in `.env`: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/project-submission`

## Step 3: Start Backend Server

```bash
cd backend
npm start
```

For development with auto-restart:
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

## Step 4: Install Frontend Dependencies

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- react-toastify
- react-icons

## Step 5: Start Frontend Development Server

```bash
cd frontend
npm start
```

The application will open at `http://localhost:3000`

## 🎯 Testing the Application

### Create Admin Account

Since there's no admin registration in the UI, you can create an admin account directly in MongoDB:

**Option 1: Using MongoDB Compass or Shell**

```javascript
use project-submission

db.users.insertOne({
  name: "Admin User",
  email: "admin@college.edu",
  password: "$2b$10$YourHashedPasswordHere", // You'll need to hash this
  role: "admin",
  program: "admin",
  division: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Option 2: Register as Student, then Manually Change Role**

1. Register a normal student account through the UI
2. Open MongoDB and find that user
3. Change `role: "student"` to `role: "admin"`
4. Change `program` and `division` to "admin"

**Option 3: Use bcrypt to hash password**

Create a small script `createAdmin.js` in the backend folder:

```javascript
const bcrypt = require('bcryptjs');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);
  console.log('Hashed password:', hashed);
};

hashPassword('admin123'); // Change to your desired password
```

Run it:
```bash
node createAdmin.js
```

Copy the hashed password and use it in MongoDB.

### Quick Demo Account Creation (Recommended)

Use this command to auto-create demo admin and student accounts:

```bash
cd backend
npm run seed:demo
```

Demo credentials created by the script:

- Admin: `admin.demo@college.edu` / `Admin@123`
- Student: `BCADEMO001` / `Student@123`
- Student: `BSCITDEMO001` / `Student@123`

### Test Workflow

1. **Register as Student**
   - Go to `http://localhost:3000/register`
   - Fill in details (choose BCA or BSc IT and division)
   - Register

2. **Login as Student**
   - Login with student credentials
   - View student dashboard

3. **Submit a Project**
   - Click "Submit New Project"
   - Fill in project details
   - Upload ZIP file (project code)
   - Upload PDF file (project report)
   - Submit

4. **Login as Admin**
   - Logout from student account
   - Login with admin credentials
   - View admin dashboard

5. **Review Projects**
   - See all submissions
   - Filter by program/division/status
   - Click edit icon to review
   - Approve/Reject with remarks
   - Download files

## 📁 Project Structure Overview

```
project-submission-system/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth & upload middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── uploads/         # Uploaded files (auto-created)
│   ├── .env             # Environment variables
│   ├── server.js        # Entry point
│   └── package.json
│
└── frontend/
    ├── public/          # Static files
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   ├── App.js       # Main app component
    │   ├── index.js     # Entry point
    │   └── index.css    # Global styles
    └── package.json
```

## 🔧 Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
- Check if MongoDB is running
- Verify connection string in `.env`
- Check network access in MongoDB Atlas

**Port Already in Use**
- Change PORT in `.env` to different port (e.g., 5001)
- Kill process using port 5000: `netstat -ano | findstr :5000` (Windows)

### Frontend Issues

**Cannot connect to API**
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in `frontend/.env`
- Check browser console for CORS errors

**Module not found errors**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 🎨 Features Overview

### Student Panel
- ✅ Register with program and division
- ✅ JWT authentication
- ✅ Submit projects with files
- ✅ View submission status
- ✅ See admin remarks
- ✅ Beautiful dashboard with statistics

### Admin Panel
- ✅ View all submissions
- ✅ Filter by program, division, status
- ✅ Approve/reject with remarks
- ✅ Download ZIP and PDF files
- ✅ Delete submissions
- ✅ Statistics overview

## 🌐 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Create account on your chosen platform
2. Connect GitHub repository
3. Add environment variables
4. Deploy!

### Frontend Deployment (Vercel/Netlify)

1. Run `npm run build` in frontend folder
2. Deploy the `build` folder
3. Update `REACT_APP_API_URL` to your backend URL

## 📞 Support

If you encounter any issues:
1. Check this setup guide
2. Review the README.md
3. Check server/browser console for errors
4. Verify all environment variables are set correctly

---

**Happy Coding! 🚀**
