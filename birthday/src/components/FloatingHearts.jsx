import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HEART_CHARS = ['♥', '❤', '💕', '💗'];

function randomHeart() {
  return {
    id: crypto.randomUUID(),
    x: Math.random() * 100,
    char: HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)],
    size: 12 + Math.random() * 18,
    duration: 4 + Math.random() * 4,
    delay: Math.random() * 2,
  };
}

/**
 * Ambient floating hearts + burst on click/tap.
 */
export default function FloatingHearts({ interactive = true }) {
  const [hearts, setHearts] = useState(() =>
    Array.from({ length: 12 }, () => randomHeart())
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [...prev.slice(-20), randomHeart()]);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const spawnBurst = useCallback((e) => {
    if (!interactive) return;
    const count = 6;
    const batch = Array.from({ length: count }, () => ({
      ...randomHeart(),
      x: (e.clientX / window.innerWidth) * 100,
      id: crypto.randomUUID(),
      duration: 2.5 + Math.random() * 2,
    }));
    setHearts((prev) => [...prev, ...batch]);
  }, [interactive]);

  useEffect(() => {
    if (!interactive) return undefined;
    window.addEventListener('click', spawnBurst);
    return () => window.removeEventListener('click', spawnBurst);
  }, [interactive, spawnBurst]);

  return (
    <div className="floating-hearts" aria-hidden="true">
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className="floating-heart"
            initial={{ opacity: 0, y: '100vh', x: `${h.x}vw` }}
            animate={{ opacity: [0, 0.85, 0], y: '-10vh' }}
            exit={{ opacity: 0 }}
            transition={{ duration: h.duration, delay: h.delay, ease: 'easeOut' }}
            style={{ fontSize: h.size, left: `${h.x}%` }}
          >
            {h.char}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
