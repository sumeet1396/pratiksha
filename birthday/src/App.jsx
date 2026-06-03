import { lazy, Suspense, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MusicProvider } from './context/MusicContext';
import MusicToggle from './components/MusicToggle';
import Landing from './components/Landing';
import MainExperience from './components/MainExperience';

const GalleryPage = lazy(() => import('./components/GalleryPage'));

function AppRoutes() {
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <MusicToggle />
      {!revealed ? (
        <Landing onReveal={() => setRevealed(true)} />
      ) : (
        <Suspense fallback={<div className="page-loader" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<MainExperience />} />
            <Route path="/gallery" element={<GalleryPage />} />
          </Routes>
        </Suspense>
      )}
    </>
  );
}

function App() {
  return (
    <div className="app">
      <MusicProvider>
        <AppRoutes />
      </MusicProvider>
    </div>
  );
}

export default App;
