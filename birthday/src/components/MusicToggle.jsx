import { useMusic } from '../context/MusicContext';

/**
 * Floating music on/off — stays visible across landing and main content.
 */
export default function MusicToggle({ className = '' }) {
  const { playing, available, toggle } = useMusic();

  if (!available) return null;

  return (
    <div className={`music-toggle music-toggle--floating ${className}`.trim()}>
      <button
        type="button"
        className={`music-toggle__btn ${playing ? 'music-toggle__btn--on' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          toggle();
        }}
        aria-label={playing ? 'Turn music off' : 'Turn music on'}
        aria-pressed={playing}
      >
        <span className="music-toggle__icon" aria-hidden="true">
          {playing ? '🔊' : '🔇'}
        </span>
        <span className="music-toggle__label">{playing ? 'Music On' : 'Music Off'}</span>
      </button>
    </div>
  );
}
