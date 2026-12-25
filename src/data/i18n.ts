export type Lang = 'en' | 'id';
/** Every visible string exists in both languages; a missing one is a type error. */
export type Text = Record<Lang, string>;

/** Prefix an internal path with the language: the site is English at / and Indonesian at /id/. */
export const path = (lang: Lang, to = '/'): string => (lang === 'id' ? `/id${to}` : to);

export const ui = {
  work: { en: 'Projects', id: 'Proyek' },
  allWork: { en: 'All projects', id: 'Semua proyek' },
  nextWork: { en: 'Next project', id: 'Proyek berikutnya' },
  experience: { en: 'Experience', id: 'Pengalaman' },
  library: { en: 'Library', id: 'Perpustakaan' },
  contact: { en: 'Contact', id: 'Kontak' },
  skills: { en: 'Skills', id: 'Keahlian' },
  education: { en: 'Education', id: 'Pendidikan' },
  other: { en: 'Also', id: 'Lainnya' },
  cv: { en: 'View CV', id: 'Lihat CV' },
  cvDetail: { en: 'Read the details in my CV', id: 'Baca detailnya di CV' },
  email: { en: 'Email me', id: 'Kirim email' },
  code: { en: 'Source code', id: 'Kode sumber' },
  skip: { en: 'Skip to content', id: 'Langsung ke isi' },
} satisfies Record<string, Text>;
