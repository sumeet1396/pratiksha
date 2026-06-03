import { useEffect, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCategoryMeta } from '../data/photos';

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -120 : 120, opacity: 0 }),
};

export default function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const [direction, setDirection] = useState(0);
  const photo = photos[index];
  const meta = photo ? getCategoryMeta(photo.category) : null;

  const navigate = useCallback(
    (dir, fn) => {
      setDirection(dir);
      fn();
    },
    []
  );

  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') navigate(-1, onPrev);
      if (e.key === 'ArrowRight') navigate(1, onNext);
    },
    [onClose, onPrev, onNext, navigate]
  );

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [handleKey]);

  let touchStartX = 0;

  const onTouchStart = (e) => {
    touchStartX = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 60) navigate(-1, onPrev);
    if (diff < -60) navigate(1, onNext);
  };

  if (!photo) return null;

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="lightbox__backdrop" aria-hidden="true" />

      <motion.div
        className="lightbox__content"
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          ×
        </button>

        <div className="lightbox__stage">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              className="lightbox__img"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </div>

        <div className="lightbox__footer">
          {meta && (
            <span className="lightbox__tag">
              {meta.icon} {meta.label}
            </span>
          )}
          <p className="lightbox__caption">{photo.caption}</p>
          <div className="lightbox__nav">
            <button
              type="button"
              className="lightbox__arrow"
              onClick={() => navigate(-1, onPrev)}
              aria-label="Previous photo"
            >
              ‹
            </button>
            <div className="lightbox__dots" aria-hidden="true">
              {photos.map((p, i) => (
                <span
                  key={p.id}
                  className={`lightbox__dot ${i === index ? 'lightbox__dot--active' : ''}`}
                />
              ))}
            </div>
            <span className="lightbox__count" aria-live="polite">
              {index + 1} / {photos.length}
            </span>
            <button
              type="button"
              className="lightbox__arrow"
              onClick={() => navigate(1, onNext)}
              aria-label="Next photo"
            >
              ›
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
