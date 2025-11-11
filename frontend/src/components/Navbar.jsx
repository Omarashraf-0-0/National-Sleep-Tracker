import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMoon, FaTrophy, FaUser, FaSignOutAlt, FaLanguage } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const { language, toggleLanguage, t } = useLanguage();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          <FaMoon className="brand-icon" />
          <span className="brand-text">{t('brandName')}</span>
        </Link>

        <div className="navbar-menu">
          <Link to="/dashboard" className="nav-link">
            <FaUser /> {t('dashboard')}
          </Link>
          <Link to="/leaderboard" className="nav-link">
            <FaTrophy /> {t('leaderboard')}
          </Link>
          
          <button onClick={toggleLanguage} className="language-btn" title={language === 'en' ? 'العربية' : 'English'}>
            <FaLanguage /> {language === 'en' ? 'ع' : 'EN'}
          </button>
          
          <div className="user-info">
            <span className="user-avatar">{user?.avatar || '😴'}</span>
            <span className="user-name">{user?.name}</span>
          </div>

          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt /> {t('logout')}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
