import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useConfetti } from '../hooks/useConfetti';
import VirtualCake from './VirtualCake';

function CountUp({ target, active }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let frame;
    let current = 0;
    const step = () => {
      current += 1;
      setN(current);
      if (current < target) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return <span aria-label={`${target} years`}>{n}</span>;
}

export default function InteractiveSection() {
  const { ref, inView } = useScrollAnimation();
  const { burst, containerRef } = useConfetti();

  return (
    <section id="fun" className="section fun" ref={ref} aria-labelledby="fun-heading">
      <div ref={containerRef} className="confetti-container" aria-hidden="true" />
      <div className="section__inner">
        <motion.h2
          id="fun-heading"
          className="section__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Let&apos;s Celebrate!
        </motion.h2>

        <motion.div
          className="fun__grid"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <VirtualCake onAllBlown={() => burst(80)} />

          <div className="fun__actions">
            <motion.button
              type="button"
              className="fun__btn fun__btn--primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => burst(100, e.currentTarget)}
              aria-label="Celebrate with confetti"
            >
              🎉 Shower Confetti
            </motion.button>
            <motion.button
              type="button"
              className="fun__btn fun__btn--gold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => burst(60, e.currentTarget)}
              aria-label="Make a wish"
            >
              ✨ Make a Wish
            </motion.button>
          </div>

          <div className="fun__counter">
            <span className="fun__counter-label">Celebrating</span>
            <motion.span
              className="fun__counter-number"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
            >
              <CountUp target={26} active={inView} />
            </motion.span>
            <span className="fun__counter-label">amazing years of you</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
