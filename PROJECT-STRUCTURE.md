# 📁 National Sleep Tracker - Complete Project Structure

## 🗂️ Project Tree

```
National-Sleep-Tracker/
│
├── 📄 .env                           # Root environment variables (copy to backend/)
├── 📄 .gitignore                     # Git ignore rules
├── 📄 README.md                      # Main project documentation
├── 📄 QUICKSTART.md                  # Quick setup guide
│
├── 📁 backend/                       # Node.js + Express Backend
│   ├── 📄 .env                       # Backend environment variables
│   ├── 📄 server.js                  # Main Express server entry point
│   ├── 📄 package.json               # Backend dependencies
│   │
│   ├── 📁 config/
│   │   └── 📄 db.js                  # MongoDB connection configuration
│   │
│   ├── 📁 models/                    # Mongoose database schemas
│   │   ├── 📄 User.js                # User schema (auth, stats, badges)
│   │   ├── 📄 SleepLog.js            # Sleep log schema (times, quality, mood)
│   │   └── 📄 Badge.js               # Badge schema (achievements)
│   │
│   ├── 📁 controllers/               # Business logic for routes
│   │   ├── 📄 authController.js      # Register, login, profile management
│   │   ├── 📄 sleepController.js     # CRUD operations for sleep logs
│   │   ├── 📄 statsController.js     # Statistics and analytics generation
│   │   └── 📄 badgeController.js     # Badge management and retrieval
│   │
│   ├── 📁 routes/                    # API endpoint definitions
│   │   ├── 📄 authRoutes.js          # /api/auth/* endpoints
│   │   ├── 📄 sleepRoutes.js         # /api/sleep/* endpoints
│   │   ├── 📄 statsRoutes.js         # /api/stats/* endpoints
│   │   └── 📄 badgeRoutes.js         # /api/badges/* endpoints
│   │
│   ├── 📁 middlewares/
│   │   └── 📄 authMiddleware.js      # JWT authentication middleware
│   │
│   └── 📁 utils/                     # Helper utilities
│       ├── 📄 funnyMessages.js       # Humor generation functions
│       └── 📄 badgeLogic.js          # Badge award logic and conditions
│
└── 📁 frontend/                      # React + Vite Frontend
    ├── 📄 index.html                 # HTML entry point
    ├── 📄 package.json               # Frontend dependencies
    ├── 📄 vite.config.js             # Vite configuration
    │
    └── 📁 src/
        ├── 📄 main.jsx               # React entry point
        ├── 📄 App.jsx                # Main app component with routing
        ├── 📄 index.css              # Global styles (dark theme, animations)
        │
        ├── 📁 components/            # Reusable React components
        │   ├── 📄 Navbar.jsx         # Navigation bar with user info
        │   ├── 📄 Dashboard.jsx      # Main dashboard view
        │   ├── 📄 SleepForm.jsx      # Form to log sleep data
        │   ├── 📄 StatsChart.jsx     # Charts using Recharts
        │   └── 📄 BadgesDisplay.jsx  # Badge cards display
        │
        ├── 📁 pages/                 # Full page components
        │   ├── 📄 Login.jsx          # Login page
        │   ├── 📄 Register.jsx       # Registration page
        │   └── 📄 Leaderboard.jsx    # Leaderboard rankings
        │
        └── 📁 utils/
            └── 📄 api.js             # Axios API functions
```

---

## 📋 File Details & Responsibilities

### **Backend Files**

#### **1. server.js** (Main Entry Point)
- Sets up Express application
- Configures middleware (CORS, JSON parsing)
- Connects routes to endpoints
- Starts server on port 5000
- Error handling middleware

#### **2. config/db.js**
- MongoDB connection using Mongoose
- Environment variable loading
- Connection error handling

#### **3. Models**

**User.js**
- **Schema**: name, email, password, avatar, stats, badges
- **Methods**: 
  - `correctPassword()` - Bcrypt password verification
  - `updateStats()` - Update sleep statistics
- **Hooks**: Password hashing before save
- **Stats tracked**: totalSleepHours, averageSleepDuration, longestSleep, shortestSleep, currentStreak, bestStreak

