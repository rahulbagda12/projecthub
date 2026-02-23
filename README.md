# 🎓 College Project Submission System

A full-stack MERN application for managing college project submissions with separate Student and Admin panels.

## ✨ Features

### Student Panel
- 🔐 Secure registration and login with JWT authentication
- 📚 Course selection (BCA: C1-C10, BSc IT: F1-F2)
- 📤 Project submission (Title, Program, Division, Description, ZIP, PDF)
- 📊 View submission status (Pending/Approved/Rejected)
- 💬 View admin remarks

### Admin Panel
- 🔒 Secure admin authentication
- 📋 View all student submissions
- 🔍 Filter by program, division, and status
- ✅ Approve/reject projects with remarks
- ✏️ Edit and delete submissions
- 📥 Download uploaded files (ZIP/PDF)

## 🛠️ Tech Stack

- **Frontend:** React.js with modern UI/UX
- **Backend:** Node.js + Express.js
- **Database:** MongoDB
- **Authentication:** JWT
- **File Upload:** Multer
- **Styling:** CSS3 with animations

## 📂 Project Structure

```
project-submission-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── models/
│   │   ├── User.js
│   │   └── Project.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── projects.js
│   │   └── admin.js
│   ├── uploads/
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

5. Start the server:
```bash
npm start
# or for development with auto-restart
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Database Setup

The application will automatically create the required collections. For admin access, you can manually create an admin user in MongoDB:

```javascript
{
  "name": "Admin",
  "email": "admin@college.edu",
  "password": "$2b$10$...", // Use bcrypt to hash password
  "role": "admin",
  "program": "admin",
  "division": "admin"
}
```

Or use the registration endpoint with role="admin" (ensure to add proper validation in production).

### Admin Seeding (Dev)

Set these environment variables in backend `.env` and restart the server:

```
ADMIN_NAME=Admin Name
ADMIN_EMAIL=admin@college.edu
ADMIN_PASSWORD=StrongPassword123
```

On startup, the server will create (or upgrade) this user to `admin` with `program=admin` and `division=admin`.

## 📱 Usage

### Admin Login (Dev)

Use these admin accounts for local testing:

- rahul.bagda@atmiyauni.ac.in / Rahul@12
- mehul.makwana@atmiyauni.ac.in / Mehul@2512

1. **Student Registration:**
   - Navigate to registration page
   - Fill in details (name, email, password, program, division)
   - Login with credentials

2. **Submit Project:**
   - Login as student
   - Navigate to "Submit Project"
   - Fill in project details
   - Upload ZIP file (code) and PDF file (report)
   - Submit

3. **Admin Review:**
   - Login as admin
   - View all submissions
   - Filter by program/division/status
   - Approve/reject with remarks
   - Download project files

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes
- Input validation
- File type validation
- CORS configuration

## 🎨 UI Features

- Responsive design
- Modern glassmorphism effects
- Smooth animations
- Loading states
- Error handling
- Toast notifications

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login` - Login (student/admin)
- `GET /api/auth/me` - Get current user

### Projects (Student)
- `POST /api/projects/submit` - Submit project
- `GET /api/projects/my-submissions` - Get user's submissions
- `GET /api/projects/:id` - Get specific project

### Admin
- `GET /api/admin/projects` - Get all projects (with filters)
- `PUT /api/admin/projects/:id/status` - Approve/Reject project
- `PUT /api/admin/projects/:id` - Edit project
- `DELETE /api/admin/projects/:id` - Delete project
- `GET /api/admin/download/:id/:type` - Download file (zip/pdf)

## 🤝 Contributing

Contributions are welcome! Please follow the standard fork-and-pull request workflow.

## 📄 License

MIT License

## 👥 Support

For issues or questions, please create an issue in the repository.

---

Built with ❤️ using MERN Stack
