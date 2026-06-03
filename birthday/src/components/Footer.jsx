import { motion } from 'framer-motion';
import { SITE } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <motion.p
        className="footer__message"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        aria-hidden="true"
      >
        ♥
      </motion.p>
      <p className="footer__text">
        Made with <span aria-label="love">❤️</span> by {SITE.madeBy}
      </p>
      <p className="footer__date">{SITE.birthdayDate}</p>
    </footer>
  );
}
