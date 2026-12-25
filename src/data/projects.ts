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
  /** What the button on the card says. It opens the page at #try, the part a visitor can use. */
  action: Text;
  /** Phones get public/<slug>/img/card-phone.jpg, a 4:3 crop where the text stays readable. */
  image: { src: string; alt: Text; width: number; height: number };
  sheet: 'pink' | 'yellow' | 'blue';
  /** localStorage key the project page keeps its language in. */
  langKey: string;
  /** Shown on the landing page. Every project is on the Projects page. */
  featured?: boolean;
}

/** To add a project: add its page to src/artifacts, its images to public/<slug>, and an entry here. */
export const projects: Project[] = [
  {
    slug: 'travel-management-system',
    name: 'Travel Management System',
    year: '2026',
    summary: {
      en: 'The back office for Umrah and Hajj agencies, from the first enquiry to the hotel room list. Seats held without payment are released after 14 days.',
      id: 'Sistem operasional agensi umrah dan haji, dari pertanyaan pertama sampai daftar kamar hotel. Kursi yang tidak dibayar dilepas setelah 14 hari.',
    },
    part: {
      en: 'Main developer on a small team. Private client work, shown here with made-up data.',
      id: 'Pengembang utama dalam tim kecil. Proyek klien yang privat, ditunjukkan dengan data karangan.',
    },
    stack: 'Laravel, React, TypeScript, MySQL',
    action: { en: 'Run a booking', id: 'Jalankan satu booking' },
    image: { src: '/travel-management-system/img/dashboard.jpg', width: 1440, height: 900, alt: { en: 'Travel agency dashboard with total sales and upcoming departures', id: 'Dashboard agensi travel dengan total penjualan dan keberangkatan terdekat' } },
    sheet: 'yellow',
    langKey: 'tms-lang',
    featured: true,
  },
  {
    slug: 'dokumentasi-gigi',
    name: 'Dokumentasi Gigi',
    year: '2026',
    summary: {
      en: 'A phone-first app where a dental research team files plaque photos and scores. Researchers draw on photos without changing the originals, and each sees only the respondents they recorded.',
      id: 'Aplikasi yang dirancang untuk HP, tempat tim peneliti kesehatan gigi menyimpan foto plak dan skornya. Peneliti bisa menandai foto tanpa mengubah aslinya, dan hanya melihat responden yang ia catat sendiri.',
    },
    part: {
      en: 'Built with Claude Code for a small research team.',
      id: 'Dibuat dengan Claude Code untuk tim peneliti kecil.',
    },
    stack: 'Laravel, React, TypeScript, MySQL',
    repo: 'https://github.com/AsadCus/sistem-dokumentasi-gigi',
    action: { en: 'Draw on a photo', id: 'Coba tandai fotonya' },
    image: { src: '/dokumentasi-gigi/img/gallery.jpg', width: 1440, height: 900, alt: { en: 'Gallery of check-ups with sample tooth drawings, dates and plaque scores', id: 'Galeri pemeriksaan dengan gambar gigi contoh, tanggal, dan skor plak' } },
    sheet: 'blue',
    langKey: 'gigi-lang',
    featured: true,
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
    action: { en: 'Play with the tricks', id: 'Coba trik-triknya' },
    image: { src: '/quicksilver/img/cover.jpg', width: 1440, height: 900, alt: { en: 'Quicksilver cover: the word Transportasi over a night-time aerial view of a road', id: 'Cover Quicksilver: tulisan Transportasi di atas foto udara jalan raya malam hari' } },
    sheet: 'pink',
    langKey: 'qs-lang',
    featured: true,
  },
  {
    slug: 'biodata-reader',
    name: 'Biodata Reader',
    year: '2025',
    summary: {
      en: 'Reads the biodata forms agencies receive as Word, Excel, PDF or a scan, and saves the answers as a record. When a tick box is unclear, it says so instead of guessing.',
      id: 'Membaca formulir biodata yang diterima agensi dalam bentuk Word, Excel, PDF, atau hasil scan, lalu menyimpan jawabannya sebagai data. Kalau kotak centangnya tidak jelas, aplikasinya bilang apa adanya, tidak menebak.',
    },
    part: {
      en: 'The live demo is open to anyone.',
      id: 'Demonya bisa dicoba siapa saja.',
    },
    stack: 'Laravel, JavaScript, Tesseract, MySQL',
    repo: 'https://github.com/AsadCus/demo-scan-word-pdf',
    action: { en: 'Try reading a form', id: 'Coba baca formulirnya' },
    image: { src: '/biodata-reader/img/record.jpg', width: 2560, height: 1600, alt: { en: 'Record of a made-up worker with an illustrated photo and the answers read from the form', id: 'Data pekerja karangan dengan foto ilustrasi dan jawaban yang dibaca dari formulirnya' } },
    sheet: 'yellow',
    langKey: 'biodata-lang',
  },
  {
    slug: 'lelang-online',
    name: 'LelangGelap',
    year: '2023',
    summary: {
      en: 'An online auction for second-hand goods. Officers list the items, residents place bids, and the project page has an auction you can play.',
      id: 'Lelang online untuk barang bekas. Petugas mendata barang, masyarakat memasang tawaran, dan di halamannya ada lelang yang bisa dimainkan.',
    },
    part: {
      en: 'Vocational school practical exam (UKK).',
      id: 'Uji Kompetensi Keahlian (UKK) SMK.',
    },
    stack: 'Laravel, Tailwind CSS, MySQL',
    repo: 'https://github.com/AsadCus/ukk_sistem_lelang_online',
    action: { en: 'Try the auction', id: 'Coba lelangnya' },
    image: { src: '/lelang-online/img/detail.jpg', width: 1280, height: 760, alt: { en: 'Auction page for a scooter with its opening price and latest bids', id: 'Halaman lelang motor dengan harga buka dan tawaran terbaru' } },
    sheet: 'blue',
    langKey: 'lelang-lang',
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
      en: 'School project, with a friend’s help on the tap feature.',
      id: 'Proyek sekolah, dibantu teman di fitur tap.',
    },
    stack: 'PHP, MySQL, jQuery, RFID',
    repo: 'https://github.com/AsadCus/inventory-tap-tap',
    action: { en: 'Tap a card', id: 'Coba tap kartunya' },
    image: { src: '/nugas-tap-tap/img/home.jpg', width: 1440, height: 640, alt: { en: 'Nugas dashboard showing 33 items available, 6 on loan, and the latest loans', id: 'Dashboard Nugas: 33 barang tersedia, 6 dipinjam, dan daftar peminjaman terbaru' } },
    sheet: 'yellow',
    langKey: 'nugas-lang',
  },
];
