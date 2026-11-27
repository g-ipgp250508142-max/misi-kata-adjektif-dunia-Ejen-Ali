export type MissionId =
  | 'home'
  | 'selamatkan-dunia-kata-adjektif'
  | 'nota-pembelajaran'
  | 'aktiviti-interaktif'
  | 'kuiz-pengukuhan'
  | 'refleksi-pembelajaran'
  | 'tamat';

export interface MissionDefinition {
  id: Exclude<MissionId, 'home' | 'tamat'>;
  code: string;
  navLabel: string;
  originalTitle: string;
  originalPath: string;
  image: string;
  imageAlt: string;
  accentColor: 'cyan' | 'sky' | 'amber' | 'red';
}

export const ORIGINAL_SITE_INFO = {
  siteName: 'Muhammad Nazri-Dunia Kata Adjektif',
  platformTitle: 'MISI KATA ADJEKTIF: DUNIA EJEN ALI',
  heroHeadline: 'MISI KATA ADJEKTIF',
  heroSubIdentity: 'DUNIA EJEN ALI',
  originalUrl: 'https://sites.google.com/moe-dl.edu.my/nazri-duniakataadjektif/home',
  heroImage: '/src/assets/images/ejen_ali_hero_mata_1795769626364.jpg',
  notaImage: '/src/assets/images/ejen_ali_nota_hologram_1795769630555.jpg',
  celebrationImage: '/src/assets/images/ejen_ali_refleksi_selesai_1795769628825.jpg',
};

export const MISSIONS: MissionDefinition[] = [
  {
    id: 'selamatkan-dunia-kata-adjektif',
    code: 'MISI 01',
    navLabel: 'Misi 01',
    originalTitle: 'SELAMATKAN DUNIA KATA ADJEKTIF',
    originalPath: '/home/selamatkan-dunia-kata-adjektif',
    image: '/src/assets/images/ejen_ali_video_teaser_1795769628319.jpg',
    imageAlt: 'Ejen Ali bersedia menerima arahan misi untuk Video Teaser Kata Adjektif',
    accentColor: 'cyan',
  },
  {
    id: 'nota-pembelajaran',
    code: 'MISI 02',
    navLabel: 'Nota',
    originalTitle: 'NOTA PEMBELAJARAN',
    originalPath: '/home/nota-pembelajaran',
    image: '/src/assets/images/ejen_ali_nota_hologram_1795769630555.jpg',
    imageAlt: 'Ejen Ali membaca dan belajar Nota Pembelajaran menggunakan paparan hologram',
    accentColor: 'sky',
  },
  {
    id: 'aktiviti-interaktif',
    code: 'MISI 03',
    navLabel: 'Aktiviti',
    originalTitle: 'AKTIVITI INTERAKTIF',
    originalPath: '/home/aktiviti-interaktif',
    image: '/src/assets/images/ejen_ali_permainan_misi_1795769629936.jpg',
    imageAlt: 'Ejen Ali sedang menjalankan permainan dan misi digital Aktiviti Interaktif',
    accentColor: 'amber',
  },
  {
    id: 'kuiz-pengukuhan',
    code: 'MISI 04',
    navLabel: 'Kuiz',
    originalTitle: 'KUIZ PENGUKUHAN',
    originalPath: '/home/kuiz-pengukuhan',
    image: '/src/assets/images/ejen_ali_kuiz_skrin_1795769629808.jpg',
    imageAlt: 'Ejen Ali menjawab soalan Kuiz Pengukuhan pada skrin digital MATA',
    accentColor: 'red',
  },
  {
    id: 'refleksi-pembelajaran',
    code: 'MISI 05',
    navLabel: 'Refleksi',
    originalTitle: 'REFLEKSI PEMBELAJARAN',
    originalPath: '/home/refleksi-pembelajaran',
    image: '/src/assets/images/ejen_ali_refleksi_selesai_1795769628825.jpg',
    imageAlt: 'Ejen Ali selepas selesai menjalankan misi untuk Refleksi Pembelajaran',
    accentColor: 'cyan',
  },
];

export const ORIGINAL_RESOURCES = {
  videoTeaser: {
    heading: 'VIDEO TEASER KATA ADJEKTIF',
    embedUrl: 'https://drive.google.com/file/d/1RpkvSh8NomPfnmdZtlDe6L4-q8o_NuQt/preview',
    directUrl: 'https://drive.google.com/file/d/1RpkvSh8NomPfnmdZtlDe6L4-q8o_NuQt/view',
  },
  notaPembelajaran: {
    canvaLinkText: 'JOM BELAJAR BERSAMA ALI',
    canvaUrl: 'https://norjanah-jann.my.canva.site/jom-belajar-bersama-ali',
    flipbookEmbedUrl: 'https://heyzine.com/flip-book/67c4bf41c2.html',
  },
  aktivitiInteraktif: {
    ejenAliGameTitle: 'MISI KATA ADJEKTIF-DUNIA EJEN ALI',
    ejenAliGameUrl: 'https://g-ipgp250508142-max.github.io/kata-adjektif-ejen-ali/',
    cabaranGameTitle: 'Cabaran Kata Adjektif',
    cabaranGameEmbedUrl: '/embeds/cabaran-kata-adjektif.html',
  },
  kuizPengukuhan: {
    title: 'KUIZ PENGUKUHAN KATA ADJEKTIF — MISI KATA ADJEKTIF — EJEN ALI',
    embedUrl: '/embeds/kuiz-pengukuhan.html',
  },
  refleksiPembelajaran: {
    heading: 'APA YANG ANDA PELAJARI HARI INI',
    padletUrl: 'https://padlet.com/gipgp250508142/apa-yang-anda-pelajari-hari-ini-s025hfseugy97ep0njgb',
  },
};
