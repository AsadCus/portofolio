import type { Text } from './i18n';

export interface Module { slug: string; name: string; about: Text }

/** Study notes. Reachable from the Library page only, and kept out of search engines. */
export const study: Module[] = [
  { slug: 'kimia-klinik', name: 'Kimia Klinik', about: { en: 'Clinical chemistry: enzymes and metabolism, glucose, lipids, protein, liver, kidney and thyroid tests.', id: 'Enzim dan metabolisme, pemeriksaan glukosa, lipid, protein, hati, ginjal, dan tiroid.' } },
  { slug: 'instalasi-listrik', name: 'Instalasi Listrik', about: { en: 'Electrical installation: materials, cable joints, distribution boards, metering, control panels, motors and AC units.', id: 'Bahan, sambungan kabel, PHB, APP, panel kontrol, motor listrik, dan instalasi AC.' } },
  { slug: 'rangkaian-alkes', name: 'Rangkaian Alkes', about: { en: 'Fifteen simple circuits found in five medical devices.', id: 'Lima belas rangkaian sederhana di lima alat kesehatan.' } },
];
