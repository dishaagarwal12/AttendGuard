# 🔧 QUICK FIX: Registration Failing

## Problem
Registration fails because MongoDB is not running/connected.

## ⚡ FASTEST SOLUTION (5 minutes): MongoDB Atlas

### Step 1: Create MongoDB Atlas Account
1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Sign up (it's FREE)
3. Create a FREE cluster (choose M0 - Free tier)
4. Wait 3-5 minutes for cluster to be ready

### Step 2: Get Connection String
1. Click **"Connect"** button on your cluster
2. Choose **"Connect your application"**
3. Copy the connection string (looks like: `mongodb+srv://...`)
4. Replace `<password>` with your database user password

### Step 3: Create .env File
Run this command in the backend folder:
```bash
cat > .env << 'ENVEOF'
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/attendguard?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
ENVEOF
```

**Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your actual MongoDB Atlas credentials!**

### Step 4: Restart Backend
```bash
npm start
```

You should see: `✅ Connected to MongoDB`

## ✅ Done!
Now registration will work!

---

## Alternative: Use Setup Script
Run: `./setup-mongodb-quick.sh` and follow the prompts
