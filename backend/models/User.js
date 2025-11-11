const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  avatar: {
    type: String,
    default: '😴'
  },
  stats: {
    totalSleepHours: {
      type: Number,
      default: 0
    },
    averageSleepDuration: {
      type: Number,
      default: 0
    },
    longestSleep: {
      type: Number,
      default: 0
    },
    shortestSleep: {
      type: Number,
      default: Infinity
    },
    totalLogs: {
      type: Number,
      default: 0
    },
    currentStreak: {
      type: Number,
      default: 0
    },
    bestStreak: {
      type: Number,
      default: 0
    }
  },
  badges: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Badge'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method to check password
userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

// Method to update stats
userSchema.methods.updateStats = function(sleepDuration) {
  this.stats.totalLogs += 1;
  this.stats.totalSleepHours += sleepDuration;
  this.stats.averageSleepDuration = this.stats.totalSleepHours / this.stats.totalLogs;
  
  if (sleepDuration > this.stats.longestSleep) {
    this.stats.longestSleep = sleepDuration;
  }
  
  if (sleepDuration < this.stats.shortestSleep) {
    this.stats.shortestSleep = sleepDuration;
  }
};

module.exports = mongoose.model('User', userSchema);
