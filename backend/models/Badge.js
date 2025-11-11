const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: '#8b5cf6'
  },
  condition: {
    type: String,
    required: true,
    enum: [
      'first_log',
      'insomnia_king',
      'sleeping_beauty',
      'night_owl',
      'early_bird',
      'power_napper',
      'hibernation_mode',
      'sleep_deprived',
      'consistent_sleeper',
      'weekend_warrior',
      'social_jet_lag',
      'perfect_8',
      'marathon_sleeper',
      'cat_napper'
    ]
  },
  rarity: {
    type: String,
    enum: ['common', 'rare', 'epic', 'legendary'],
    default: 'common'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Badge', badgeSchema);
