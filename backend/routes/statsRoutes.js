const express = require('express');
const {
  getUserStats,
  getLeaderboard,
  getAnalytics
} = require('../controllers/statsController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/', getUserStats);
router.get('/leaderboard', getLeaderboard);
router.get('/analytics', getAnalytics);

module.exports = router;
