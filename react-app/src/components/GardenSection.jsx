import { useState } from 'react'

const wishes = [
  ['Tulip', 'Semoga besok pagi ada kabar baik yang membuatmu tersenyum sebelum beranjak dari tempat tidur.', 0, 288],
  ['Mawar', 'Semoga kamu selalu dicintai dengan sabar, termasuk di hari ketika kamu sulit menyayangi diri sendiri.', 288, 621],
  ['Daisy', 'Semoga mimpi yang masih kamu simpan diam-diam itu pelan-pelan menemukan jalannya.', 621, 898],
  ['Kosmos', 'Semoga sesibuk apa pun harimu, selalu ada waktu untuk tertawa sampai matamu menyipit.', 898, 1274],
  ['Lavender', 'Semoga malam ini pikiranmu tenang dan kamu tidur nyenyak sampai pagi.', 1274, 1478],
  ['Poppy', 'Semoga kamu berani mencoba hal yang selama ini ingin kamu lakukan. Aku ikut mendoakanmu.', 1478, 1813],
  ['Peoni', 'Semoga saat melihat dirimu di cermin, kamu juga melihat semua hal indah yang kulihat dalam dirimu.', 1813, 2172],
]

export default function GardenSection() {
  const [selected, setSelected] = useState(3)

  return (
    <section id="taman" className="chapter garden" data-reveal>
      <h2>Tujuh bunga untukmu</h2>
      <p className="hint">Pilih satu bunga untuk membaca doaku.</p>
      <div className="flowers">
        {wishes.map(([name, , start, end], i) => (
          <button type="button" key={name} aria-label={name}
            aria-pressed={selected === i} onClick={() => setSelected(i)}>
            <span className="specimen" style={{
              '--width': (end - start) / 724,
              '--offset': (start / (2172 - end + start)) * 100 + '%',
            }} />
          </button>
        ))}
      </div>
      <div className="wish" aria-live="polite" aria-atomic="true">
        <p key={selected}>{wishes[selected][1]}</p>
      </div>
    </section>
  )
}
