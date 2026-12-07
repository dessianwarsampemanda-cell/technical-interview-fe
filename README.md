# Boutique Store

Aplikasi katalog produk dan keranjang belanja berbasis React, Vite, Tailwind CSS, dan i18next. Aplikasi bisa dijalankan secara lokal tanpa berkas `.env` atau server API. Checkout berjalan sebagai simulasi.

## Persyaratan

- Node.js 20.19 atau lebih baru pada seri 20, atau Node.js 22.12 ke atas
- npm

## Menjalankan aplikasi

Dari direktori proyek, jalankan perintah berikut.

```bash
npm ci
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di browser. Jika port itu sudah dipakai, gunakan alamat yang ditampilkan di terminal. Tekan `Ctrl+C` untuk menghentikan server.

## Membuat dan melihat build produksi

```bash
npm run build
npm run preview
```

Hasil build tersimpan di `dist/`. Untuk memeriksanya secara lokal, buka [http://localhost:4173](http://localhost:4173) atau alamat yang ditampilkan di terminal.

## Dokumentasi pengembangan

[Alur penambahan modul React](docs/penambahan-modul.md)
