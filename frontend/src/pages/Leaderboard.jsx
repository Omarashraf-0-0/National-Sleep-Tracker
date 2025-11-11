import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { getLeaderboard } from '../utils/api';
import { FaTrophy, FaMedal, FaAward } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function Leaderboard() {
  const { t } = useLanguage();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeType, setActiveType] = useState('total');

  useEffect(() => {
    fetchLeaderboard(activeType);
  }, [activeType]);

  const fetchLeaderboard = async (type) => {
    setLoading(true);
    try {
      const data = await getLeaderboard(type, 10);
      setLeaders(data);
    } catch (error) {
      toast.error(t('failedToLoad'));
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <FaTrophy className="rank-icon gold" />;
      case 2:
        return <FaMedal className="rank-icon silver" />;
      case 3:
        return <FaMedal className="rank-icon bronze" />;
      default:
        return <FaAward className="rank-icon" />;
    }
  };

  const getStatValue = (leader) => {
    switch (activeType) {
      case 'total':
        return `${leader.stats.totalSleepHours.toFixed(1)}${t('hoursShort')}`;
      case 'average':
        return `${leader.stats.averageSleepDuration.toFixed(1)}${t('hoursShort')}`;
      case 'longest':
        return `${leader.stats.longestSleep.toFixed(1)}${t('hoursShort')}`;
      case 'streak':
        return `${leader.stats.bestStreak} ${t('days')}`;
      default:
        return `${leader.stats.totalSleepHours.toFixed(1)}${t('hoursShort')}`;
    }
  };

  return (
    <div className="leaderboard-page">
      <motion.div 
        className="leaderboard-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('sleepLeaderboard')}</h1>
        <p>{t('leaderboardSubtitle')}</p>
      </motion.div>

      <div className="leaderboard-filters">
        <button
          className={`filter-btn ${activeType === 'total' ? 'active' : ''}`}
          onClick={() => setActiveType('total')}
        >
          {t('topSleepers')}
        </button>
        <button
          className={`filter-btn ${activeType === 'average' ? 'active' : ''}`}
          onClick={() => setActiveType('average')}
        >
          {t('bestQuality')}
        </button>
        <button
          className={`filter-btn ${activeType === 'longest' ? 'active' : ''}`}
          onClick={() => setActiveType('longest')}
        >
          {t('longestStreak')}
        </button>
        <button
          className={`filter-btn ${activeType === 'streak' ? 'active' : ''}`}
          onClick={() => setActiveType('streak')}
        >
          {t('mostDedicated')}
        </button>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>{t('loadingStats')}</p>
        </div>
      ) : (
        <motion.div 
          className="leaderboard-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {leaders.length === 0 ? (
            <p className="empty-state">{t('noData')}</p>
          ) : (
            leaders.map((leader, index) => (
              <motion.div
                key={leader._id || index}
                className={`leaderboard-item rank-${leader.rank}`}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="rank-section">
                  {getRankIcon(leader.rank)}
                  <span className="rank-number">#{leader.rank}</span>
                </div>

                <div className="user-section">
                  <span className="user-avatar">{leader.avatar || '😴'}</span>
                  <div className="user-details">
                    <h3>{leader.name}</h3>
                    <p className="funny-title">{leader.funnyTitle}</p>
                  </div>
                </div>

                <div className="stat-section">
                  <span className="stat-value">{getStatValue(leader)}</span>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      )}

      <div className="leaderboard-footer">
        <p>{t('leaderboardFooter')}</p>
      </div>
    </div>
  );
}

export default Leaderboard;
