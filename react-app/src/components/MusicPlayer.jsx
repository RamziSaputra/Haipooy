import { useEffect, useRef, useState } from 'react'
import { Icon } from './Ornaments'

function clock(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

export default function MusicPlayer() {
  const audio = useRef(null)
  const player = useRef(null)
  const settings = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [started, setStarted] = useState(false)
  const [error, setError] = useState(false)
  const [duration, setDuration] = useState(0)
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (!expanded) return
    function outside(event) {
      if (!player.current.contains(event.target)) setExpanded(false)
    }
    function dismiss(event) {
      if (event.key === 'Escape') {
        setExpanded(false)
        settings.current.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', dismiss)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', dismiss)
    }
  }, [expanded])

  async function toggle() {
    const song = audio.current
    if (!song.paused) {
      song.pause()
      return
    }
    setError(false)
    try {
      if (song.error) song.load()
      await song.play()
      setStarted(true)
    } catch (err) {
      if (err.name !== 'AbortError') setError(true)
    }
  }

  return (
    <div className="player" ref={player}>
      <audio ref={audio} src="./Asset/The Lantis - Bunga Maaf (Visualizer).mp3" preload="none"
        loop onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
        onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
      />
      <div className="music-controls">
        <button type="button" className="toggle-music" onClick={toggle}>
          <Icon name={playing ? 'pause' : 'music'} />
          {playing ? 'Jeda Musik' : 'Putar Musik'}
        </button>
        {started && (
          <button type="button" ref={settings} className="music-options" aria-expanded={expanded}
            aria-label="Atur posisi lagu" onClick={() => setExpanded(!expanded)}>
            <Icon name="adjust" />
          </button>
        )}
      </div>
      {expanded && (
        <div className="music-detail">
          <strong>Bunga Maaf</strong>
          <span>The Lantis</span>
          <input aria-label="Posisi lagu" type="range" min="0" max={duration || 0} step="0.1"
            value={time} aria-valuetext={clock(time)}
            onChange={e => {
              const next = e.target.valueAsNumber
              audio.current.currentTime = next
              setTime(next)
            }} />
          <div className="times"><span>{clock(time)}</span><span>{clock(duration)}</span></div>
        </div>
      )}
      {error && <p className="music-detail" role="alert">Lagu belum bisa diputar. Coba lagi, ya.</p>}
    </div>
  )
}
