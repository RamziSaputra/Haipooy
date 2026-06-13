import { useState, useEffect, useCallback } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const galleryImages = [
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.37.jpeg', text: 'you' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.38.jpeg', text: 'are' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.38 (1).jpeg', text: 'so' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.38 (2).jpeg', text: 'beautiful' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.38 (3).jpeg', text: '💖', span2: true },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.39.jpeg', text: 'my' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.39 (1).jpeg', text: 'heart' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.39 (2).jpeg', text: 'and' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.40.jpeg', text: 'soul' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.40 (1).jpeg', text: 'forever' },
  { src: '/Asset/WhatsApp Image 2026-06-12 at 22.13.40 (2).jpeg', text: 'yours 🌹', span2: true },
];

export default function GallerySection() {
  const sectionRef = useScrollAnimation();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback((e) => {
    if (e.target.classList.contains('lightbox-nav') || e.target.classList.contains('lightbox-close')) {
      if (e.target.classList.contains('lightbox-close')) {
        setLightboxOpen(false);
        document.body.style.overflow = 'auto';
      }
      return;
    }
    if (e.target.tagName === 'IMG') return;
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  }, []);

  const navigate = useCallback((e, direction) => {
    e.stopPropagation();
    setCurrentIndex((prev) => {
      let next = prev + direction;
      if (next < 0) next = galleryImages.length - 1;
      if (next >= galleryImages.length) next = 0;
      return next;
    });
  }, []);

  useEffect(() => {
    const handleKeydown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        document.body.style.overflow = 'auto';
      }
      if (e.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      if (e.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [lightboxOpen]);

  return (
    <>
      <section className="gallery-section" id="gallery" ref={sectionRef}>
        <span className="section-label animate-on-scroll">captured in time</span>
        <h2 className="section-heading animate-on-scroll stagger-1">
          Your Beautiful Pictures
        </h2>
        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`gallery-card${img.span2 ? ' span-2' : ''} animate-on-scroll stagger-${(i % 6) + 1}`}
              onClick={() => openLightbox(i)}
            >
              <img src={img.src} alt="Precious moment" loading="lazy" />
              <div className="gallery-overlay">
                <span className="overlay-text">{img.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <div
        className={`lightbox-overlay${lightboxOpen ? ' active' : ''}`}
        onClick={closeLightbox}
      >
        <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">✕</button>
        <button className="lightbox-nav prev" onClick={(e) => navigate(e, -1)} aria-label="Previous">❮</button>
        <img src={galleryImages[currentIndex]?.src} alt="Full size photo" />
        <button className="lightbox-nav next" onClick={(e) => navigate(e, 1)} aria-label="Next">❯</button>
        <div className="lightbox-counter">{currentIndex + 1} / {galleryImages.length}</div>
      </div>
    </>
  );
}
