# Quick Setup Guide

## Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and set:
   - `MONGODB_URI` - Your MongoDB connection string (e.g., `mongodb://localhost:27017/clinic-connect`)
   - `JWT_SECRET` - A strong secret key for JWT tokens
   - `PORT` - Server port (default: 5000)

4. **Start MongoDB** (if running locally):
   ```bash
   # Make sure MongoDB is running on your system
   # For Windows: Start MongoDB service
   # For Mac/Linux: mongod
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```

## Frontend Setup

1. **From the root directory, install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file (optional):**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   (This is optional - defaults to `http://localhost:5000/api`)

3. **Start the frontend:**
   ```bash
   npm run dev
   ```

## Testing the Authentication

1. Open your browser to `http://localhost:5173` (or the port shown)
2. Click "Sign Up" in the navbar
3. Create an account
4. You'll be automatically redirected to the home page after signup
5. Try accessing `/appointment` or `/history` - they should work now
6. Click "Logout" to test logout functionality
7. Try accessing `/appointment` again - you should be redirected to `/login`
8. Login with your credentials - you'll be redirected to home

## Troubleshooting

- **MongoDB connection error**: Make sure MongoDB is running and the connection string is correct
- **CORS errors**: Ensure the backend is running and the frontend is pointing to the correct URL
- **Token not working**: Check that JWT_SECRET is set in the backend `.env` file

