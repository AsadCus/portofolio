import type { Text } from './i18n';

export interface Project {
  /** Page address and the name of the file in src/artifacts. */
  slug: string;
  name: string;
  year: string;
  summary: Text;
  part: Text;
  stack: string;
  repo?: string;
  image: { src: string; alt: Text; width: number; height: number };
  sheet: 'pink' | 'yellow' | 'blue';
  /** localStorage key the project page keeps its language in. */
  langKey: string;
}

/** To add a project: add its page to src/artifacts, its images to public/<slug>, and an entry here. */
export const projects: Project[] = [
  {
    slug: 'dokumentasi-gigi',
    name: 'Dokumentasi Gigi',
    year: '2026',
    summary: {
      en: 'A phone-first app where a dental research team files plaque photos and scores. Researchers draw on photos without changing the originals, and each sees only the respondents they recorded.',
      id: 'Aplikasi yang dirancang untuk HP, tempat tim peneliti kesehatan gigi menyimpan foto plak dan skornya. Peneliti bisa menandai foto tanpa mengubah aslinya, dan hanya melihat responden yang ia catat sendiri.',
    },
    part: {
      en: 'Built with Claude Code for a small research team, from written spec to deployment on shared hosting.',
      id: 'Dibuat dengan Claude Code untuk tim peneliti kecil, dari spesifikasi tertulis sampai deploy di shared hosting.',
    },
    stack: 'Laravel, React, TypeScript, MySQL',
    repo: 'https://github.com/AsadCus/sistem-dokumentasi-gigi',
    image: { src: '/dokumentasi-gigi/img/gallery.jpg', width: 1440, height: 900, alt: { en: 'Gallery of check-ups with sample tooth drawings, dates and plaque scores', id: 'Galeri pemeriksaan dengan gambar gigi contoh, tanggal, dan skor plak' } },
    sheet: 'blue',
    langKey: 'gigi-lang',
  },
  {
    slug: 'nugas-tap-tap',
    name: 'Nugas Tap-Tap',
    year: '2021',
    summary: {
      en: 'School equipment lending by ID card. Tap a card on the reader, the laptop is booked out, and a receipt with the borrower’s photo pops up. Five database triggers keep the stock count right.',
      id: 'Peminjaman alat sekolah pakai kartu pelajar. Tap kartu di reader, laptop tercatat dipinjam, dan resi dengan foto peminjam muncul. Lima trigger database menjaga hitungan stok tetap benar.',
    },
    part: {
      en: 'School project, with a friend’s help on the tap feature. Reopened in 2026 to fix the database and close SQL injection holes.',
      id: 'Proyek sekolah, dibantu teman di fitur tap. Dibuka lagi tahun 2026 untuk membenahi database dan menutup celah SQL injection.',
    },
    stack: 'PHP, MySQL, jQuery, RFID',
    repo: 'https://github.com/AsadCus/inventory-tap-tap',
    image: { src: '/nugas-tap-tap/img/home.jpg', width: 1440, height: 640, alt: { en: 'Nugas dashboard showing 33 items available, 6 on loan, and the latest loans', id: 'Dashboard Nugas: 33 barang tersedia, 6 dipinjam, dan daftar peminjaman terbaru' } },
    sheet: 'yellow',
    langKey: 'nugas-lang',
  },
  {
    slug: 'quicksilver',
    name: 'Quicksilver',
    year: '2021',
    summary: {
      en: 'A one-page site about transport during the pandemic, almost entirely in black and white. Photos turn to colour only when you touch or scroll to them.',
      id: 'Website satu halaman tentang transportasi selama pandemi, hampir seluruhnya hitam putih. Foto baru berwarna saat disentuh atau di-scroll.',
    },
    part: {
      en: 'Web competition entry for IDN Fest 2021, built by a team of three.',
      id: 'Karya lomba web IDN Fest 2021, dibuat bertiga.',
    },
    stack: 'HTML, CSS, JavaScript',
    repo: 'https://github.com/AsadCus/web-lomba-idn-fest',
    image: { src: '/quicksilver/img/cover.jpg', width: 1440, height: 900, alt: { en: 'Quicksilver cover: the word Transportasi over a night-time aerial view of a road', id: 'Cover Quicksilver: tulisan Transportasi di atas foto udara jalan raya malam hari' } },
    sheet: 'pink',
    langKey: 'qs-lang',
  },
];
