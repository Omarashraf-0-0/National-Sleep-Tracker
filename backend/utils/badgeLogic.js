const Badge = require('../models/Badge');
const SleepLog = require('../models/SleepLog');
const User = require('../models/User');

// Check and award badges based on sleep data
exports.checkAndAwardBadges = async (user, sleepLog) => {
  const earnedBadges = [];

  try {
    // Get all available badges
    const allBadges = await Badge.find();
    
    // Get user's sleep history
    const allLogs = await SleepLog.find({ user: user._id }).sort('createdAt');
    
    // Check each badge condition
    for (const badge of allBadges) {
      // Skip if user already has this badge
      if (user.badges.includes(badge._id)) {
        continue;
      }

      let shouldAward = false;

      switch (badge.condition) {
        case 'first_log':
          shouldAward = allLogs.length === 1;
          break;

        case 'insomnia_king':
          shouldAward = sleepLog.duration < 4;
          break;

        case 'sleeping_beauty':
          shouldAward = sleepLog.duration >= 10 && sleepLog.duration < 12;
          break;

        case 'night_owl':
          shouldAward = checkNightOwl(allLogs);
          break;

        case 'early_bird':
          shouldAward = checkEarlyBird(allLogs);
          break;

        case 'power_napper':
          shouldAward = sleepLog.duration >= 0.3 && sleepLog.duration <= 0.5; // 20-30 mins
          break;

        case 'hibernation_mode':
          shouldAward = sleepLog.duration >= 12;
          break;

        case 'sleep_deprived':
          shouldAward = user.stats.averageSleepDuration < 5;
          break;

        case 'consistent_sleeper':
          shouldAward = checkConsistentSleeper(allLogs);
          break;

        case 'weekend_warrior':
          shouldAward = checkWeekendWarrior(allLogs);
          break;

        case 'social_jet_lag':
          shouldAward = checkSocialJetLag(allLogs);
          break;

        case 'perfect_8':
          shouldAward = sleepLog.duration >= 7.9 && sleepLog.duration <= 8.1;
          break;

        case 'marathon_sleeper':
          shouldAward = user.stats.totalSleepHours >= 100;
          break;

        case 'cat_napper':
          shouldAward = checkCatNapper(allLogs);
          break;

        default:
          shouldAward = false;
      }

      if (shouldAward) {
        user.badges.push(badge._id);
        earnedBadges.push(badge);
      }
    }

    // Save user with new badges
    if (earnedBadges.length > 0) {
      await user.save();
    }

    return earnedBadges;
  } catch (error) {
    console.error('Error checking badges:', error);
    return [];
  }
};

// Helper function: Check if user is a night owl (sleeps after 2 AM consistently)
function checkNightOwl(logs) {
  if (logs.length < 5) return false;
  
  const recentLogs = logs.slice(-7);
  let lateNights = 0;
  
  recentLogs.forEach(log => {
    const hour = new Date(log.sleepTime).getHours();
    if (hour >= 2 && hour < 6) {
      lateNights++;
    }
  });
  
  return lateNights >= 5;
}

// Helper function: Check if user is an early bird (wakes before 6 AM consistently)
function checkEarlyBird(logs) {
  if (logs.length < 5) return false;
  
  const recentLogs = logs.slice(-7);
  let earlyWakes = 0;
  
  recentLogs.forEach(log => {
    const hour = new Date(log.wakeTime).getHours();
    if (hour >= 4 && hour < 6) {
      earlyWakes++;
    }
  });
  
  return earlyWakes >= 5;
}

// Helper function: Check for consistent sleeping (7-9 hours for 7 days)
function checkConsistentSleeper(logs) {
  if (logs.length < 7) return false;
  
  const recentLogs = logs.slice(-7);
  let consistentDays = 0;
  
  recentLogs.forEach(log => {
    if (log.duration >= 7 && log.duration <= 9) {
      consistentDays++;
    }
  });
  
  return consistentDays >= 7;
}

// Helper function: Check weekend warrior (3+ hours more on weekends)
function checkWeekendWarrior(logs) {
  if (logs.length < 10) return false;
  
  let weekdayTotal = 0, weekdayCount = 0;
  let weekendTotal = 0, weekendCount = 0;
  
  logs.forEach(log => {
    const day = new Date(log.sleepTime).getDay();
    if (day === 0 || day === 6) {
      weekendTotal += log.duration;
      weekendCount++;
    } else {
      weekdayTotal += log.duration;
      weekdayCount++;
    }
  });
  
  if (weekdayCount === 0 || weekendCount === 0) return false;
  
  const weekdayAvg = weekdayTotal / weekdayCount;
  const weekendAvg = weekendTotal / weekendCount;
  
  return (weekendAvg - weekdayAvg) >= 3;
}

// Helper function: Check social jet lag
function checkSocialJetLag(logs) {
  return checkWeekendWarrior(logs); // Similar condition
}

// Helper function: Check cat napper (multiple short sleeps)
function checkCatNapper(logs) {
  if (logs.length < 3) return false;
  
  // Check if there are multiple logs on the same day
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const todayLogs = logs.filter(log => {
    const logDate = new Date(log.createdAt);
    logDate.setHours(0, 0, 0, 0);
    return logDate.getTime() === today.getTime();
  });
  
  return todayLogs.length >= 3 && todayLogs.every(log => log.duration < 2);
}

// Get badge rarity color
exports.getBadgeRarityColor = (rarity) => {
  const colors = {
    common: '#6b7280',
    rare: '#3b82f6',
    epic: '#a855f7',
    legendary: '#f59e0b'
  };
  
  return colors[rarity] || colors.common;
};
