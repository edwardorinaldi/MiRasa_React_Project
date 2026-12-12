# MiRasa

Aplikasi web mobile-first dengan tiga tampilan: Pelanggan, Admin, dan Kurir: Pelanggan, Admin, dan Kurir. Dibuat dengan React + Vite dan dapat dikembangkan menjadi PWA.

## Menjalankan project

1. Ekstrak ZIP.
2. Buka folder `MiRasa_React_Project` di VS Code (folder yang berisi `package.json`).
3. Jalankan `npm install`, lalu `npm run dev`.
4. Buka URL lokal yang ditampilkan Vite.

## Akun demo

- Admin: username `admin`, password `admin123`
- Kurir: username `kurir`, password `kurir123`
- Pelanggan: username `pelanggan`, password `pelanggan123`

Pelanggan juga dapat mendaftar melalui tautan “Daftar sekarang” di bawah tombol Masuk.

## Fitur prototype

- Login berdasarkan akun dengan tampilan khusus untuk pelanggan, admin, dan kurir.
- Pelanggan: katalog, pencarian, detail menu, keranjang, checkout COD, riwayat/tracking, profil, izin GPS browser, dan notifikasi.
- Admin: dashboard, tambah/edit/hapus produk, harga/stok, kelola pesanan, dan menu Kurir untuk tambah/edit/hapus akun kurir.
- Kurir: hanya dua tab navigasi bawah yaitu Home dan Pesanan; profil diakses dari avatar. Akun kurir dibuat/diatur Admin.
- Data demo disimpan di `localStorage` browser.

## Batasan

Ini adalah prototype frontend untuk demonstrasi dan pengujian UI, bukan sistem produksi. Akun demo dan pendaftaran disimpan lokal di browser dan password belum di-hash. Untuk penggunaan nyata, integrasikan Supabase/PostgreSQL, Supabase Auth, Row Level Security, validasi server, dan sistem push notification. Jangan gunakan akun lokal ini untuk data sensitif atau penggunaan publik.