**SleepLog.js**
- **Schema**: user, sleepTime, wakeTime, duration, quality, mood, notes, funnyComment
- **Hooks**: Auto-calculate duration before save
- **Quality levels**: terrible, poor, okay, good, excellent
- **Moods**: 😫, 😴, 😐, 🙂, 😊, 🤩

**Badge.js**
- **Schema**: title, description, icon, color, condition, rarity
- **Rarity levels**: common, rare, epic, legendary
- **Conditions**: 14 different achievement types

#### **4. Controllers**

**authController.js**
- `register()` - Create new user with hashed password
- `login()` - Authenticate and return JWT token
- `getMe()` - Get current user profile
- `updateProfile()` - Update user name/avatar

**sleepController.js**
- `addSleepLog()` - Create sleep log with funny comment
- `getSleepLogs()` - Get paginated sleep logs
- `getSleepLog()` - Get single log by ID
- `updateSleepLog()` - Edit existing log
- `deleteSleepLog()` - Remove log
- `getRecentLogs()` - Get logs from last N days

**statsController.js**
- `getUserStats()` - Get user statistics with funny comparisons
- `getLeaderboard()` - Rankings by total, average, longest, or streak
- `getAnalytics()` - Detailed analytics (weekday vs weekend, quality breakdown, sleep debt)

**badgeController.js**
- `getAllBadges()` - Get all available badges
- `getUserBadges()` - Get user's earned badges
- `initializeBadges()` - One-time setup of default badges

#### **5. Routes**

All routes use JWT authentication middleware (except login/register)

**authRoutes.js**
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login
- GET `/api/auth/me` - Get current user
- PATCH `/api/auth/update` - Update profile

**sleepRoutes.js**
- POST `/api/sleep` - Add sleep log
- GET `/api/sleep` - Get all logs (with pagination)
- GET `/api/sleep/:id` - Get single log
- PATCH `/api/sleep/:id` - Update log
- DELETE `/api/sleep/:id` - Delete log
- GET `/api/sleep/recent/:days` - Get recent logs

**statsRoutes.js**
- GET `/api/stats` - User statistics
- GET `/api/stats/leaderboard?type=total&limit=10` - Leaderboard
- GET `/api/stats/analytics?days=30` - Detailed analytics

**badgeRoutes.js**
- GET `/api/badges` - All badges
- GET `/api/badges/earned` - User's badges
- POST `/api/badges/initialize` - Initialize default badges

#### **6. Middleware**

**authMiddleware.js**
- `protect()` - JWT verification
- Extracts token from `Authorization: Bearer <token>` header
- Attaches user to request object

#### **7. Utils**

**funnyMessages.js**
- `getRandomFunnyMessage(duration)` - Returns sarcastic comment based on sleep duration
- `getComparison(avgDuration)` - Compares to national average
- `getMotivationalInsult(avgDuration)` - Funny motivational messages
- `getRandomSleepFact()` - Sleep trivia

**badgeLogic.js**
- `checkAndAwardBadges(user, sleepLog)` - Checks all badge conditions and awards earned badges
- Helper functions for each badge type:
  - `checkNightOwl()` - Sleeps after 2 AM
  - `checkEarlyBird()` - Wakes before 6 AM
  - `checkConsistentSleeper()` - 7-9 hours for 7 days
  - `checkWeekendWarrior()` - 3+ hours more on weekends
  - And more...

---

### **Frontend Files**

#### **1. main.jsx**
- React entry point
- Renders App component
- Wraps in StrictMode

#### **2. App.jsx**
- Main application component
- React Router setup
- Authentication state management
- Route protection logic
- Toast notifications setup

#### **3. index.css**
- **Global Styles**: Reset, fonts, colors
- **CSS Variables**: Theme colors (neon purple, pink, cyan, blue)
- **Dark Theme**: Background gradients, glassmorphism
- **Animations**: Spin, float, pulse, glow
- **Components**: Navbar, auth pages, dashboard, forms, charts, badges, leaderboard
- **Responsive**: Media queries for mobile/tablet

