import { motion } from 'framer-motion';
import LazyImage from './LazyImage';

/**
 * Large featured memory at top of gallery.
 */
export default function GallerySpotlight({ photo, onOpen }) {
  if (!photo) return null;

  return (
    <motion.div
      className="gallery-spotlight"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <button
        type="button"
        className="gallery-spotlight__btn"
        onClick={() => onOpen(photo.id)}
        aria-label={`Featured memory: ${photo.caption}`}
      >
        <div className="gallery-spotlight__frame">
          <LazyImage src={photo.src} alt={photo.alt} />
          <div className="gallery-spotlight__glow" aria-hidden="true" />
        </div>
        <div className="gallery-spotlight__copy">
          <p className="gallery-spotlight__label">✨ Featured Memory</p>
          <h3 className="gallery-spotlight__title">{photo.caption}</h3>
          <p className="gallery-spotlight__hint">Tap to open full screen</p>
        </div>
      </button>
    </motion.div>
  );
}
