import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

function BadgesDisplay({ badges }) {
  const { t } = useLanguage();
  
  if (!badges || badges.length === 0) {
    return (
      <div className="empty-badges">
        <p>{t('noBadges')}</p>
      </div>
    );
  }

  const getRarityClass = (rarity) => {
    return `badge-${rarity}`;
  };

  return (
    <div className="badges-grid">
      {badges.map((badge, index) => (
        <motion.div
          key={badge._id}
          className={`badge-card ${getRarityClass(badge.rarity)}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05, rotate: 5 }}
        >
          <div className="badge-icon" style={{ fontSize: '2.5rem' }}>
            {badge.icon}
          </div>
          <h4 className="badge-title">{badge.title}</h4>
          <p className="badge-description">{badge.description}</p>
          <span className="badge-rarity">{t(badge.rarity)}</span>
        </motion.div>
      ))}
    </div>
  );
}

export default BadgesDisplay;
