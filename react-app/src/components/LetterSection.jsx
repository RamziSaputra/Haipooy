import { Flourish, Heart } from './Ornaments'

export default function LetterSection() {
  return (
    <section id="surat" className="letter-section">
      <article className="letter-paper">
        <Flourish />
        <h1>Ifa sayang,</h1>
        <p>
          Aku minta maaf sudah menyakiti hatimu. Ada saat-saat ketika aku
          kurang sabar dan kurang memahami perasaanmu. Aku menyesal
          pernah membuatmu merasa kurang dihargai.
        </p>
        <p>
          Saat memilih foto untuk surat ini, aku berkali-kali berhenti
          di foto kamu yang sedang tersenyum. Rasanya hangat sekali.
          Aku ingin lebih pandai menjaga senyum itu.
        </p>
        <p>
          Aku ingin belajar mendengarkanmu sampai selesai, terutama saat
          kita berbeda pendapat. Kalau ada yang belum kupahami, aku akan
          bertanya. Aku ingin kamu bisa cerita apa saja dan merasa aman
          bersamaku.
        </p>
        <p>
          Kamu boleh mengambil waktu sebanyak yang kamu butuhkan. Kalau
          nanti kamu siap bercerita, aku di sini. Terima kasih sudah
          membaca surat kecil ini, Fa.
        </p>
        <div className="signature">Dengan sayang, aku <Heart /></div>
      </article>
    </section>
  )
}
