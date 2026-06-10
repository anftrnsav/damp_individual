# Crustoria — Artisanal Pizza Website

Crustoria adalah website static HTML/CSS/JavaScript bertema restoran pizza artisanal. Website ini dibuat untuk tugas UI/UX individu dan sudah mendukung tampilan desktop, tablet, dan mobile.

## Demo Login

| Role | Username | Password |
| --- | --- | --- |
| User | `pengguna` | `pengguna` |
| Admin | `admin` | `admin` |

## Halaman / Fitur

- Sign In dengan akun demo user dan admin
- Homepage dengan hero section, promo, craft preview, delivery, dan review pelanggan
- Menu Pizza dan Drinks dengan tab interaktif
- Add to cart dan cart drawer
- Checkout / order view dengan form delivery dan payment method
- Location page dengan informasi cabang dan galeri
- Craft / custom pizza reservation dengan form reservasi khusus
- About Us page dengan brand story
- User profile dan admin dashboard
- Search modal interaktif
- Mobile bottom navigation dan responsive layout

## Struktur File

```txt
crustoria_uiux_final/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
```

## Cara Menjalankan di VSCode

1. Buka folder project ini di VSCode.
2. Install extension **Live Server**.
3. Klik kanan `index.html`.
4. Pilih **Open with Live Server**.

## Hosting GitHub Pages

1. Upload seluruh isi folder ini ke repository GitHub.
2. Pastikan `index.html` berada di root repository.
3. Buka **Settings → Pages**.
4. Pilih **Deploy from branch**.
5. Branch: `main`, folder: `/root`.
6. Simpan dan tunggu link GitHub Pages aktif.

## Catatan UI/UX

- Warna utama menggunakan maroon, cream, dan orange agar konsisten dengan tema pizza artisanal.
- Navigasi dibuat jelas di desktop dan mobile.
- Semua tombol utama diberi feedback melalui toast.
- Layout menggunakan CSS Grid/Flexbox dan media query agar responsif.
- Form checkout dan reservasi dibuat berbeda agar alur order biasa dan custom pizza tidak tercampur.

## Revisi Mobile & Checkout
- Payment method sudah dirapikan agar tidak overflow di mobile.
- Toolbar/header mobile dan desktop dibuat lebih stabil.
- Tombol menu disederhanakan menjadi standar website: `Add to cart`.
- Profile pengguna mendukung foto profil dan bisa diganti secara demo dari halaman Profile.


## Latest Fix
- Drink menu typography adjusted to match the Figma drink-card style: smaller sans-serif labels, balanced wrapping, and safer mobile sizing.
