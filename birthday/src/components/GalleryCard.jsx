import { motion } from 'framer-motion';
import LazyImage from './LazyImage';
import { getCategoryMeta } from '../data/photos';

const itemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function GalleryCard({ photo, index, onOpen }) {
  const meta = getCategoryMeta(photo.category);
  const layout = photo.layout || 'square';

  return (
    <motion.article
      className={`gallery-card gallery-card--${layout}`}
      variants={itemVariants}
      layout
    >
      <button
        type="button"
        className="gallery-card__trigger"
        onClick={() => onOpen(photo.id)}
        aria-label={`Open photo: ${photo.caption}`}
      >
        <div className="gallery-card__polaroid">
          <LazyImage src={photo.src} alt={photo.alt} className="gallery-card__media" />
          <div className="gallery-card__shine" aria-hidden="true" />
          <div className="gallery-card__overlay">
            <span className="gallery-card__zoom" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3-3" />
                <path d="M11 8v6M8 11h6" />
              </svg>
            </span>
            <p className="gallery-card__overlay-caption">{photo.caption}</p>
          </div>
          {photo.featured && (
            <span className="gallery-card__badge" aria-hidden="true">
              ♥ Favorite
            </span>
          )}
        </div>
        <div className="gallery-card__meta">
          <span className="gallery-card__tag">
            {meta?.icon} {meta?.label}
          </span>
          <span className="gallery-card__index">{String(index + 1).padStart(2, '0')}</span>
        </div>
      </button>
      <p className="gallery-card__caption">{photo.caption}</p>
    </motion.article>
  );
}
