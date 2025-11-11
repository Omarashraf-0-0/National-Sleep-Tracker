const express = require('express');
const {
  getAllBadges,
  getUserBadges,
  initializeBadges
} = require('../controllers/badgeController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/', getAllBadges);
router.get('/earned', getUserBadges);
router.post('/initialize', initializeBadges);

module.exports = router;
