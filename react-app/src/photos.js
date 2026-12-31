const photos = [
  ['39', 'Senyummu di meja dekat jendela', '50% 45%'],
  ['38 (2)', 'Berdiri di bawah cahaya hangat', '50% 56%'],
  ['38 (1)', 'Kebaya merah muda dan senyum manis', '50% 60%'],
  ['40 (1)', 'Di depan rumah kaca', '50% 70%'],
  ['38 (3)', 'Menoleh di antara kursi rotan', '50% 45%'],
  ['37', 'Mengenakan kebaya di samping tirai', '50% 60%'],
  ['39 (1)', 'Tersenyum dengan latar lampu kota', '56% 45%'],
  ['40', 'Berdiri di bawah rimbun pepohonan', '50% 65%'],
  ['38', 'Senyum kecil di dekat tirai', '50% 65%'],
  ['39 (2)', 'Duduk santai di teras', '50% 54%'],
  ['40 (2)', 'Berpose di samping jendela kaca', '50% 66%'],
].map(([file, alt, position]) => ({
  src: './Asset/WhatsApp Image 2026-06-12 at 22.13.' + file + '.jpeg',
  alt,
  position,
}))

export default photos
