# 😴 National Sleep Tracker

A **hilarious and interactive** full-stack web application that tracks your sleeping patterns with **sarcastic analytics**, **funny badges**, and **competitive leaderboards**! Built with the MERN stack (MongoDB, Express, React, Node.js).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)
![React](https://img.shields.io/badge/react-18.2.0-blue)

---

## ✨ Features

### 🎯 Core Features
- **User Authentication** - Secure JWT-based registration and login
- **Sleep Logging** - Track sleep and wake times with quality ratings
- **Funny Analytics** - Sarcastic comments and hilarious comparisons
- **Interactive Dashboard** - Beautiful charts showing sleep trends
- **Badge System** - Earn achievements like "Insomnia King" and "Sleeping Beauty"
- **Leaderboard** - Compete with others on total sleep hours, averages, and streaks
- **Dark Theme** - Futuristic UI with neon purple and blue accents

### 😂 Humor Features
- Random funny messages for every sleep log
- Sarcastic comparisons with national averages
- Motivational insults based on sleep quality
- Comedic badge descriptions
- Playful error messages

---

## 🚀 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

---

## 📁 Project Structure

```
National-Sleep-Tracker/
├── backend/
│   ├── server.js                  # Express server setup
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── SleepLog.js           # Sleep log schema
│   │   └── Badge.js              # Badge schema
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication routes
│   │   ├── sleepRoutes.js        # Sleep log routes
│   │   ├── statsRoutes.js        # Statistics routes
│   │   └── badgeRoutes.js        # Badge routes
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── sleepController.js    # Sleep log logic
│   │   ├── statsController.js    # Stats generation
│   │   └── badgeController.js    # Badge management
│   ├── middlewares/
│   │   └── authMiddleware.js     # JWT verification
│   ├── utils/
│   │   ├── funnyMessages.js      # Humor generation
│   │   └── badgeLogic.js         # Badge award logic
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SleepForm.jsx
│   │   │   ├── StatsChart.jsx
│   │   │   └── BadgesDisplay.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Leaderboard.jsx
│   │   ├── utils/
│   │   │   └── api.js            # API functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css             # Styles
│   ├── package.json
│   └── vite.config.js
│
├── .env                          # Environment variables
├── .gitignore
└── README.md
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/National-Sleep-Tracker.git
cd National-Sleep-Tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the root directory (already created, just modify):
```env
MONGODB_URI=mongodb://localhost:27017/national-sleep-tracker
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Initialize Database Badges (Important!)
After starting the backend, make a POST request to initialize badges:
```bash
# You can use Postman, curl, or any HTTP client
# First register/login to get a token, then:
POST http://localhost:5000/api/badges/initialize
Headers: Authorization: Bearer YOUR_TOKEN
```

---

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

### Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

---

## 🎮 How to Use

1. **Register** - Create a new account
2. **Log Sleep** - Click "+ Log Sleep" and enter your sleep/wake times
3. **View Analytics** - See funny charts and statistics on your dashboard
4. **Earn Badges** - Unlock achievements based on your sleep patterns
5. **Compete** - Check the leaderboard to see how you stack up!

---

## 🏆 Available Badges

| Badge | Description | Rarity |
|-------|-------------|--------|
| 🎯 First Steps | Logged your first sleep session | Common |
| 👑 Insomnia King/Queen | Slept less than 4 hours | Rare |
| 💎 Sleeping Beauty | Achieved 10+ hours of sleep | Epic |
| 🦉 Night Owl | Consistently went to sleep after 2 AM | Common |
| 🐦 Early Bird | Consistently woke up before 6 AM | Common |
| ⚡ Power Napper | Mastered 20-minute naps | Rare |
| 🐻 Hibernation Mode | Slept 12+ hours | Legendary |
| 🧟 Sleep Deprived | Less than 5 hours average | Common |
| 🎖️ Consistent Sleeper | 7-day streak of 7-9 hours | Epic |
| 🎉 Weekend Warrior | Sleeps 3+ hours more on weekends | Rare |

---

## 🎨 Design Features

- **Dark Futuristic Theme** - Easy on the eyes for late-night browsing
- **Neon Accents** - Purple, pink, and cyan highlights
- **Smooth Animations** - Framer Motion for delightful interactions
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Glassmorphism** - Frosted glass effect with backdrop blur
- **Gradient Buttons** - Eye-catching call-to-action elements

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PATCH /api/auth/update` - Update profile (protected)

### Sleep Logs
- `POST /api/sleep` - Add sleep log (protected)
- `GET /api/sleep` - Get all sleep logs (protected)
- `GET /api/sleep/:id` - Get single sleep log (protected)
- `PATCH /api/sleep/:id` - Update sleep log (protected)
- `DELETE /api/sleep/:id` - Delete sleep log (protected)
- `GET /api/sleep/recent/:days` - Get recent logs (protected)

### Statistics
- `GET /api/stats` - Get user statistics (protected)
- `GET /api/stats/leaderboard` - Get leaderboard (protected)
- `GET /api/stats/analytics` - Get analytics (protected)

### Badges
- `GET /api/badges` - Get all badges (protected)
- `GET /api/badges/earned` - Get user's badges (protected)
- `POST /api/badges/initialize` - Initialize default badges (protected)

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 🐛 Known Issues

- None currently! But if you find any, please report them.

---

## 🎯 Future Enhancements

- [ ] Social features (friend comparisons)
- [ ] Sleep tips and recommendations
- [ ] Integration with fitness trackers
- [ ] Dark/light mode toggle
- [ ] Export sleep data as PDF
- [ ] Mobile app version
- [ ] AI-powered sleep insights

---

## 💬 Funny Sleep Facts

- Humans spend about 1/3 of their life sleeping
- The record for longest time without sleep is 264 hours (don't try this!)
- Dolphins sleep with one eye open
- You can't sneeze while sleeping
- 12% of people dream entirely in black and white

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## 🙏 Acknowledgments

- Inspired by sleep deprivation and coffee addiction
- Built with love and lots of late nights (ironically)
- Thanks to all insomniacs who beta tested this app

---

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Email: your.email@example.com
- Discord: YourDiscord#1234

---

<div align="center">
  <h3>💤 Happy Sleeping (or not)! 😴</h3>
  <p><i>"Sleep is for the weak" - said no one with good health ever</i></p>
  
  ⭐ If you found this project useful (or funny), give it a star!
</div>
