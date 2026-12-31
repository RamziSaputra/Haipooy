# Surat untuk Ifa

Jalankan `npm.cmd ci` di folder `react-app` saat dependensi belum terpasang. Dari PowerShell di folder ini atau folder utama `Projek Ifa`, jalankan `npm.cmd run dev` dan buka alamat lokal yang ditampilkan Vite.

## Mengubah isi

- Edit surat di `src/components/LetterSection.jsx` dan penutup di `src/components/FooterSection.jsx`.
- Edit catatan dan doa di `src/components/CardsSection.jsx` dan `src/components/GardenSection.jsx`.
- Urutan foto serta posisi potongnya ada di `src/photos.js`. Foto asli dan musik berada di `public/Asset`.

## Melihat hasil

Jalankan `npm.cmd run build` untuk memperbarui `dist`, lalu `npm.cmd run preview` untuk memeriksanya lewat server lokal.

Di proyek lengkap, `index.html` dalam folder utama `Projek Ifa` juga bisa dibuka langsung di browser setelah build. Berkas ini memakai hasil kompilasi di `react-app/dist/assets` dan media di `Projek Ifa/Asset`. Jika mengganti foto atau musik, perbarui kedua salinan media. Versi HTML awal tersimpan di `index-original.html`.
