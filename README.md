# 🔐 Complete Authentication Backend System

A production-style authentication backend built using Node.js, Express.js, MongoDB, JWT, bcrypt, and secure authentication practices.

---

# 🚀 Features

## Authentication
- User Registration
- User Login
- User Logout

## Password Security
- bcrypt Password Hashing
- Forgot Password System
- Reset Password System
- Secure Reset Tokens
- Token Expiry Handling

## JWT Authentication
- Access Tokens
- Refresh Tokens
- Token Verification
- Protected Routes

## Authorization
- Role-Based Access Control
- Admin Authorization Middleware

## Security Features
- httpOnly Cookies
- SameSite Cookie Protection
- Secure Password Storage
- JWT Verification Middleware

---

# 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JWT
- cookie-parser
- Nodemailer

---

# 📂 Project Structure

auth-project/

├── config/
│   └── db.js
│
├── controllers/
│   └── auth.controller.js
│
├── middleware/
│   └── auth.middleware.js
│
├── models/
│   └── user.model.js
│
├── routes/
│   └── auth.routes.js
│
├── utils/
│   ├── generateTokens.js
│   └── sendEmail.js
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── README.md

---

# ⚙️ Environment Variables

Create a `.env` file and add:

PORT=3000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_jwt_secret

JWT_REFRESH_SECRET=your_refresh_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_google_app_password

---

# 🚀 Installation

## Clone Repository

git clone YOUR_GITHUB_REPO_LINK

## Install Dependencies

npm install

## Run Server

npm run dev

---

# 🔐 Authentication Flow

## 1️⃣ Register User

User submits:
- name
- email
- password

Backend:
- validates data
- hashes password using bcrypt
- stores hashed password in MongoDB

---

## 2️⃣ Login User

User submits:
- email
- password

Backend:
- verifies password using bcrypt.compare()
- generates access token
- generates refresh token
- stores refresh token in database
- sends both tokens in httpOnly cookies

---

## 3️⃣ Protected Routes

When user accesses protected routes:

Request
↓
protect middleware
↓
Verify access token
↓
Attach user data to req.user
↓
Allow controller access

If token invalid:
- request blocked

---

## 4️⃣ Refresh Token Flow

When access token expires:

Frontend sends refresh token
↓
Backend verifies refresh token
↓
Generates new access token
↓
User stays logged in

---

## 5️⃣ Forgot Password Flow

User enters email
↓
Backend generates secure reset token
↓
Hashed token stored in database
↓
Reset link sent through email

---

## 6️⃣ Reset Password Flow

User clicks reset link
↓
Backend verifies token + expiry
↓
New password hashed using bcrypt
↓
Password updated
↓
Reset token deleted

---

## 7️⃣ Logout Flow

User logs out
↓
Refresh token removed from database
↓
Cookies cleared
↓
Authentication invalidated

---

# 🛡️ Security Concepts Implemented

- Password Hashing
- Salting
- JWT Authentication
- Refresh Token Architecture
- Secure Cookies
- Protected Routes
- Authorization Middleware
- Reset Token Security
- Token Expiry System

---

# 📌 API Routes

## Authentication Routes

POST /api/auth/register

POST /api/auth/login

POST /api/auth/logout

POST /api/auth/refresh-token

GET /api/auth/profile

---

## Password Routes

POST /api/auth/forgot-password

POST /api/auth/reset-password/:token

---

# 🎯 Learning Outcomes

This project demonstrates:

- Backend Authentication
- Authorization
- JWT Architecture
- Refresh Token Systems
- Password Security
- Middleware Architecture
- Protected Routes
- Real-World Authentication Flow

---