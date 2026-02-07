#!/bin/bash

echo "=========================================="
echo "🚀 QUICK MONGODB SETUP FOR ATTENDGUARD"
echo "=========================================="
echo ""
echo "Choose an option:"
echo ""
echo "1. MongoDB Atlas (Cloud - FREE, 5 minutes) ⭐ RECOMMENDED"
echo "2. Local MongoDB Installation"
echo ""
read -p "Enter choice (1 or 2): " choice

if [ "$choice" == "1" ]; then
    echo ""
    echo "📋 MongoDB Atlas Setup:"
    echo "1. Open: https://www.mongodb.com/cloud/atlas/register"
    echo "2. Sign up (FREE)"
    echo "3. Create FREE cluster (M0 tier)"
    echo "4. Wait 3-5 minutes"
    echo "5. Click 'Connect' -> 'Connect your application'"
    echo "6. Copy connection string"
    echo ""
    read -p "Paste your MongoDB Atlas connection string here: " mongo_uri
    
    if [ ! -z "$mongo_uri" ]; then
        cat > .env << EOF
MONGODB_URI=$mongo_uri
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
EOF
        echo ""
        echo "✅ .env file created!"
        echo "🔄 Now restart your backend server: npm start"
    else
        echo "❌ No connection string provided"
    fi
    
elif [ "$choice" == "2" ]; then
    echo ""
    echo "Installing MongoDB locally..."
    if command -v brew &> /dev/null; then
        brew tap mongodb/brew
        brew install mongodb-community@8.0
        brew services start mongodb-community
        echo ""
        echo "✅ MongoDB installed and started!"
        echo ""
        cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/attendguard
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
EOF
        echo "✅ .env file created!"
        echo "🔄 Now restart your backend server: npm start"
    else
        echo "❌ Homebrew not found. Please install Homebrew first."
    fi
else
    echo "❌ Invalid choice"
fi

echo ""
echo "=========================================="

