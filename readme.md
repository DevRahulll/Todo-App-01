# 🚀 Full Stack Todo Application

A modern full-stack Todo Application built with React, Zustand, Node.js, Express, MongoDB, and JWT Authentication.

This project was built to gain hands-on experience with full-stack development, authentication workflows, state management, REST APIs, protected routes, and real-world debugging.

---

## 📌 Overview

The application allows users to:

* Register and Login securely
* Create personal todos
* Mark todos as completed
* Delete todos
* Access protected dashboard routes
* Persist authentication using cookies
* Manage global state using Zustand
* Experience a responsive and clean UI

The goal of this project was not only to build a CRUD application but also to understand how frontend and backend systems communicate in a production-like environment.

---

## ✨ Features

### Authentication

* User Registration
* User Login
* Secure Logout
* JWT Authentication
* HTTP-Only Cookies
* Protected Routes
* Authentication Persistence

### Todo Management

* Create Todo
* View All Todos
* Mark Todo as Completed
* Delete Todo
* Real-Time UI Updates using Zustand

### User Experience

* Dark / Light Theme Toggle
* Toast Notifications
* Loading States
* Clean Dashboard Interface

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router DOM
* Zustand
* Axios
* Tailwind CSS
* React Hot Toast
* Lucide React Icons

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Authentication

* JSON Web Token (JWT)
* HTTP Only Cookies
* Cookie Parser

---

## 🏗️ Project Structure

```bash
client/
│
├── src/
│   ├── components/
│   ├── store/
│   ├── layouts/
│   ├── lib/
│   └── pages/
│
└── package.json


server/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
└── package.json
```

---

## 🔐 Authentication Flow

```text
User Login
     │
     ▼
Backend verifies credentials
     │
     ▼
JWT Token generated
     │
     ▼
Stored inside HTTP-only Cookie
     │
     ▼
Frontend calls /auth/me
     │
     ▼
User stored in Zustand
     │
     ▼
Protected Dashboard Access
```

---

## 📸 Proof of Work

Implemented and tested:

✅ Registration API

✅ Login API

✅ Logout API

✅ Authentication Middleware

✅ Protected Routes

✅ Zustand Auth Store

✅ Zustand Todo Store

✅ Todo CRUD Operations

✅ Cookie-Based Authentication

✅ Dashboard UI

✅ Dark/Light Theme

✅ Toast Notifications

---

## 🧠 Engineering Challenges Faced

### 1. Protected Route Rendering Issue

#### Problem

Dashboard route was not rendering when wrapped inside ProtectedRoute.

#### Root Cause

React Router nested routes require an `Outlet`.

#### Fix

```jsx
return <Outlet />
```

#### Learning

Understanding the difference between:

```jsx
children
```

and

```jsx
<Outlet />
```

in React Router v6.

---

### 2. Newly Created Todo Not Appearing

#### Problem

Todo was successfully created in the database but did not immediately appear in UI.

#### Root Cause

Frontend state was not being updated after successful API response.

#### Fix

```js
set((state) => ({
  todos: [response.data.data, ...state.todos]
}));
```

#### Learning

Backend updates do not automatically update frontend state.

---

### 3. UI Flickering During CRUD Operations

#### Problem

Dashboard briefly disappeared whenever a todo was created, updated, or deleted.

#### Root Cause

Single global loading state was controlling all CRUD operations.

#### Fix

Separate page-loading logic from CRUD actions.

#### Learning

Not every API request should trigger a full-page loading state.

---

### 4. Authentication State Loss on Refresh

#### Problem

User was redirected to login after page refresh.

#### Root Cause

Zustand state resets after browser refresh.

#### Fix

Implemented:

```http
GET /auth/me
```

and restored user state on application load.

#### Learning

Client-side state and server-side authentication are different concerns.

---

## 📚 What I Learned

Through this project I learned:

* React Component Architecture
* Zustand State Management
* REST API Design
* JWT Authentication
* Cookie-Based Authentication
* Protected Routes
* Axios Configuration
* MongoDB Data Modeling
* React Router v6
* Debugging State Synchronization Issues
* CRUD Operations
* Error Handling Patterns
* Loading State Management
* Full Stack Application Workflow

---

## 🔮 Future Improvements

Planned features:

### Todo Features

* Edit Todo
* Search Todo
* Filter Completed Todos
* Filter Pending Todos
* Priority Based Sorting
* Categories

### User Features

* User Profile Page
* Profile Picture Upload
* Password Reset

### Technical Improvements

* Pagination
* Rate Limiting
* Request Validation
* Unit Testing
* Integration Testing
* Docker Support
* CI/CD Pipeline
* Deployment on Cloud

### Performance

* Optimistic UI Updates
* React Query Integration
* Caching Layer

---

## 🚀 Local Setup

### Clone Repository

```bash
git clone <repository-url>
```

### Frontend

```bash
cd client

npm install

npm run dev
```

### Backend

```bash
cd server

npm install

npm run dev
```

### Environment Variables

Create `.env` file inside backend:

```env
PORT=3000

MONGODB_URI=your_mongodb_uri

JWT_SECRET=your_secret_key

NODE_ENV=development
```

---

## 🎯 Project Goal

The primary objective of this project was to move beyond tutorials and gain practical experience building a complete full-stack application.

This project helped me understand how authentication, APIs, databases, frontend state management, and user interfaces work together in a real application.

---

## 👨‍💻 Author

**Rahul Dev**

Full Stack JavaScript Developer

Currently learning and building projects using:

* React
* Node.js
* Express
* MongoDB
* Zustand
* Next.js

Always open to feedback, collaboration, and learning opportunities.

---

⭐ If you found this project helpful, consider giving it a star.
