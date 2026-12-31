import { useState } from 'react'
import photos from '../photos'
import { Icon } from './Ornaments'

const notes = [
  ['Senyummu', 'Aku suka saat kamu tersenyum tipis, lalu matamu ikut tersenyum. Rasanya aku baru saja diajak berbagi rahasia kecil.', 0],
  ['Ketulusanmu', 'Kamu membuat orang merasa diterima, bahkan saat mereka kehabisan kata-kata. Aku pun merasakannya.', 4],
  ['Baik hatimu', 'Kamu memperhatikan hal-hal kecil yang sering luput dariku. Darimu aku belajar betapa hangat rasanya diingat.', 1],
  ['Tawamu', 'Kadang aku sudah lupa apa yang lucu. Tapi begitu teringat suara tawamu, aku ikut tertawa lagi.', 6],
  ['Keberanianmu', 'Aku kagum melihatmu terus mencoba, bahkan di hari-hari yang berat. Semoga kamu juga tahu kapan boleh beristirahat.', 3],
  ['Kamu, apa adanya', 'Saat sedang ramai bercerita, saat ingin diam, saat semua terasa biasa saja. Aku sayang kamu dalam semua versi itu.', 2],
]

export default function CardsSection() {
  const [{ index, dir }, setState] = useState({ index: 0, dir: 1 })
  const [title, note] = notes[index]

  function step(delta) {
    setState(current => ({
      index: (current.index + notes.length + delta) % notes.length,
      dir: delta,
    }))
  }

  return (
    <section id="tentangmu" className="chapter notes" data-reveal>
      <h2>Yang kusuka darimu</h2>
      <div className="note-layout">
        <div className="portrait">
          {notes.map(([label, , photoIndex], i) => {
            const { src, alt, position } = photos[photoIndex]
            const active = i === index
            return (
              <img key={label} src={src} alt={active ? alt : ''} aria-hidden={!active}
                className={active ? 'is-active' : undefined}
                style={{ objectPosition: position }} loading="eager" decoding="async" />
            )
          })}
        </div>
        <div className="note-column">
          <div className="note" aria-live="polite" aria-atomic="true">
            <div key={index} data-dir={dir}>
              <h3>{title}</h3>
              <p>{note}</p>
            </div>
          </div>
          <div className="paging">
            <button type="button" className="round" aria-label="Catatan sebelumnya"
              onClick={() => step(-1)}>
              <Icon name="prev" />
            </button>
            <span>{index + 1} / {notes.length}</span>
            <button type="button" className="round" aria-label="Catatan berikutnya"
              onClick={() => step(1)}>
              <Icon name="next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
