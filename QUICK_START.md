# 🚀 Quick Start Guide

## Prerequisites Check
- ✅ Node.js installed (check with `node --version`)
- ✅ MongoDB running locally OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Backend Setup (Terminal 1)

```bash
cd attendguard/backend
npm install
```

Create `.env` file:
```bash
# Copy and edit these values
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendguard
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

Start backend:
```bash
npm start
# or for development: npm run dev
```

You should see: `✅ Connected to MongoDB` and `🚀 Server running on port 5000`

### 2. Frontend Setup (Terminal 2)

```bash
cd attendguard/frontend
npm install
```

Start frontend:
```bash
npm start
```

Browser will open at `http://localhost:3000`

### 3. First Use

1. Click "Register here" on login page
2. Create an account (name, email, password)
3. You'll be redirected to dashboard
4. Click "+ Add Subject" to add your first subject
5. Enter subject details and start tracking!

## Troubleshooting

**Backend won't start:**
- Check if MongoDB is running: `mongosh` or check MongoDB service
- Verify `.env` file exists in `backend/` directory
- Check if port 5000 is available

**Frontend can't connect to backend:**
- Ensure backend is running first
- Check browser console for errors
- Verify `REACT_APP_API_URL` in frontend `.env` (optional, defaults to localhost:5000)

**MongoDB Connection Error:**
- Local: Start MongoDB service
- Atlas: Check connection string in `.env` file

## Next Steps

- Add all your subjects
- Update attendance regularly
- Monitor risk predictions
- Follow suggestions to maintain 75%+ attendance

Happy tracking! 📚

