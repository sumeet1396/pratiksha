import { motion } from 'framer-motion';
import { WHY_I_LOVE_YOU } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import TypingText from './TypingText';

export default function WhyILoveYou() {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="why" className="section why" ref={ref} aria-labelledby="why-heading">
      <div className="section__inner">
        <motion.h2
          id="why-heading"
          className="section__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Why I Love You
        </motion.h2>

        <motion.div
          className="why__card"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="why__decor" aria-hidden="true">
            <span>🌸</span>
            <span>♥</span>
            <span>🌸</span>
          </div>
          {inView ? (
            <TypingText text={WHY_I_LOVE_YOU} className="why__text" wordDelay={65} />
          ) : (
            <p className="why__text why__text--placeholder" aria-hidden="true">
              {WHY_I_LOVE_YOU.slice(0, 80)}…
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
