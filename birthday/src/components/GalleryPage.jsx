import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import PhotoGallery from './PhotoGallery';
import Footer from './Footer';

/** Optional dedicated gallery route — same gallery component, full focus. */
export default function GalleryPage() {
  return (
    <main className="gallery-page">
      <Navbar />
      <p className="gallery-page__back">
        <Link to="/">← Back to surprise</Link>
      </p>
      <PhotoGallery />
      <Footer />
    </main>
  );
}
