import type { Text } from './i18n';

export const profile = {
  name: 'Asad Baqir Baozhi',
  role: { en: 'Full-stack software engineer', id: 'Full-stack software engineer' },
  place: { en: 'Depok, Indonesia', id: 'Depok, Indonesia' },
  email: 'asadbaqirbaozhi@gmail.com',
  github: 'https://github.com/AsadCus',
  linkedin: 'https://www.linkedin.com/in/asad-baqir-587467258',
  headline: { en: 'I turn unclear things into even less clear things', id: 'Saya ubah yang tidak jelas, jadi semakin tidak jelas' },
  intro: {
    en: 'I’m Asad Baqir Baozhi, a full-stack software engineer in Depok, Indonesia. For 3+ years I’ve built, deployed and looked after the systems that schools and agencies run their day on. I’m also studying Electromedical Engineering (D4) at the Faculty of Health, Universitas MH Thamrin.',
    id: 'Saya Asad Baqir Baozhi, full-stack software engineer di Depok. Selama 3+ tahun saya membangun, men-deploy, dan merawat sistem yang dipakai sekolah dan agensi setiap hari. Saat ini saya juga kuliah D4 Teknik Elektromedik di Fakultas Kesehatan, Universitas MH Thamrin.',
  },
  summary: {
    en: 'Software engineer with 3+ years of experience building, deploying and maintaining systems end to end: frontend, backend, database, server and CI/CD. Used to working independently in a remote team across countries. Strong in system and device integration, and in automating documents and data. Currently also studying Electromedical Engineering (D4).',
    id: 'Software engineer dengan 3+ tahun pengalaman membangun, men-deploy, dan memelihara sistem secara end-to-end: frontend, backend, database, server, dan CI/CD. Terbiasa bekerja mandiri dalam tim remote lintas negara. Kuat dalam integrasi sistem dan perangkat, serta otomasi dokumen dan data. Saat ini juga menempuh D4 Teknik Elektromedik.',
  },
} satisfies Record<string, string | Text>;

export const skills: { label: Text; items: Text }[] = [
  { label: { en: 'Backend', id: 'Backend' }, items: { en: 'Laravel, Lumen, REST APIs, Redis, Python, Go', id: 'Laravel, Lumen, REST API, Redis, Python, Go' } },
  { label: { en: 'Frontend', id: 'Frontend' }, items: { en: 'React, Next.js, TypeScript, JavaScript, Laravel Inertia', id: 'React, Next.js, TypeScript, JavaScript, Laravel Inertia' } },
  { label: { en: 'Mobile', id: 'Mobile' }, items: { en: 'React Native', id: 'React Native' } },
  { label: { en: 'DevOps', id: 'DevOps' }, items: { en: 'Git and GitHub, CI/CD, Linux VPS, Hostinger, server and database management', id: 'Git dan GitHub, CI/CD, VPS Linux, Hostinger, manajemen server dan database' } },
  { label: { en: 'Integration', id: 'Integrasi' }, items: { en: 'Connecting devices, getting scanned documents into systems, tidying spreadsheets and workflows', id: 'Menghubungkan perangkat, digitalisasi dokumen hasil scan, perapian spreadsheet dan alur kerja' } },
  { label: { en: 'AI (basics)', id: 'AI (dasar)' }, items: { en: 'LLM concepts, prompt engineering, data engineering; regular user of the DeepSeek API and Claude', id: 'Konsep LLM, prompt engineering, data engineering; pengguna aktif DeepSeek API dan Claude' } },
];

export const education: { title: string; detail: Text }[] = [
  { title: 'Universitas MH Thamrin', detail: { en: 'Applied bachelor’s (D4) in Electromedical Engineering, Faculty of Health, 2026 to present', id: 'D4 Teknik Elektromedik, Fakultas Kesehatan, 2026 – sekarang' } },
  { title: 'SMK Taruna Bhakti, Depok', detail: { en: 'Vocational high school, Software Engineering, graduated 2023', id: 'Rekayasa Perangkat Lunak, lulus 2023' } },
];

export const others: Text[] = [
  { en: 'Languages: Indonesian (native), English (intermediate)', id: 'Bahasa: Indonesia (native), Inggris (intermediate)' },
  { en: 'Local football and futsal coach for under-9s in Depok, 2024 to present', id: 'Pelatih sepak bola dan futsal lokal U-9 di Depok, 2024 – sekarang' },
];