#### **4. Components**

**Navbar.jsx**
- Top navigation bar
- User avatar and name display
- Links to Dashboard and Leaderboard
- Logout button
- Animated entrance with Framer Motion

**Dashboard.jsx**
- Main user dashboard
- Stats cards (total hours, average, streak, badges)
- Sleep form toggle
- Charts for last 7 days
- Badge display
- Recent logs list
- Funny message display
- Auto-refresh on sleep log

**SleepForm.jsx**
- Sleep/wake time inputs (datetime-local)
- Quality rating buttons (terrible → excellent)
- Mood selector (emoji buttons)
- Optional notes (200 char max)
- Form validation
- Success callback

**StatsChart.jsx**
- Recharts integration
- Line chart for sleep duration
- Bar chart for quality score
- Responsive container
- Custom tooltips with dark theme

**BadgesDisplay.jsx**
- Grid of badge cards
- Rarity-based styling (common, rare, epic, legendary)
- Hover animations (scale, rotate)
- Glow effect on legendary badges

#### **5. Pages**

**Login.jsx**
- Email and password inputs
- Form validation
- JWT token storage
- Redirect to dashboard on success
- Link to registration
- Animated entrance

**Register.jsx**
- Name, email, password, confirm password
- Password strength validation (min 6 chars)
- Password matching check
- Auto-login after registration
- Link to login

**Leaderboard.jsx**
- Filter buttons (total, average, longest, streak)
- Top 10 rankings
- Gold/silver/bronze icons for top 3
- Funny titles for each rank
- User avatar display
- Stat value display

#### **6. Utils**

**api.js**
- Axios instance with base URL
- Request interceptor (adds JWT token)
- All API functions:
  - **Auth**: register, login, getMe, updateProfile
  - **Sleep**: addSleepLog, getSleepLogs, getSleepLog, updateSleepLog, deleteSleepLog, getRecentLogs
  - **Stats**: getUserStats, getLeaderboard, getAnalytics
  - **Badges**: getAllBadges, getUserBadges, initializeBadges

---

## 🎨 Design System

### **Colors**
```css
--neon-purple: #8b5cf6   /* Primary accent */
--neon-blue: #3b82f6     /* Secondary accent */
--neon-pink: #ec4899     /* Highlight */
--neon-cyan: #06b6d4     /* Info */
--neon-green: #10b981    /* Success */
--neon-orange: #f59e0b   /* Warning */
```

### **Typography**
- **Headings**: Poppins (700-800 weight)
- **Body**: Inter (400-600 weight)
- **Size Scale**: 0.75rem → 3rem

### **Spacing**
- **Cards**: 1.5-2rem padding
- **Gaps**: 1-2rem between elements
- **Border Radius**: 8px (sm), 12px (md), 16px (lg), 24px (xl)

### **Effects**
- **Glassmorphism**: backdrop-filter: blur(10px)
- **Shadows**: Layered with neon glow
- **Animations**: Smooth 0.3s transitions
- **Hover**: Scale, translate, color changes

---

## 🔐 Security

### **Backend**
- **Password Hashing**: bcryptjs with salt rounds 12
- **JWT**: 30-day expiration
- **Environment Variables**: Sensitive data in .env
- **Input Validation**: Mongoose validators
- **Route Protection**: JWT middleware on protected routes

### **Frontend**
- **Token Storage**: localStorage
- **Automatic Headers**: Axios interceptor adds token
- **Route Guards**: Redirect if not authenticated
- **XSS Prevention**: React auto-escaping

---

## 📊 Database Schema

### **Users Collection**
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, lowercase),
  password: String (hashed),
  avatar: String (emoji, default: '😴'),
  stats: {
    totalSleepHours: Number,
    averageSleepDuration: Number,
    longestSleep: Number,
    shortestSleep: Number,
    totalLogs: Number,
    currentStreak: Number,
    bestStreak: Number
  },
  badges: [ObjectId] (refs Badge),
  createdAt: Date
}
```

### **SleepLogs Collection**
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref User),
  sleepTime: Date,
  wakeTime: Date,
  duration: Number (hours),
  quality: String (enum),
  mood: String (emoji),
  notes: String (max 200),
  funnyComment: String,
  createdAt: Date
}
```

