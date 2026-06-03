import { useState } from 'react';

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500'%3E%3Crect fill='%23FFE4EC' width='400' height='500'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23FF69B4' font-family='sans-serif' font-size='24'%3E♥%3C/text%3E%3C/svg%3E";

/**
 * Lazy-loaded image — natural aspect ratio (no forced crop).
 */
export default function LazyImage({ src, alt, className = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`lazy-image ${loaded ? 'lazy-image--loaded' : ''} ${className}`}>
      {!loaded && !error && <span className="lazy-image__skeleton" aria-hidden="true" />}
      <img
        src={error ? PLACEHOLDER : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
        className="lazy-image__img"
      />
    </div>
  );
}
