import type { Text } from './i18n';

export interface Module {
  slug: string;
  name: string;
  about: Text;
  /** The Claude artifact this page is exported from, and the version in src/artifacts. A newer live version means the copy is out of date. */
  source: { artifact: string; version: string };
}

/** Study notes. Reachable from the Library page only, and kept out of search engines. */
export const study: Module[] = [
  {
    slug: 'kimia-klinik',
    name: 'Kimia Klinik',
    about: {
      en: 'Clinical chemistry: enzymes and metabolism, glucose, lipids, protein, liver, kidney and thyroid tests.',
      id: 'Enzim dan metabolisme, pemeriksaan glukosa, lipid, protein, hati, ginjal, dan tiroid.',
    },
    source: { artifact: '04a7e0f0-c16d-4585-9160-31e46c0d08a2', version: '1794951602-bc1f' },
  },
  {
    slug: 'elektronika-diskrit',
    name: 'Elektronika Diskrit',
    about: {
      en: 'Discrete electronics: resistors, capacitors, diodes and transistors, with circuit calculators and generated practice problems.',
      id: 'Resistor, kapasitor, dioda, dan transistor, lengkap dengan kalkulator rangkaian dan soal hitungan acak.',
    },
    source: { artifact: '7ddf862b-336e-42d5-b86f-3b687350ffbd', version: '1794463717-6a60' },
  },
  {
    slug: 'instalasi-listrik',
    name: 'Instalasi Listrik',
    about: {
      en: 'Electrical installation: materials, cable joints, distribution boards, metering, control panels, motors and AC units.',
      id: 'Bahan, sambungan kabel, PHB, APP, panel kontrol, motor listrik, dan instalasi AC.',
    },
    source: { artifact: '70101f1b-6c33-4027-8aae-7b2e430b71d1', version: '1797946668-932d' },
  },
  {
    slug: 'rangkaian-alkes',
    name: 'Menggambar Teknik',
    about: {
      en: 'Technical drawing: 34 simple circuits found in medical devices, with schematics, symbols, calculators and quizzes.',
      id: '34 rangkaian sederhana di alat kesehatan, lengkap dengan skema, simbol, kalkulator, dan kuis.',
    },
    source: { artifact: 'd81c1956-4994-4586-a959-a5f25664d75d', version: '1798277067-67df' },
  },
  {
    slug: 'fisika-kedokteran',
    name: 'Fisika Kedokteran',
    about: {
      en: 'Medical physics: vectors, dot and cross products, vector fields, and motion.',
      id: 'Vektor, perkalian titik dan silang, medan vektor, dan gerak.',
    },
    source: { artifact: '63483869-ca84-438c-bfa4-18e33e0604da', version: '1792585133-a61c' },
  },
  {
    slug: 'matematika-teknik',
    name: 'Matematika Teknik',
    about: {
      en: 'Engineering maths: matrix operations, determinants, inverses, and solving linear equations.',
      id: 'Operasi matriks, determinan, invers, dan sistem persamaan linear.',
    },
    source: { artifact: 'c77e4dad-7f2c-4f12-92a2-9640ae81b889', version: '1792584636-1057' },
  },
  {
    slug: 'pendidikan-agama',
    name: 'Pendidikan Agama',
    about: {
      en: 'Religious studies across faiths: ethics, integrity, human rights, tolerance and social responsibility.',
      id: 'Lintas agama: etika, integritas, hak asasi manusia, toleransi, dan tanggung jawab sosial.',
    },
    source: { artifact: 'babf706d-3afd-4e85-b1a2-140d1efd8f11', version: '1793861176-8377' },
  },
  {
    slug: 'pendidikan-pancasila',
    name: 'Pendidikan Pancasila',
    about: {
      en: 'Pancasila, Indonesia’s state philosophy: its history, role, values and ethics.',
      id: 'Sejarah, kedudukan, fungsi, nilai, dan etika Pancasila.',
    },
    source: { artifact: '63082566-92d5-47e1-b638-5b6cc962345f', version: '1792548632-c0a0' },
  },
  {
    slug: 'k3',
    name: 'K3',
    about: {
      en: 'Occupational health and safety: work-related diseases, their causes, and how they are diagnosed in five steps.',
      id: 'Kesehatan dan Keselamatan Kerja: penyakit akibat kerja, faktor penyebab, dan lima langkah diagnosisnya.',
    },
    source: { artifact: 'e6e4c6d8-2622-4178-93ff-90e510ac9740', version: '1791081719-8458' },
  },
  {
    slug: 'cpet',
    name: 'CPET',
    about: {
      en: 'Cardiopulmonary exercise testing: how the system works, its parameters, operation, calibration and troubleshooting.',
      id: 'Cardiopulmonary Exercise Test: cara kerja alat, parameter, pengoperasian, kalibrasi, dan troubleshooting.',
    },
    source: { artifact: 'b09646fc-e3d3-4273-a9a7-4ee42385b6a9', version: '1791081731-f64c' },
  },
];

/** Shelves on the Library page. A module that isn't listed here lands on the last shelf, so a newly synced one always shows up. */
const shelves: { title: Text; slugs: string[] }[] = [
  { title: { en: 'Devices and electrical', id: 'Alat dan listrik' }, slugs: ['rangkaian-alkes', 'cpet', 'elektronika-diskrit', 'instalasi-listrik'] },
  { title: { en: 'Health', id: 'Kesehatan' }, slugs: ['kimia-klinik', 'k3'] },
  { title: { en: 'Physics and maths', id: 'Fisika dan matematika' }, slugs: ['fisika-kedokteran', 'matematika-teknik'] },
  { title: { en: 'General courses', id: 'Mata kuliah umum' }, slugs: ['pendidikan-agama', 'pendidikan-pancasila'] },
];
const shelved = new Set(shelves.flatMap((s) => s.slugs));
export const studyShelves = shelves.map((shelf, i) => ({
  title: shelf.title,
  modules: study.filter((m) => shelf.slugs.includes(m.slug) || (i === shelves.length - 1 && !shelved.has(m.slug))),
}));