### **Badges Collection**
```javascript
{
  _id: ObjectId,
  title: String (unique),
  description: String,
  icon: String (emoji),
  color: String (hex),
  condition: String (enum),
  rarity: String (enum: common, rare, epic, legendary),
  createdAt: Date
}
```

---

## 🏆 Badge Conditions

| Badge | Condition | Rarity |
|-------|-----------|--------|
| 🎯 First Steps | First sleep log | Common |
| 👑 Insomnia King/Queen | < 4 hours | Rare |
| 💎 Sleeping Beauty | 10-12 hours | Epic |
| 🦉 Night Owl | Sleep after 2 AM (5+ times) | Common |
| 🐦 Early Bird | Wake before 6 AM (5+ times) | Common |
| ⚡ Power Napper | 20-30 min nap | Rare |
| 🐻 Hibernation Mode | 12+ hours | Legendary |
| 🧟 Sleep Deprived | < 5 hours average | Common |
| 🎖️ Consistent Sleeper | 7-9 hours for 7 days | Epic |
| 🎉 Weekend Warrior | 3+ hours more on weekends | Rare |
| ✈️ Social Jet Lag | Large weekday/weekend difference | Rare |
| 🎱 Perfect 8 | Exactly 8 hours | Rare |
| 🏃 Marathon Sleeper | 100+ total hours | Epic |
| 🐱 Cat Napper | 3+ short sleeps in one day | Common |

---

## 🛠️ Technologies Used

### **Backend**
- **Runtime**: Node.js 16+
- **Framework**: Express.js 4.18
- **Database**: MongoDB (Atlas or local)
- **ODM**: Mongoose 7.0
- **Authentication**: JWT (jsonwebtoken 9.0)
- **Password**: bcryptjs 2.4
- **Validation**: validator 13.9
- **Dev Tool**: nodemon 2.0

### **Frontend**
- **Library**: React 18.2
- **Build Tool**: Vite 4.3
- **Router**: React Router DOM 6.11
- **HTTP**: Axios 1.4
- **Charts**: Recharts 2.5
- **Icons**: React Icons 4.8
- **Animation**: Framer Motion 10.12
- **Notifications**: React Hot Toast 2.4

---

## 🚀 API Endpoints Summary

### **Authentication** (`/api/auth`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /register | No | Register new user |
| POST | /login | No | Login user |
| GET | /me | Yes | Get current user |
| PATCH | /update | Yes | Update profile |

### **Sleep Logs** (`/api/sleep`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | / | Yes | Add sleep log |
| GET | / | Yes | Get all logs (paginated) |
| GET | /:id | Yes | Get single log |
| PATCH | /:id | Yes | Update log |
| DELETE | /:id | Yes | Delete log |
| GET | /recent/:days | Yes | Get recent logs |

### **Statistics** (`/api/stats`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | / | Yes | User statistics |
| GET | /leaderboard | Yes | Top rankings |
| GET | /analytics | Yes | Detailed analytics |

### **Badges** (`/api/badges`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | / | Yes | All available badges |
| GET | /earned | Yes | User's earned badges |
| POST | /initialize | Yes | Initialize default badges |

---

## 📝 Environment Variables

### **Backend (.env)**
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### **Frontend** (Optional - via vite.config.js)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Key Features Implementation

### **1. Automatic Stats Update**
When a user logs sleep:
1. SleepLog created with calculated duration
2. Funny message generated based on duration
3. User.updateStats() called
4. Badge conditions checked
5. Earned badges added to user
6. Frontend refreshes and shows updated data

### **2. Leaderboard Rankings**
- Sortable by: total hours, average, longest sleep, best streak
- Top 3 get special styling (gold, silver, bronze)
- Funny titles assigned based on rank
- Real-time data from all users

### **3. Analytics Dashboard**
- Last 7 days sleep trend chart
- Quality breakdown pie chart
- Weekday vs Weekend comparison
- Sleep debt calculation
- Best/worst sleep records

