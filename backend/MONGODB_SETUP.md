# MongoDB Setup - QUICK FIX

## The Problem
Your backend can't connect to MongoDB because MongoDB is not running.

## Solution 1: MongoDB Atlas (FASTEST - 5 minutes) ⭐ RECOMMENDED

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for FREE account
3. Create a FREE cluster (M0 - Free tier)
4. Wait 3-5 minutes for cluster to be created
5. Click "Connect" button
6. Choose "Connect your application"
7. Copy the connection string (looks like: `mongodb+srv://...`)
8. Replace `<password>` with your database user password
9. Create `.env` file in backend folder:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendguard?retryWrites=true&w=majority
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   ```
10. Restart your backend server

## Solution 2: Local MongoDB

If you want to install MongoDB locally:
```bash
brew tap mongodb/brew
brew install mongodb-community@8.0
brew services start mongodb-community
```

Then create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/attendguard
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

## After Setup
Restart your backend server and registration will work!
