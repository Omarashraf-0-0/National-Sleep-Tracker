import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { addSleepLog } from '../utils/api';
import { useLanguage } from '../contexts/LanguageContext';

function SleepForm({ onSuccess }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    sleepTime: '',
    wakeTime: '',
    quality: 'okay',
    mood: '😐',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const moods = ['😫', '😴', '😐', '🙂', '😊', '🤩'];
  const qualities = ['terrible', 'poor', 'okay', 'good', 'excellent'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addSleepLog(formData);
      toast.success(t('sleepLogged'));
      setFormData({
        sleepTime: '',
        wakeTime: '',
        quality: 'okay',
        mood: '😐',
        notes: ''
      });
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || t('failedToLoad'));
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
    <motion.div 
      className="sleep-form-container"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <form onSubmit={handleSubmit} className="sleep-form">
        <h2>{t('logYourSleep')}</h2>
        
        <div className="form-row">
          <div className="form-group">
            <label>{t('whenSleep')}</label>
            <input
              type="datetime-local"
              name="sleepTime"
              value={formData.sleepTime}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>{t('whenWake')}</label>
            <input
              type="datetime-local"
              name="wakeTime"
              value={formData.wakeTime}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>
        </div>

        <div className="form-group">
          <label>{t('sleepQuality')}</label>
          <div className="quality-buttons">
            {qualities.map((q) => (
              <button
                key={q}
                type="button"
                className={`quality-btn ${formData.quality === q ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, quality: q })}
              >
                {t(q)}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>{t('howFeel')}</label>
          <div className="mood-buttons">
            {moods.map((m) => (
              <button
                key={m}
                type="button"
                className={`mood-btn ${formData.mood === m ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, mood: m })}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>{t('notes')}</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder={t('notesPlaceholder')}
            maxLength="200"
            rows="3"
            className="form-input"
          />
        </div>

        <button 
          type="submit" 
          className="btn-submit"
          disabled={loading}
        >
          {loading ? t('logging') : t('logSleepBtn')}
        </button>
      </form>
    </motion.div>
  );
}

export default SleepForm;
