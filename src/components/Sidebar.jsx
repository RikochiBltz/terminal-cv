import { motion } from 'framer-motion';
import photo from '../photo.png';
import { profile } from '../data/profile';
import { useLang } from '../hooks/useLang';

// ═══════════════════════════════════════════════════
//  Sidebar — Photo + Static Info Panel
// ═══════════════════════════════════════════════════

const fadeUp = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
};

export default function Sidebar() {
  const { lang, t, toggleLang } = useLang();

  return (
    <motion.aside
      className="sidebar"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Language Toggle */}
      <motion.button
        className="lang-toggle"
        onClick={toggleLang}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title={lang === 'en' ? 'Passer en Français' : 'Switch to English'}
      >
        <span className={`lang-option ${lang === 'en' ? 'lang-active' : ''}`}>EN</span>
        <span className="lang-sep">/</span>
        <span className={`lang-option ${lang === 'fr' ? 'lang-active' : ''}`}>FR</span>
      </motion.button>

      {/* Photo */}
      <motion.div
        className="sidebar-photo-wrapper"
        {...fadeUp}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <img src={photo} alt={profile.name} className="sidebar-photo" />
        <div className="sidebar-photo-glow" />
      </motion.div>

      {/* Name & Title */}
      <motion.div
        className="sidebar-identity"
        {...fadeUp}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h1 className="sidebar-name">{profile.name}</h1>
        <p className="sidebar-title">{t.title}</p>
      </motion.div>

      {/* Divider */}
      <div className="sidebar-divider" />

      {/* Info Items */}
      <motion.div
        className="sidebar-info"
        {...fadeUp}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="sidebar-info-item">
          <span className="sidebar-icon">📍</span>
          <span>{profile.location}</span>
        </div>

        {profile.emails.map((email, i) => (
          <div key={i} className="sidebar-info-item">
            <span className="sidebar-icon">📧</span>
            <a href={`mailto:${email}`} className="sidebar-link">{email}</a>
          </div>
        ))}

        <div className="sidebar-info-item">
          <span className="sidebar-icon">🐙</span>
          <a href={profile.github} target="_blank" rel="noreferrer" className="sidebar-link">
            GitHub
          </a>
        </div>

        <div className="sidebar-info-item">
          <span className="sidebar-icon">💼</span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="sidebar-link">
            LinkedIn
          </a>
        </div>
      </motion.div>

      {/* Divider */}
      <div className="sidebar-divider" />

      {/* Download CV */}
      <motion.a
        href="/resume.pdf"
        download
        className="sidebar-download"
        {...fadeUp}
        transition={{ delay: 0.35, duration: 0.5 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {t.downloadCV}
      </motion.a>

      {/* Status */}
      <motion.div
        className="sidebar-status"
        {...fadeUp}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <div className="sidebar-status-dot" />
        <span>{t.availableForOpportunities}</span>
      </motion.div>

      {/* Quick Bio */}
      <motion.div
        className="sidebar-bio"
        {...fadeUp}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        {t.bio.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </motion.div>

      {/* Footer */}
      <div className="sidebar-footer">
        <span className="sidebar-hint">{t.sidebarHint} <span className="sidebar-cmd">help</span> {t.sidebarHintSuffix}</span>
      </div>
    </motion.aside>
  );
}
