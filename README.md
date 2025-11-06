# ClinicConnect

A modern clinic management application with JWT authentication, built with React, Express, and MongoDB.

## Features

- 🔐 JWT-based authentication (Signup/Login)
- 👤 User management with MongoDB
- 📅 Appointment booking system
- 🏥 Clinic and doctor listings
- 📝 Appointment history
- 🔒 Protected routes for authenticated users

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Setup

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/clinic-connect
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Install dependencies (in the root directory):
```bash
npm install
```

2. Create a `.env` file in the root directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## Project Structure

```
clinic-connect/
├── server/                 # Backend Express server
│   ├── config/             # Database configuration
│   ├── models/             # MongoDB models (User)
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── utils/              # Utility functions
│   └── server.js           # Entry point
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── context/            # Context providers (Auth, Appointments)
│   ├── pages/              # Page components
│   └── App.jsx             # Main app component
└── package.json            # Frontend dependencies
```

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

## User Flow

1. **Signup/Login**: Users must sign up or log in to access protected routes
2. **Protected Routes**: `/appointment` and `/history` require authentication
3. **Auto-redirect**: After successful login, users are redirected to the home page
4. **Auto-redirect**: If already logged in, accessing `/login` or `/signup` redirects to home

## Technologies

- **Frontend**: React, React Router, Tailwind CSS, Vite
- **Backend**: Express.js, MongoDB, Mongoose, JWT, bcryptjs
- **Authentication**: JWT tokens stored in localStorage

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Secure password validation (minimum 6 characters)
- Email validation

## License

MIT

