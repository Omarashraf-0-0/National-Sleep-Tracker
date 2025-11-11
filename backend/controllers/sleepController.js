const SleepLog = require('../models/SleepLog');
const User = require('../models/User');
const { getRandomFunnyMessage } = require('../utils/funnyMessages');
const { checkAndAwardBadges } = require('../utils/badgeLogic');

// @desc    Add new sleep log
// @route   POST /api/sleep
// @access  Private
exports.addSleepLog = async (req, res) => {
  try {
    const { sleepTime, wakeTime, quality, mood, notes } = req.body;
    const lang = req.headers['accept-language'] || 'en'; // Get language from header

    // Validate times
    const sleep = new Date(sleepTime);
    const wake = new Date(wakeTime);

    if (wake <= sleep) {
      return res.status(400).json({
        status: 'fail',
        message: lang === 'ar' 
          ? 'وقت الصحيان لازم يكون بعد وقت النوم! السفر عبر الزمن لسه مخترعوهوش! ⏰'
          : 'Wake time must be after sleep time! Time travel isn\'t invented yet! ⏰'
      });
    }

    // Calculate duration
    const diffMs = wake - sleep;
    const duration = Math.round((diffMs / (1000 * 60 * 60)) * 100) / 100;

    // Get a funny comment based on duration
    const funnyComment = getRandomFunnyMessage(duration, lang);

    // Create sleep log
    const sleepLog = await SleepLog.create({
      user: req.user.id,
      sleepTime: sleep,
      wakeTime: wake,
      duration,
      quality,
      mood,
      notes,
      funnyComment
    });

    // Update user stats
    const user = await User.findById(req.user.id);
    user.updateStats(duration);
    await user.save();

    // Check and award badges
    await checkAndAwardBadges(user, sleepLog);

    res.status(201).json({
      status: 'success',
      data: {
        sleepLog
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Get all sleep logs for current user
// @route   GET /api/sleep
// @access  Private
exports.getSleepLogs = async (req, res) => {
  try {
    const { limit = 50, page = 1, sortBy = '-createdAt' } = req.query;

    const sleepLogs = await SleepLog.find({ user: req.user.id })
      .sort(sortBy)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await SleepLog.countDocuments({ user: req.user.id });

    res.status(200).json({
      status: 'success',
      results: sleepLogs.length,
      total,
      data: {
        sleepLogs
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Get single sleep log
// @route   GET /api/sleep/:id
// @access  Private
exports.getSleepLog = async (req, res) => {
  try {
    const sleepLog = await SleepLog.findById(req.params.id);

    if (!sleepLog) {
      return res.status(404).json({
        status: 'fail',
        message: 'Sleep log not found. Did you dream it? 😴'
      });
    }

    // Make sure user owns this sleep log
    if (sleepLog.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'fail',
        message: 'You can only view your own sleep logs!'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        sleepLog
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Update sleep log
// @route   PATCH /api/sleep/:id
// @access  Private
exports.updateSleepLog = async (req, res) => {
  try {
    let sleepLog = await SleepLog.findById(req.params.id);

    if (!sleepLog) {
      return res.status(404).json({
        status: 'fail',
        message: 'Sleep log not found'
      });
    }

    // Make sure user owns this sleep log
    if (sleepLog.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'fail',
        message: 'You can only update your own sleep logs!'
      });
    }

    sleepLog = await SleepLog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      status: 'success',
      data: {
        sleepLog
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Delete sleep log
// @route   DELETE /api/sleep/:id
// @access  Private
exports.deleteSleepLog = async (req, res) => {
  try {
    const sleepLog = await SleepLog.findById(req.params.id);

    if (!sleepLog) {
      return res.status(404).json({
        status: 'fail',
        message: 'Sleep log not found'
      });
    }

    // Make sure user owns this sleep log
    if (sleepLog.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: 'fail',
        message: 'You can only delete your own sleep logs!'
      });
    }

    await sleepLog.deleteOne();

    res.status(200).json({
      status: 'success',
      message: 'Sleep log deleted successfully (just like that memory of a good night\'s sleep)',
      data: null
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Get recent sleep logs
// @route   GET /api/sleep/recent/:days
// @access  Private
exports.getRecentLogs = async (req, res) => {
  try {
    const days = parseInt(req.params.days) || 7;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const sleepLogs = await SleepLog.find({
      user: req.user.id,
      createdAt: { $gte: startDate }
    }).sort('-createdAt');

    res.status(200).json({
      status: 'success',
      results: sleepLogs.length,
      data: {
        sleepLogs
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};
