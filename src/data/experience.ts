import type { Text } from './i18n';

export interface Job {
  title: Text;
  company: string;
  place: Text;
  period: Text;
  /** Systems worked on. Described in words only: client names and screenshots stay out. */
  systems: { name: Text; detail: Text }[];
}

export const jobs: Job[] = [
  {
    title: { en: 'Software Engineer', id: 'Software Engineer' },
    company: 'Qiub Pte Ltd',
    place: { en: 'Singapore, remote', id: 'Singapura, remote' },
    period: { en: 'January 2025 to present', id: 'Januari 2025 – sekarang' },
    systems: [
      { name: { en: 'Travel management', id: 'Manajemen travel' }, detail: { en: 'Enquiries, trip participants, payments, hotels, flights, room allocation, health declaration forms and reports for a travel agency. Grew out of the maid agency codebase.', id: 'Enquiry, peserta trip, pembayaran, hotel, penerbangan, pembagian kamar, health declaration form, dan laporan untuk travel agency. Dikembangkan dari codebase sistem agensi.' } },
      { name: { en: 'Maid agency management', id: 'Manajemen agensi tenaga kerja' }, detail: { en: 'Reads scanned biodata and CVs and enters the data into the system, with sales and accounting modules.', id: 'Membaca dokumen biodata dan CV hasil scan lalu memasukkan datanya ke sistem, lengkap dengan modul sales dan accounting.' } },
      { name: { en: 'Student hub', id: 'Student hub' }, detail: { en: 'Attendance, room booking, equipment loans, and student–teacher consultations with their reports.', id: 'Absensi, booking ruangan, peminjaman barang, serta jadwal konsultasi murid dengan guru beserta laporannya.' } },
      { name: { en: 'Online progress reports', id: 'Rapor online' }, detail: { en: 'Student records, grades and assessment reports for primary schools.', id: 'Data siswa, nilai, dan laporan penilaian untuk sekolah dasar.' } },
    ],
  },
  {
    title: { en: 'Junior Software Engineer', id: 'Junior Software Engineer' },
    company: 'PT Spero Mahakarya Nusantara',
    place: { en: 'Indonesia', id: 'Indonesia' },
    period: { en: 'June 2023 to September 2024', id: 'Juni 2023 – September 2024' },
    systems: [
      { name: { en: 'Logistics fleet superapps', id: 'Superapps armada logistik' }, detail: { en: 'Owned the Laravel Lumen REST API and its documentation, in a team of four, for a subsidiary of a state-owned company.', id: 'Bertanggung jawab atas REST API Laravel Lumen dan dokumentasinya, dalam tim 4 orang, untuk anak perusahaan BUMN.' } },
      { name: { en: 'Room booking', id: 'Booking ruangan' }, detail: { en: 'The API behind in-room displays showing each room’s schedule, linked to smart lights, blinds and TVs.', id: 'API untuk perangkat di ruangan yang menampilkan jadwal booking, terhubung ke lampu, jendela, dan smart TV.' } },
      { name: { en: 'Medical association website', id: 'Website organisasi profesi dokter' }, detail: { en: 'Cleaned up an existing PHP (Yii) system and added new features.', id: 'Merapikan sistem PHP (Yii) yang sudah ada dan menambahkan fitur baru.' } },
    ],
  },
  {
    title: { en: 'Intern', id: 'Magang' },
    company: 'PT MNC Kabel Mediacom',
    place: { en: 'Jakarta', id: 'Jakarta' },
    period: { en: '2022 to 2023', id: '2022 – 2023' },
    systems: [
      { name: { en: 'Inventory management', id: 'Manajemen inventaris' }, detail: { en: 'Tracked routers and components, and where they moved.', id: 'Mendata router dan komponen beserta pergerakannya.' } },
      { name: { en: 'Learning management', id: 'Learning management' }, detail: { en: 'Registered interns and the supervisors guiding them.', id: 'Mendata peserta magang dan supervisor pembimbingnya.' } },
    ],
  },
];
