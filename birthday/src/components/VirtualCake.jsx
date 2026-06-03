import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConfetti } from '../hooks/useConfetti';

const CANDLE_COUNT = 5;

function Candle({ lit, onBlow }) {
  return (
    <button
      type="button"
      className={`cake-candle ${lit ? 'cake-candle--lit' : 'cake-candle--out'}`}
      onClick={onBlow}
      disabled={!lit}
      aria-label={lit ? 'Blow out this candle' : 'Candle is out'}
    >
      <span className="cake-candle__flame" aria-hidden="true" />
      <span className="cake-candle__stick" aria-hidden="true" />
    </button>
  );
}

export default function VirtualCake({ onAllBlown }) {
  const [lit, setLit] = useState(() => Array(CANDLE_COUNT).fill(true));
  const [wishMade, setWishMade] = useState(false);
  const { burst } = useConfetti();

  const blow = (index) => {
    setLit((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((c) => !c)) {
        setTimeout(() => {
          burst(120);
          setWishMade(true);
          onAllBlown?.();
        }, 400);
      }
      return next;
    });
  };

  return (
    <div className="virtual-cake" aria-label="Birthday cake with candles">
      <div className="virtual-cake__candles">
        {lit.map((isLit, i) => (
          <Candle key={i} lit={isLit} onBlow={() => blow(i)} />
        ))}
      </div>
      <div className="virtual-cake__cake" aria-hidden="true">
        <div className="virtual-cake__frosting" />
        <div className="virtual-cake__layer virtual-cake__layer--top" />
        <div className="virtual-cake__layer virtual-cake__layer--mid" />
        <div className="virtual-cake__layer virtual-cake__layer--base" />
      </div>
      <p className="virtual-cake__hint">Tap each candle to blow it out</p>
      <AnimatePresence>
        {wishMade && (
          <motion.p
            className="virtual-cake__wish"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            aria-live="polite"
          >
            ✨ Make a Wish! ✨
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
