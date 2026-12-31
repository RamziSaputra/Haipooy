import { useEffect, useRef, useState } from 'react'
import IntroScreen from './components/IntroScreen'
import LetterSection from './components/LetterSection'
import CardsSection from './components/CardsSection'
import GardenSection from './components/GardenSection'
import GallerySection from './components/GallerySection'
import FooterSection from './components/FooterSection'
import MusicPlayer from './components/MusicPlayer'
import PetalsBackground from './components/PetalsBackground'
import { Heart, Icon } from './components/Ornaments'
import useScrollAnimation from './hooks/useScrollAnimation'

function Letter({ ready, onClose }) {
  const reader = useScrollAnimation()
  useEffect(() => {
    if (ready) reader.current?.focus({ preventScroll: true })
  }, [ready, reader])

  return (
    <main className="reader" ref={reader} tabIndex={-1} inert={!ready}>
      <LetterSection />
      <CardsSection />
      <GardenSection />
      <GallerySection />
      <FooterSection onClose={onClose} />
    </main>
  )
}

export default function App() {
  const [phase, setPhase] = useState('cover')
  const reading = phase === 'reading'
  const coverButton = useRef(null)
  const closing = useRef(false)

  function closeLetter() {
    closing.current = true
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
    window.scrollTo({ top: 0, behavior: 'instant' })
    setPhase('cover')
  }

  useEffect(() => {
    if (phase === 'cover' && closing.current) {
      coverButton.current?.focus({ preventScroll: true })
      closing.current = false
    }
  }, [phase])

  return (
    <div className={'story ' + phase}>
      <div className="landscape" aria-hidden="true" />
      <PetalsBackground />
      <header className="masthead">
        {reading ? (
          <>
            <button type="button" className="close-letter" onClick={closeLetter}>
              <Icon name="mail" /> Tutup Surat
            </button>
            <nav aria-label="Bagian surat">
              <a href="#surat">Surat</a>
              <a href="#tentangmu">Tentangmu</a>
              <a href="#taman">Taman</a>
              <a href="#album">Album</a>
            </nav>
          </>
        ) : (
          <div className="wordmark"><Heart />Bunga Maaf</div>
        )}
        <MusicPlayer />
      </header>
      {!reading && (
        <IntroScreen
          buttonRef={coverButton}
          opening={phase === 'opening'}
          onOpen={() => {
            window.scrollTo({ top: 0, behavior: 'instant' })
            setPhase(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reading' : 'opening')
          }}
          onFinish={() => setPhase('reading')}
        />
      )}
      {phase !== 'cover' && <Letter ready={reading} onClose={closeLetter} />}
    </div>
  )
}
