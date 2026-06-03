import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Word-by-word reveal for romantic paragraphs.
 */
export default function TypingText({ text, className = '', wordDelay = 80 }) {
  const words = text.split(/\s+/);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= words.length) return undefined;
    const t = setTimeout(() => setVisibleCount((c) => c + 1), wordDelay);
    return () => clearTimeout(t);
  }, [visibleCount, words.length, wordDelay]);

  return (
    <p className={`typing-text ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 8 }}
          animate={i < visibleCount ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.35 }}
          className="typing-text__word"
        >
          {word}{' '}
        </motion.span>
      ))}
    </p>
  );
}
