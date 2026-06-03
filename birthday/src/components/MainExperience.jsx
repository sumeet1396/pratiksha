import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import FloatingHearts from './FloatingHearts';
import WhyILoveYou from './WhyILoveYou';
import PhotoGallery from './PhotoGallery';
import BirthdayMessage from './BirthdayMessage';
import InteractiveSection from './InteractiveSection';
import Footer from './Footer';
import { useConfetti } from '../hooks/useConfetti';
import { SITE } from '../data/content';

/**
 * Main single-page experience after envelope reveal.
 */
export default function MainExperience() {
  const { burst } = useConfetti();

  useEffect(() => {
    const t = setTimeout(() => burst(40), 300);
    return () => clearTimeout(t);
  }, [burst]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return undefined;
    const t = setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.main
      className="main-experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <FloatingHearts interactive />
      <Navbar />

      <section className="hero-mini" aria-label="Birthday greeting">
        <div className="hero-mini__sparkles" aria-hidden="true" />
        <motion.div
          className="hero-mini__content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="hero-mini__badge">For my Boki ♥</p>
          <h1 className="hero-mini__title">
            Happy {SITE.age}th Birthday, {SITE.name}!
          </h1>
          <p className="hero-mini__date">{SITE.birthdayDate}</p>
          <a href="#gallery" className="hero-mini__cta">
            See our memories ↓
          </a>
        </motion.div>
      </section>

      <WhyILoveYou />
      <PhotoGallery />
      <BirthdayMessage />
      <InteractiveSection />
      <Footer />
    </motion.main>
  );
}
