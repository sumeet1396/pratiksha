import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SITE } from '../data/content';
import { useMusic } from '../context/MusicContext';
import ConfettiRain from './ConfettiRain';
import FloatingHearts from './FloatingHearts';
import { useConfetti } from '../hooks/useConfetti';

/**
 * Full-screen hero with envelope reveal — first screen users see.
 */
export default function Landing({ onReveal }) {
  const { burst } = useConfetti();
  const { unlockAudio } = useMusic();

  useEffect(() => {
    const t = setTimeout(() => burst(50), 600);
    return () => clearTimeout(t);
  }, [burst]);

  const handleOpen = () => {
    unlockAudio();
    burst(100);
    setTimeout(onReveal, 900);
  };

  return (
    <section className="landing" aria-label="Birthday welcome">
      <div className="landing__parallax" aria-hidden="true" />
      <ConfettiRain count={35} />
      <FloatingHearts interactive={false} />

      <motion.div
        className="landing__content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <p className="landing__date">{SITE.birthdayDate}</p>
        <h1 className="landing__title">
          Happy <span className="landing__age">{SITE.age}th</span> Birthday
          <br />
          <span className="landing__name">{SITE.name}!</span>
        </h1>
        <p className="landing__subtitle">A little surprise, just for you</p>

        <motion.button
          type="button"
          className="landing__open-btn"
          onClick={handleOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          aria-label="Click to open your birthday surprise"
        >
          <span className="envelope" aria-hidden="true">
            <span className="envelope__flap" />
            <span className="envelope__body" />
            <span className="envelope__heart">💌</span>
          </span>
          Click to Open
        </motion.button>
      </motion.div>
    </section>
  );
}
