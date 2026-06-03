import { useCallback, useRef } from 'react';

const PALETTE = ['#FFB6C1', '#FF69B4', '#9370DB', '#BA55D3', '#FFD700', '#FFC0CB', '#DAA520'];

/**
 * Spawns DOM confetti particles; cleans up after animation.
 */
export function useConfetti() {
  const containerRef = useRef(null);

  const burst = useCallback((count = 80, origin = null) => {
    const container = containerRef.current || document.body;
    const rect = origin?.getBoundingClientRect?.();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.setAttribute('aria-hidden', 'true');
      piece.style.left = `${cx}px`;
      piece.style.top = `${cy}px`;
      piece.style.backgroundColor = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      piece.style.setProperty('--tx', `${(Math.random() - 0.5) * 400}px`);
      piece.style.setProperty('--ty', `${-80 - Math.random() * 320}px`);
      piece.style.setProperty('--rot', `${Math.random() * 720}deg`);
      piece.style.animationDuration = `${1.2 + Math.random() * 1.2}s`;
      piece.style.width = `${6 + Math.random() * 8}px`;
      piece.style.height = `${6 + Math.random() * 6}px`;
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 2500);
    }
  }, []);

  return { containerRef, burst };
}
