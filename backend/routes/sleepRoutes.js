const express = require('express');
const {
  addSleepLog,
  getSleepLogs,
  getSleepLog,
  updateSleepLog,
  deleteSleepLog,
  getRecentLogs
} = require('../controllers/sleepController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
  .get(getSleepLogs)
  .post(addSleepLog);

router.get('/recent/:days', getRecentLogs);

router.route('/:id')
  .get(getSleepLog)
  .patch(updateSleepLog)
  .delete(deleteSleepLog);

module.exports = router;
