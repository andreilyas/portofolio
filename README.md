# Andre Ilyas | Portofolio

Website portofolio pribadi untuk menampilkan proyek, pengalaman, bidang keahlian, dan kontak Andre Ilyas.

## Live site

[andreilyas.github.io/portofolio](https://andreilyas.github.io/portofolio/)

## Isi website

- Tema gelap dan terang dengan pilihan tema yang disimpan di browser.
- Navigasi mengambang dengan penanda section aktif dan progress scroll.
- Profil, bidang keahlian interaktif, pendidikan, dan pengalaman.
- Showcase proyek, sertifikat, pengalaman, dan teknologi dengan filter kategori.
- Detail studi kasus proyek edukasi demam berdarah, termasuk masalah, solusi, dan hasil.
- Form kontak yang menyiapkan pesan di aplikasi email.
- Buku tamu yang menyimpan pesan di browser pengunjung, bukan di server.
- Tampilan responsif serta interaksi yang menghormati pengaturan reduced motion.

## Teknologi

- HTML5
- CSS3
- Vanilla JavaScript
- SVG inline untuk ikon
- Google Fonts, menggunakan Poppins

Website ini merupakan situs statis. Tidak ada proses build atau dependensi proyek yang perlu dipasang.

## Menjalankan secara lokal

1. Clone repository:

   ```bash
   git clone https://github.com/andreilyas/portofolio.git
   cd portofolio
   ```

2. Buka `index.html` di browser, atau jalankan dengan ekstensi Live Server di VS Code.

## Struktur repository

```text
.
├── .github/
│   └── workflows/
│       └── pages.yml
├── images/
│   ├── andree.jpeg
│   ├── project_arduino.jpeg
│   ├── project_crimping.jpeg
│   └── project_web_pro.jpeg
├── .gitignore
├── index.html
├── README.md
├── script.js
└── style.css
```

`.gitignore` mengecualikan `.agents/`, `AGENTS.md`, dan `.github/prd.md` dari repository karena berisi panduan kerja lokal.

## Deployment

GitHub Actions menerbitkan website ke GitHub Pages saat ada push ke branch `main`. Konfigurasi workflow ada di [`.github/workflows/pages.yml`](.github/workflows/pages.yml).
