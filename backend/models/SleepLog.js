const mongoose = require('mongoose');

const sleepLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sleepTime: {
    type: Date,
    required: [true, 'Please provide when you went to sleep']
  },
  wakeTime: {
    type: Date,
    required: [true, 'Please provide when you woke up']
  },
  duration: {
    type: Number, // in hours
    required: true
  },
  quality: {
    type: String,
    enum: ['terrible', 'poor', 'okay', 'good', 'excellent'],
    default: 'okay'
  },
  mood: {
    type: String,
    enum: ['😫', '😴', '😐', '🙂', '😊', '🤩'],
    default: '😐'
  },
  notes: {
    type: String,
    maxlength: [200, 'Notes cannot be more than 200 characters']
  },
  funnyComment: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate duration before saving
sleepLogSchema.pre('save', function(next) {
  if (this.isModified('sleepTime') || this.isModified('wakeTime')) {
    const diffMs = this.wakeTime - this.sleepTime;
    this.duration = Math.round((diffMs / (1000 * 60 * 60)) * 100) / 100; // hours with 2 decimal places
  }
  next();
});

// Index for faster queries
sleepLogSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('SleepLog', sleepLogSchema);
