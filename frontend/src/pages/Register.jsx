import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { register } from '../utils/api';
import { FaMoon, FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function Register({ setUser }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error(t('passwordMismatch'));
      return;
    }

    if (formData.password.length < 6) {
      toast.error(t('passwordTooShort'));
      return;
    }

    setLoading(true);

    try {
      const user = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      setUser(user);
      toast.success(`${t('registerSuccess')}, ${user.name}! 🎉`);
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || t('registerFailed'));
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
          <p>{t('joinRevolution')}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h2>{t('createAccount')}</h2>
          
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="name"
              placeholder={t('fullName')}
              value={formData.name}
              onChange={handleChange}
              required
              className="auth-input"
            />
          </div>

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
              placeholder={t('passwordMin')}
              value={formData.password}
              onChange={handleChange}
              required
              className="auth-input"
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="confirmPassword"
              placeholder={t('confirmPassword')}
              value={formData.confirmPassword}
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
            {loading ? t('registering') : t('register')}
          </button>

          <p className="auth-link">
            {t('haveAccount')} <Link to="/login">{t('loginHere')}</Link>
          </p>
        </form>

        <div className="auth-footer">
          <p>{t('registerQuote')}</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', opacity: 0.7 }}>
            {t('mattressAd')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Register;
