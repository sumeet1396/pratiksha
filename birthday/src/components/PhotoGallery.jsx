import { useMemo, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { PHOTOS, PHOTO_CATEGORIES } from '../data/photos';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import GalleryCard from './GalleryCard';
import GallerySpotlight from './GallerySpotlight';
import Lightbox from './Lightbox';
import '../styles/gallery.css';

const gridVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

export default function PhotoGallery() {
  const { ref, inView } = useScrollAnimation();
  const [category, setCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(() => {
    if (category === 'all') return PHOTOS;
    return PHOTOS.filter((p) => p.category === category);
  }, [category]);

  const spotlightPhoto = useMemo(() => {
    const featured = filtered.find((p) => p.featured);
    return featured || filtered[0];
  }, [filtered]);

  const gridPhotos = useMemo(() => {
    if (!spotlightPhoto) return filtered;
    return filtered.filter((p) => p.id !== spotlightPhoto.id);
  }, [filtered, spotlightPhoto]);

  const openLightbox = (id) => {
    const idx = filtered.findIndex((p) => p.id === id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const closeLightbox = () => setLightboxIndex(null);
  const goPrev = () =>
    setLightboxIndex((i) => (i <= 0 ? filtered.length - 1 : i - 1));
  const goNext = () =>
    setLightboxIndex((i) => (i >= filtered.length - 1 ? 0 : i + 1));

  return (
    <section
      id="gallery"
      className="section gallery-section"
      ref={ref}
      aria-labelledby="gallery-heading"
    >
      <div className="gallery-section__bg" aria-hidden="true" />
      <div className="gallery-section__film" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="section__inner gallery-section__inner">
        <motion.header
          className="gallery-section__header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="gallery-section__eyebrow">Every smile, every dance, every moment</p>
          <h2 id="gallery-heading" className="gallery-section__title">
            Our Beautiful Memories
          </h2>
          <p className="gallery-section__subtitle">
            {filtered.length} precious {filtered.length === 1 ? 'memory' : 'memories'} — tap any photo
            to relive it
          </p>
        </motion.header>

        <div className="gallery-section__filters" role="tablist" aria-label="Photo categories">
          <LayoutGroup>
            {PHOTO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={`gallery-filter ${category === cat.id ? 'gallery-filter--active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {category === cat.id && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    className="gallery-filter__pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="gallery-filter__label">
                  <span aria-hidden="true">{cat.icon}</span> {cat.label}
                </span>
              </button>
            ))}
          </LayoutGroup>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            <GallerySpotlight photo={spotlightPhoto} onOpen={openLightbox} />

            <motion.div
              className="gallery-masonry"
              variants={gridVariants}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
            >
              {gridPhotos.map((photo, index) => (
                <GalleryCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onOpen={openLightbox}
                />
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={filtered}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
