# Alur Penambahan Modul React

Proyek mengelompokkan kode berdasarkan fitur. Katalog berada di `src/catalog`, sedangkan tampilan, state bersama, dan aturan keranjang berada di `src/cart`. Modul baru mengikuti pola ini agar perubahan pada satu fitur mudah ditemukan. [Katalog](../src/catalog/Catalog.jsx) · [Context keranjang](../src/cart/CartContext.jsx) · [Aturan keranjang](../src/cart/cart.js)

## Contoh penambahan modul user

Ambil contoh profil sederhana. Pengguna dapat melihat dan mengubah nama tampilannya. Nama yang sudah disimpan tampil di profil dan header. Contoh ini adalah rancangan penambahan modul.

| Bagian | Lokasi usulan | Tanggung jawab |
| --- | --- | --- |
| Tampilan profil | `src/user/UserProfile.jsx` | Menampilkan profil serta menangani formulir, umpan balik, dan pembatalan edit. Draft nama tetap di komponen. |
| State bersama | `src/user/UserContext.jsx` | Menyediakan profil yang sudah disimpan dan aksi untuk memperbaruinya melalui `UserProvider` dan `useUser`. Header dan profil membaca sumber data yang sama. |
| Aturan profil | `src/user/user.js` jika diperlukan | Menampung aturan yang dipakai ulang, misalnya validasi nama. Validasi satu formulir bisa tetap di komponen selama belum dipakai di tempat lain. |
| Integrasi aplikasi | `src/App.jsx` dan `src/main.jsx` | Menempatkan tampilan profil di aplikasi dan membungkus komponen pemakai dengan provider. Untuk contoh header dan profil, keduanya dapat dijangkau melalui `App`, seperti pola provider keranjang saat ini. |
| Terjemahan dan tampilan | `src/locales/zh-TW.json`, `src/locales/en.json`, dan komponen profil | Menambahkan label dan pesan dengan kelompok kunci `user` di kedua bahasa. Menggunakan kelas Tailwind pada komponen untuk menjaga konsistensi tampilan. |

## Urutan pengerjaan

1. **Tentukan alur dan data modul.** Sepakati cara pengguna membuka profil, kolom yang bisa diedit, serta hasil saat menyimpan dan membatalkan. Untuk contoh ini, hanya nama yang sudah disimpan yang perlu dibaca oleh lebih dari satu komponen.
2. **Buat tampilan di folder fitur.** Letakkan formulir profil di `src/user`. Saat membuka formulir, isi draft dari profil saat ini. Simpan perubahan selama pengguna mengetik di state lokal formulir.
3. **Bagikan data yang diperlukan.** Untuk contoh ini, letakkan profil di `UserContext` karena header dan profil sama-sama membacanya. Pilih provider di lingkup komponen yang memerlukan data tersebut. Untuk modul yang hanya mempunyai satu pemakai state, cukup gunakan state lokal.
4. **Hubungkan modul ke aplikasi.** Tempatkan tampilan profil melalui `App.jsx` dan gunakan `UserProvider` pada titik yang menaungi header serta profil. Tambahkan terjemahan di kedua berkas locale. Konfigurasi i18n yang ada sudah memuat keduanya. [Komposisi aplikasi](../src/main.jsx) · [Konfigurasi i18n](../src/i18n.js)
5. **Verifikasi alur melalui UI.** Pastikan nama valid yang disimpan langsung tampil di profil dan header. Nama kosong menampilkan pesan validasi. Batal mengembalikan formulir ke nama tersimpan. Uji kedua bahasa, layar sempit, dan alur katalog serta keranjang yang sudah ada.

## Aliran data profil

**Buka profil → edit draft nama → simpan dan validasi → perbarui profil di Context → profil dan header menampilkan nama terbaru.**

Jika validasi gagal, draft tetap di formulir agar pengguna dapat memperbaikinya. Jika pengguna memilih Batal, formulir membuang draft dan kedua tampilan tetap menggunakan nama yang terakhir disimpan.
