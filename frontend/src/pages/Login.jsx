import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { login } from '../utils/api';
import { FaMoon, FaEnvelope, FaLock } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function Login({ setUser }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await login(formData);
      setUser(user);
      toast.success(`${t('loginSuccess')}, ${user.name}! 😴`);
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || t('loginFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="auth-page">
      <motion.div 
        className="auth-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="auth-header">
          <FaMoon className="auth-icon" />
          <h1>{t('brandName')}</h1>
          <p>{t('tagline')}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h2>{t('welcomeBackTitle')}</h2>
          
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder={t('email')}
              value={formData.email}
              onChange={handleChange}
              required
              className="auth-input"
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder={t('password')}
              value={formData.password}
              onChange={handleChange}
              required
              className="auth-input"
            />
          </div>

          <button 
            type="submit" 
            className="auth-button"
            disabled={loading}
          >
            {loading ? t('loggingIn') : t('login')}
          </button>

          <p className="auth-link">
            {t('noAccount')} <Link to="/register">{t('registerHere')}</Link>
          </p>
        </form>

        <div className="auth-footer">
          <p>{t('loginQuote')}</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', opacity: 0.7 }}>
            {t('mattressAd')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
