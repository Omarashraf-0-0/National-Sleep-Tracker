const User = require('../models/User');
const SleepLog = require('../models/SleepLog');
const { getComparison, getMotivationalInsult } = require('../utils/funnyMessages');

// @desc    Get user statistics
// @route   GET /api/stats
// @access  Private
exports.getUserStats = async (req, res) => {
  try {
    const lang = req.headers['accept-language'] || 'en'; // Get language from header
    const user = await User.findById(req.user.id);
    const recentLogs = await SleepLog.find({ user: req.user.id })
      .sort('-createdAt')
      .limit(7);

    // Calculate weekly average
    const weeklyTotal = recentLogs.reduce((sum, log) => sum + log.duration, 0);
    const weeklyAverage = recentLogs.length > 0 ? weeklyTotal / recentLogs.length : 0;

    // Get funny comparison
    const comparison = getComparison(user.stats.averageSleepDuration, lang);
    const insult = getMotivationalInsult(user.stats.averageSleepDuration, lang);

    res.status(200).json({
      status: 'success',
      data: {
        stats: user.stats,
        weeklyAverage: Math.round(weeklyAverage * 100) / 100,
        recentLogsCount: recentLogs.length,
        funnyComparison: comparison,
        motivationalInsult: insult
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Get leaderboard
// @route   GET /api/stats/leaderboard
// @access  Private
exports.getLeaderboard = async (req, res) => {
  try {
    const { type = 'total', limit = 10 } = req.query;

    let sortField;
    switch (type) {
      case 'total':
        sortField = '-stats.totalSleepHours';
        break;
      case 'average':
        sortField = '-stats.averageSleepDuration';
        break;
      case 'longest':
        sortField = '-stats.longestSleep';
        break;
      case 'streak':
        sortField = '-stats.bestStreak';
        break;
      default:
        sortField = '-stats.totalSleepHours';
    }

    const leaders = await User.find()
      .select('name avatar stats')
      .sort(sortField)
      .limit(parseInt(limit));

    // Add ranks and funny titles
    const leaderboard = leaders.map((user, index) => ({
      rank: index + 1,
      name: user.name,
      avatar: user.avatar,
      stats: user.stats,
      funnyTitle: getFunnyTitle(index, type)
    }));

    res.status(200).json({
      status: 'success',
      results: leaderboard.length,
      data: {
        leaderboard,
        type
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Get sleep analytics
// @route   GET /api/stats/analytics
// @access  Private
exports.getAnalytics = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const logs = await SleepLog.find({
      user: req.user.id,
      createdAt: { $gte: startDate }
    }).sort('createdAt');

    // Calculate various metrics
    const analytics = {
      totalLogs: logs.length,
      totalHours: logs.reduce((sum, log) => sum + log.duration, 0),
      averageDuration: 0,
      bestSleep: null,
      worstSleep: null,
      qualityBreakdown: {
        terrible: 0,
        poor: 0,
        okay: 0,
        good: 0,
        excellent: 0
      },
      weekdayVsWeekend: {
        weekday: { total: 0, count: 0, average: 0 },
        weekend: { total: 0, count: 0, average: 0 }
      },
      sleepDebt: 0,
      chartData: []
    };

    if (logs.length > 0) {
      analytics.averageDuration = analytics.totalHours / logs.length;
      
      // Find best and worst sleep
      let maxDuration = -Infinity;
      let minDuration = Infinity;
      
      logs.forEach(log => {
        // Quality breakdown
        analytics.qualityBreakdown[log.quality]++;
        
        // Best and worst
        if (log.duration > maxDuration) {
          maxDuration = log.duration;
          analytics.bestSleep = log;
        }
        if (log.duration < minDuration) {
          minDuration = log.duration;
          analytics.worstSleep = log;
        }
        
        // Weekday vs weekend
        const day = new Date(log.sleepTime).getDay();
        if (day === 0 || day === 6) {
          analytics.weekdayVsWeekend.weekend.total += log.duration;
          analytics.weekdayVsWeekend.weekend.count++;
        } else {
          analytics.weekdayVsWeekend.weekday.total += log.duration;
          analytics.weekdayVsWeekend.weekday.count++;
        }
        
        // Chart data
        analytics.chartData.push({
          date: log.createdAt,
          duration: log.duration,
          quality: log.quality
        });
      });
      
      // Calculate averages
      if (analytics.weekdayVsWeekend.weekday.count > 0) {
        analytics.weekdayVsWeekend.weekday.average = 
          analytics.weekdayVsWeekend.weekday.total / analytics.weekdayVsWeekend.weekday.count;
      }
      if (analytics.weekdayVsWeekend.weekend.count > 0) {
        analytics.weekdayVsWeekend.weekend.average = 
          analytics.weekdayVsWeekend.weekend.total / analytics.weekdayVsWeekend.weekend.count;
      }
      
      // Calculate sleep debt (assuming 8 hours is ideal)
      analytics.sleepDebt = (8 * logs.length) - analytics.totalHours;
    }

    res.status(200).json({
      status: 'success',
      data: {
        analytics,
        funnyInsight: getAnalyticsInsight(analytics)
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// Helper function for funny titles
function getFunnyTitle(rank, type) {
  const titles = {
    total: [
      '🏆 The Hibernation Champion',
      '🥈 Professional Sleeper',
      '🥉 Sleep Enthusiast',
      '💤 Dedicated Napper',
      '😴 Sleep Hobbyist'
    ],
    average: [
      '👑 The Balanced Sleeper',
      '⭐ Consistency King/Queen',
      '🎯 The Regular Rester',
      '📊 Average Joe/Jane',
      '💯 The Steady Sleeper'
    ],
    longest: [
      '🦘 The Kangaroo (Longest Jump to Sleep)',
      '🐻 Bear Mode Activated',
      '🛏️ Bed Champion',
      '💤 The Marathon Sleeper',
      '🎪 The Circus Sleeper'
    ]
  };

  const categoryTitles = titles[type] || titles.total;
  return categoryTitles[Math.min(rank, categoryTitles.length - 1)];
}

// Helper function for analytics insights
function getAnalyticsInsight(analytics) {
  const insights = [];

  if (analytics.sleepDebt > 20) {
    insights.push(`You owe yourself ${Math.round(analytics.sleepDebt)} hours of sleep. That's like a full day of being unconscious! 😱`);
  } else if (analytics.sleepDebt < -10) {
    insights.push(`You're ${Math.abs(Math.round(analytics.sleepDebt))} hours ahead on sleep! Are you a bear preparing for hibernation? 🐻`);
  }

  if (analytics.weekdayVsWeekend.weekend.average > analytics.weekdayVsWeekend.weekday.average + 2) {
    insights.push('You sleep way more on weekends. Classic social jet lag! Your body is confused. 🎢');
  }

  if (analytics.averageDuration < 6) {
    insights.push('Your average sleep is dangerously low. Coffee companies probably love you! ☕');
  } else if (analytics.averageDuration > 9) {
    insights.push('You sleep more than the average person. Are you secretly a cat? 🐱');
  }

  return insights.length > 0 ? insights[Math.floor(Math.random() * insights.length)] : 
    'Keep tracking your sleep! The data is getting interesting! 📊';
}
