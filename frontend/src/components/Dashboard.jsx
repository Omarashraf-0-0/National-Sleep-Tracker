import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import SleepForm from './SleepForm';
import StatsChart from './StatsChart';
import BadgesDisplay from './BadgesDisplay';
import { getUserStats, getRecentLogs, getUserBadges, getMe } from '../utils/api';
import { FaBed, FaClock, FaFire, FaTrophy } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function Dashboard({ user }) {
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [recentLogs, setRecentLogs] = useState([]);
  const [badges, setBadges] = useState([]);
  const [userData, setUserData] = useState(user);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsData, logsData, badgesData, currentUser] = await Promise.all([
        getUserStats(),
        getRecentLogs(7),
        getUserBadges(),
        getMe()
      ]);
      
      setStats(statsData);
      setRecentLogs(logsData);
      setBadges(badgesData);
      setUserData(currentUser);
    } catch (error) {
      toast.error(t('failedToLoad'));
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSleepLogged = () => {
    setShowForm(false);
    fetchDashboardData();
    toast.success(t('sleepLogged'));
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>{t('loadingStats')}</p>
      </div>
    );
  };

  return (
    <div className="dashboard">
      <motion.div 
        className="dashboard-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-content">
          <h1>{t('welcomeBack')}, {userData.name}! {userData.avatar}</h1>
          <p className="header-subtitle">{stats?.motivationalInsult || t('howDidYouSleep')}</p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? t('cancel') : t('logSleep')}
        </button>
      </motion.div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <SleepForm onSuccess={handleSleepLogged} />
        </motion.div>
      )}

      {/* Stats Cards */}
      <div className="stats-grid">
        <motion.div 
          className="stat-card"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <FaBed />
          </div>
          <div className="stat-content">
            <h3>{userData.stats?.totalSleepHours?.toFixed(1) || 0}{t('hoursShort')}</h3>
            <p>{t('totalSleepHours')}</p>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>{userData.stats?.averageSleepDuration?.toFixed(1) || 0}{t('hoursShort')}</h3>
            <p>{t('averageSleep')}</p>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
            <FaFire />
          </div>
          <div className="stat-content">
            <h3>{userData.stats?.currentStreak || 0} {t('days')}</h3>
            <p>{t('currentStreak')}</p>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }}>
            <FaTrophy />
          </div>
          <div className="stat-content">
            <h3>{badges.length}</h3>
            <p>{t('totalBadges')}</p>
          </div>
        </motion.div>
      </div>

      {/* Funny Comparison */}
      {stats?.funnyComparison && (
        <motion.div 
          className="funny-message"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p>💬 {stats.funnyComparison}</p>
        </motion.div>
      )}

      {/* Charts and Badges */}
      <div className="dashboard-grid">
        <div className="chart-section">
          <h2>{t('sleepDurationTrend')} ({t('recentSleepLogs')})</h2>
          <StatsChart data={recentLogs} />
        </div>

        <div className="badges-section">
          <h2>{t('yourBadges')}</h2>
          <BadgesDisplay badges={badges} />
        </div>
      </div>

      {/* Recent Logs */}
      <div className="recent-logs">
        <h2>{t('recentSleepLogs')}</h2>
        <div className="logs-list">
          {recentLogs.length === 0 ? (
            <p className="empty-state">{t('noLogs')}</p>
          ) : (
            recentLogs.map((log) => (
              <motion.div 
                key={log._id} 
                className="log-item"
                whileHover={{ scale: 1.01 }}
              >
                <div className="log-date">
                  {new Date(log.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })}
                </div>
                <div className="log-details">
                  <div className="log-duration">
                    <span className="duration-badge">{log.duration}{t('hoursShort')}</span>
                    <span className="mood">{log.mood}</span>
                  </div>
                  <p className="log-comment">{log.funnyComment}</p>
                </div>
                <div className="log-quality">
                  <span className={`quality-badge quality-${log.quality}`}>
                    {t(log.quality)}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
