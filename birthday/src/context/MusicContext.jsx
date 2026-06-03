import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

const MusicContext = createContext(null);

const MUSIC_SRC = '/music/romantic.mp3';
const STORAGE_KEY = 'birthday-music-enabled';

function readEnabledPreference() {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored === 'false') return false;
  } catch {
    /* ignore */
  }
  return true;
}

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const userDisabledRef = useRef(!readEnabledPreference());
  const [enabled, setEnabled] = useState(() => readEnabledPreference());
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const [needsUnlock, setNeedsUnlock] = useState(false);

  const persistEnabled = useCallback((value) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      /* ignore */
    }
  }, []);

  const syncPlayingState = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setPlaying(!audio.paused && enabled);
  }, [enabled]);

  const playMusic = useCallback(async (unmuted = true) => {
    const audio = audioRef.current;
    if (!audio || userDisabledRef.current) return false;

    try {
      audio.muted = !unmuted;
      await audio.play();
      setPlaying(true);
      setNeedsUnlock(!unmuted);
      if (unmuted) setNeedsUnlock(false);
      return true;
    } catch {
      if (unmuted) {
        try {
          audio.muted = true;
          await audio.play();
          setPlaying(true);
          setNeedsUnlock(true);
          return true;
        } catch {
          return false;
        }
      }
      return false;
    }
  }, []);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setPlaying(false);
  }, []);

  /** Try audible playback; falls back to muted until user interacts. */
  const startOnLoad = useCallback(async () => {
    if (userDisabledRef.current) return;
    await playMusic(true);
  }, [playMusic]);

  /** Call on any user gesture to unmute if we started muted. */
  const unlockAudio = useCallback(async () => {
    if (userDisabledRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.muted = false;
      if (audio.paused) await audio.play();
      setPlaying(true);
      setNeedsUnlock(false);
    } catch {
      /* still blocked */
    }
  }, []);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing && !audio.paused) {
      userDisabledRef.current = true;
      setEnabled(false);
      persistEnabled(false);
      pauseMusic();
      return;
    }

    userDisabledRef.current = false;
    setEnabled(true);
    persistEnabled(true);
    await playMusic(true);
  }, [playing, pauseMusic, persistEnabled, playMusic]);

  // Autoplay when the app loads
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onPlay = () => syncPlayingState();
    const onPause = () => syncPlayingState();
    const onEnded = () => setPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    startOnLoad();

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, [startOnLoad, syncPlayingState]);

  // First tap/click anywhere unlocks sound if browser required muted start
  useEffect(() => {
    if (!needsUnlock || !enabled) return undefined;

    const onInteract = () => {
      unlockAudio();
    };

    window.addEventListener('pointerdown', onInteract, { once: true });
    window.addEventListener('keydown', onInteract, { once: true });

    return () => {
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('keydown', onInteract);
    };
  }, [needsUnlock, enabled, unlockAudio]);

  const value = {
    playing: playing && enabled,
    enabled,
    available,
    needsUnlock,
    toggle,
    unlockAudio,
  };

  return (
    <MusicContext.Provider value={value}>
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
        playsInline
        onError={() => setAvailable(false)}
      />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useMusic must be used within MusicProvider');
  }
  return ctx;
}
