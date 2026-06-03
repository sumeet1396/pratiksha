import { useState } from 'react';
import { motion } from 'framer-motion';
import { BIRTHDAY_MESSAGE } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function BirthdayMessage() {
  const { ref, inView } = useScrollAnimation();
  const [opened, setOpened] = useState(false);

  return (
    <section id="letter" className="section letter" ref={ref} aria-labelledby="letter-heading">
      <div className="section__inner">
        <motion.h2
          id="letter-heading"
          className="section__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          A Letter For You
        </motion.h2>

        <div className="letter__wrapper">
          {!opened ? (
            <motion.button
              type="button"
              className="letter__envelope-btn"
              onClick={() => setOpened(true)}
              whileHover={{ scale: 1.03 }}
              aria-label="Open your birthday letter"
            >
              <span className="letter-envelope" aria-hidden="true">
                <span className="letter-envelope__flap" />
                <span className="letter-envelope__body">💌</span>
              </span>
              <span>Tap to open your letter</span>
            </motion.button>
          ) : (
            <motion.div
              className="letter__frame"
              initial={{ opacity: 0, rotateX: -15, y: 20 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            >
              <div className="letter__border" aria-hidden="true" />
              <div className="letter__content">
                {BIRTHDAY_MESSAGE.split('\n\n').map((para, i) => (
                  <p key={i} className="letter__handwriting">
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
