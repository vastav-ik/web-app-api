# Scalable Web App with Authentication & Dashboard

A modern, full-stack web application built with **React (Next.js)**, **Node.js (Express)**, and **MongoDB**. Designed for scalability, security, and performance.

## 🚀 Features

### Frontend (Client)

- **Next.js 14+ (App Router)** for server-side rendering and routing.
- **TailwindCSS** for responsive and modern UI.
- **Lucide React** for beautiful icons.
- **Authentication**: JWT-based login and registration with protected routes.
- **Dashboard**: Real-time Task management (CRUD) with search and filtering.
- **Axios Interceptors**: Automatic token injection for secure API requests.
- **Optimistic UI**: Fast user feedback.

### Backend (Server)

- **Node.js & Express**: Robust REST API.
- **MongoDB & Mongoose**: Flexible data modeling.
- **Authentication**: Secure password hashing (Bcrypt) and JWT generation.
- **Security**: Helmet headers, CORS configuration.
- **Scalable Structure**: Modular routes, controllers, and middleware.

## 🛠️ Tech Stack

- **Frontend**: Next.js, React, TailwindCSS, Axios, Lucide-React.
- **Backend**: Node.js, Express, MongoDB, Mongoose, BcryptJS, JWT.
- **Tools**: Git, npm.

## 📂 Project Structure

```
web-app-api/
├── client/                 # Next.js Frontend
│   ├── src/
│   │   ├── app/            # App Router Pages (Login, Dashboard, etc.)
│   │   ├── components/     # Reusable UI Components
│   │   ├── context/        # React Context (Auth State)
│   │   ├── lib/            # Utilities (API Client)
│   └── ...
├── server/                 # Express Backend
│   ├── src/
│   │   ├── config/         # DB Connection
│   │   ├── controllers/    # Route Logic
│   │   ├── middleware/     # Auth & Error Handling
│   │   ├── models/         # Mongoose Models
│   │   ├── routes/         # API Routes
│   │   └── utils/          # Helpers (Token Gen)
│   └── ...
```

## 🏁 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas URI)

### 1. Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `server/` with the following:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`.

### 2. Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔒 Security & Scalability Notes

- **JWT Authentication**: Stateless authentication allows for easy horizontal scaling.
- **Middleware**: Centralized error handling and auth verification.
- **Environment Variables**: Sensitive data is never hardcoded.
- **Component Architecture**: Frontend is built with reusable components to ensure consistency and maintainability.

## 🧪 API Endpoints

- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user profile
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 📈 Scalability Strategy

Detailed documentation on how to scale this application for production can be found in [SCALING.md](./SCALING.md).

## 🛠️ API Documentation

A Postman collection is included in the repository: `taskmaster_postman_collection.json`. Import this into Postman to test the API endpoints.

## 📄 License

MIT