### **4. Badge Award System**
- Checked on every sleep log
- Multiple conditions can be met simultaneously
- Prevents duplicate awards
- Notifications for new badges

---

## 🎨 UI/UX Highlights

- **Dark Theme**: Easy on eyes for nighttime use
- **Neon Accents**: Futuristic, playful vibe
- **Smooth Animations**: Framer Motion for all interactions
- **Responsive**: Works on all screen sizes
- **Glassmorphism**: Modern frosted glass effects
- **Micro-interactions**: Hover effects, scale transforms
- **Loading States**: Spinners and skeleton screens
- **Toast Notifications**: Success/error feedback

---

## 📈 Data Flow

### **Registration/Login Flow**
1. User enters credentials
2. Frontend sends to `/api/auth/register` or `/api/auth/login`
3. Backend validates, hashes password (register only)
4. JWT token generated
5. Token sent to frontend
6. Token stored in localStorage
7. User redirected to dashboard

### **Sleep Logging Flow**
1. User fills sleep form
2. Frontend validates inputs
3. POST to `/api/sleep` with JWT token
4. Backend creates SleepLog
5. Generates funny comment
6. Updates user stats
7. Checks badge conditions
8. Awards new badges
9. Returns sleep log with comment
10. Frontend refreshes dashboard
11. Stats and badges update automatically

### **Leaderboard Flow**
1. User selects ranking type (total/average/longest/streak)
2. GET `/api/stats/leaderboard?type=total&limit=10`
3. Backend queries users, sorts by selected stat
4. Adds funny titles based on rank
5. Returns top 10 users
6. Frontend displays with animations

---

## 💡 Future Enhancements (Suggested)

- [ ] Sleep goal setting
- [ ] Weekly/monthly reports
- [ ] Export data to PDF/CSV
- [ ] Sleep tips and recommendations
- [ ] Integration with wearables
- [ ] Social features (friends, sharing)
- [ ] Dark/light mode toggle
- [ ] Multiple time zones support
- [ ] Sleep quality AI analysis
- [ ] Reminder notifications
- [ ] Mobile app (React Native)
- [ ] Public profile pages
- [ ] Achievement sharing

---

## 🐛 Common Issues & Solutions

### **Backend won't start**
- Check MongoDB connection string
- Ensure MongoDB is running
- Verify .env file exists in backend/
- Check port 5000 isn't in use

### **Frontend can't connect**
- Ensure backend is running on port 5000
- Check CORS settings
- Verify API_URL in vite.config.js

### **Badges not showing**
- Run `/api/badges/initialize` POST request
- Check user authentication
- Verify badge conditions in badgeLogic.js

### **Stats showing 0**
- Log at least one sleep session
- Refresh dashboard
- Check browser console for errors

---

## 📦 Dependencies Summary

### **Backend** (13 packages)
```json
{
  "bcryptjs": "^2.4.3",
  "cors": "^2.8.5",
  "dotenv": "^16.0.3",
  "express": "^4.18.2",
  "jsonwebtoken": "^9.0.2",
  "mongoose": "^7.0.0",
  "validator": "^13.9.0",
  "nodemon": "^2.0.22"
}
```

### **Frontend** (9 packages)
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.11.0",
  "axios": "^1.4.0",
  "recharts": "^2.5.0",
  "react-icons": "^4.8.0",
  "framer-motion": "^10.12.0",
  "react-hot-toast": "^2.4.1",
  "vite": "^4.3.2"
}
```

---

## 🎓 Learning Resources

This project demonstrates:
- ✅ Full-stack MERN development
- ✅ RESTful API design
- ✅ JWT authentication
- ✅ MongoDB schema design
- ✅ React hooks (useState, useEffect)
- ✅ React Router navigation
- ✅ Axios HTTP requests
- ✅ Responsive CSS design
- ✅ Animation with Framer Motion
- ✅ Data visualization with Recharts
- ✅ Environment variables
- ✅ Git version control

---

**🌟 This is a production-ready, fully-functional sleep tracking application with humor, analytics, and gamification! 😴💤**
