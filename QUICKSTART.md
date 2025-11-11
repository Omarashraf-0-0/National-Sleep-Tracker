# 🚀 Quick Start Guide - National Sleep Tracker

## Current Status

✅ **Frontend**: Running at http://localhost:5173/  
✅ **Backend**: Running on port 5000  
⚠️ **Database**: Needs MongoDB connection

---

## 🔧 Setup MongoDB (Choose One Option)

### **Option 1: Use MongoDB Atlas (Cloud - Easiest)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (Free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
6. Update `backend/.env` file:
   ```env
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/national-sleep-tracker
   ```
7. Save the file - backend will auto-restart!

### **Option 2: Install MongoDB Locally**

#### For Windows:

1. Download MongoDB Community Server from:
   https://www.mongodb.com/try/download/community

2. Run the installer (accept defaults)

3. Start MongoDB:
   ```powershell
   net start MongoDB
   ```

4. The backend should auto-connect!

#### For Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### For Linux:
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

---

## 🎮 Using the Application

Once MongoDB is connected, you can:

1. **Open Browser**: http://localhost:5173/

2. **Register**: Create a new account

3. **Initialize Badges** (One-time setup):
   - After logging in, you need to initialize the badge system
   - You can use the browser console or a tool like Postman
   - Or add this to your dashboard (temporary solution)

4. **Start Logging Sleep!**

---

## 📱 Quick Test (Without MongoDB)

If you want to test the frontend immediately without backend:

1. The frontend will load
2. Registration/Login will fail (no database)
3. You can still see the UI design and animations

---

## 🛠️ Troubleshooting

### Backend won't connect to MongoDB?
- Make sure MongoDB is running: `net start MongoDB`
- Check the connection string in `backend/.env`
- Try using MongoDB Atlas (cloud option)

### Frontend can't reach backend?
- Make sure backend is running on port 5000
- Check CORS settings in `backend/server.js`

### Port already in use?
- Backend: Change PORT in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

---

## 🎯 Next Steps After MongoDB is Connected

1. Register a new user
2. Login
3. Initialize badges (POST to `/api/badges/initialize` with auth token)
4. Start logging your sleep!
5. Check the leaderboard
6. Earn badges!

---

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Make sure both backend and frontend terminals are running
- Verify MongoDB is accessible

---

**Happy Sleep Tracking! 😴💤**
