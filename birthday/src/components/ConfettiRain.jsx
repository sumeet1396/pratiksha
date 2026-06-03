import { useEffect } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#FFB6C1', '#FF69B4', '#9370DB', '#FFD700', '#BA55D3', '#FFC0CB'];

/**
 * Gentle falling confetti on hero / reveal.
 */
export default function ConfettiRain({ count = 40, active = true }) {
  if (!active) return null;

  const pieces = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 4 + Math.random() * 4,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 6 + Math.random() * 6,
  }));

  return (
    <div className="confetti-rain" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="confetti-rain-piece"
          style={{
            left: `${p.x}%`,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
          }}
          initial={{ y: '-10vh', opacity: 0, rotate: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0], rotate: 360 }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
