import { Flourish, Icon } from './Ornaments'

export default function FooterSection({ onClose }) {
  return (
    <footer className="chapter ending" data-reveal>
      <Flourish />
      <h2>Aku sayang kamu, Fa.</h2>
      <p>
        Kalau nanti kita duduk berdua lagi, aku ingin menyimpan ponselku,
        menatap matamu, dan mendengar ceritamu sampai selesai.
      </p>
      <button type="button" className="primary-action" onClick={onClose}>
        <Icon name="mail" />Tutup Surat
      </button>
    </footer>
  )
}
