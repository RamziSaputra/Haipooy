import { useState, useCallback } from 'react';
import PetalsBackground from './components/PetalsBackground';
import IntroScreen from './components/IntroScreen';
import HeroSection from './components/HeroSection';
import LetterSection from './components/LetterSection';
import CardsSection from './components/CardsSection';
import GardenSection from './components/GardenSection';
import GallerySection from './components/GallerySection';
import FooterSection from './components/FooterSection';
import MusicPlayer from './components/MusicPlayer';

function App() {
  const [giftOpened, setGiftOpened] = useState(false);

  const handleGiftOpen = useCallback(() => {
    setGiftOpened(true);
    document.body.style.overflow = 'auto';
  }, []);

  // Prevent scroll before gift is opened
  if (!giftOpened) {
    document.body.style.overflow = 'hidden';
  }

  return (
    <>
      <PetalsBackground />
      <IntroScreen onOpen={handleGiftOpen} />

      <div className={`main-content${giftOpened ? ' visible' : ''}`}>
        <HeroSection />
        <div className="section-divider"></div>
        <LetterSection />
        <div className="section-divider"></div>
        <CardsSection />
        <div className="section-divider"></div>
        <GardenSection />
        <div className="section-divider"></div>
        <GallerySection />
        <div className="section-divider"></div>
        <FooterSection />
      </div>

      <MusicPlayer visible={giftOpened} />
    </>
  );
}

export default App;
