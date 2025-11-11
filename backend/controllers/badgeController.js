const Badge = require('../models/Badge');
const User = require('../models/User');

// @desc    Get all available badges
// @route   GET /api/badges
// @access  Private
exports.getAllBadges = async (req, res) => {
  try {
    const badges = await Badge.find().sort('rarity');

    res.status(200).json({
      status: 'success',
      results: badges.length,
      data: {
        badges
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Get user's earned badges
// @route   GET /api/badges/earned
// @access  Private
exports.getUserBadges = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('badges');

    res.status(200).json({
      status: 'success',
      results: user.badges.length,
      data: {
        badges: user.badges
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};

// @desc    Initialize default badges (run once)
// @route   POST /api/badges/initialize
// @access  Private (Admin)
exports.initializeBadges = async (req, res) => {
  try {
    const defaultBadges = [
      {
        title: 'الخطوة الأولى',
        description: 'سجلت أول نومة لك! مبروك يا نايم! 🎉',
        icon: '🎯',
        color: '#10b981',
        condition: 'first_log',
        rarity: 'common'
      },
      {
        title: 'ملك الأرق',
        description: 'نمت أقل من 4 ساعات! القهوة صديقك المفضل يا مسهر! ☕',
        icon: '👑',
        color: '#ef4444',
        condition: 'insomnia_king',
        rarity: 'rare'
      },
      {
        title: 'الجمال النائم',
        description: 'نمت أكثر من 10 ساعات! عايش الحلم حرفياً! 💤',
        icon: '💎',
        color: '#8b5cf6',
        condition: 'sleeping_beauty',
        rarity: 'epic'
      },
      {
        title: 'بومة الليل',
        description: 'نمت بعد الساعة 2 صباحاً باستمرار! يا ليلي يا عيني! 🌙',
        icon: '🦉',
        color: '#6366f1',
        condition: 'night_owl',
        rarity: 'common'
      },
      {
        title: 'عصفور الفجر',
        description: 'صحيت قبل الساعة 6 صباحاً باستمرار! الله عليك! 🌅',
        icon: '🐦',
        color: '#f59e0b',
        condition: 'early_bird',
        rarity: 'common'
      },
      {
        title: 'سيد القيلولة',
        description: 'أتقنت فن القيلولة 20 دقيقة! محترف يا معلم! ⚡',
        icon: '⚡',
        color: '#3b82f6',
        condition: 'power_napper',
        rarity: 'rare'
      },
      {
        title: 'وضع البيات الشتوي',
        description: 'نمت أكثر من 12 ساعة! انت دب ولا إيه؟ 🐻',
        icon: '🐻',
        color: '#a855f7',
        condition: 'hibernation_mode',
        rarity: 'legendary'
      },
      {
        title: 'محروم من النوم',
        description: 'معدلك أقل من 5 ساعات! يا حرام عليك! 😴',
        icon: '🧟',
        color: '#6b7280',
        condition: 'sleep_deprived',
        rarity: 'common'
      },
      {
        title: 'النائم المنتظم',
        description: '7 أيام متواصلة من 7-9 ساعات! أسطورة! 🏆',
        icon: '🎖️',
        color: '#14b8a6',
        condition: 'consistent_sleeper',
        rarity: 'epic'
      },
      {
        title: 'محارب نهاية الأسبوع',
        description: 'بتنام أكثر 3 ساعات في الويكند! عارف نفسك! 😂',
        icon: '🎉',
        color: '#ec4899',
        condition: 'weekend_warrior',
        rarity: 'rare'
      },
      {
        title: 'فارق التوقيت الاجتماعي',
        description: 'فرق كبير بين نومك في الأسبوع والويكند! جسمك تايه! 🌍',
        icon: '✈️',
        color: '#f97316',
        condition: 'social_jet_lag',
        rarity: 'rare'
      },
      {
        title: 'الثمانية المثالية',
        description: 'نمت بالضبط 8 ساعات! زي الكتاب! 📚',
        icon: '🎱',
        color: '#22c55e',
        condition: 'perfect_8',
        rarity: 'rare'
      },
      {
        title: 'نائم الماراثون',
        description: 'سجلت أكثر من 100 ساعة نوم! بطل يا كبير! 🎯',
        icon: '🏃',
        color: '#8b5cf6',
        condition: 'marathon_sleeper',
        rarity: 'epic'
      },
      {
        title: 'قيلولة القطط',
        description: 'نمت 3 مرات قصيرة في يوم واحد! زي القطة بالضبط! 🐱',
        icon: '🐱',
        color: '#f472b6',
        condition: 'cat_napper',
        rarity: 'common'
      }
    ];

    // Delete existing badges and create new ones
    await Badge.deleteMany({});
    const badges = await Badge.insertMany(defaultBadges);

    res.status(201).json({
      status: 'success',
      message: 'Badges initialized successfully!',
      results: badges.length,
      data: {
        badges
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message
    });
  }
};
