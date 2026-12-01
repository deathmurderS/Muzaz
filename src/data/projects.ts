/**
 * Konfigurasi Profil & Proyek Muzaz
 * ---------------------------------------------------------------------------
 * File ini dirancang agar Anda dapat mengedit profil dan mengganti proyek
 * contoh di bawah dengan proyek nyata Anda nantinya.
 *
 * Untuk mengganti gambar sampul di halaman utama:
 * 1. Letakkan file gambar Anda ke folder /public/ (misal: /public/avatar.png)
 * 2. Isi `heroArtworkUrl: '/avatar.png'` di bawah ini.
 */

export type SectionId = 'home' | 'projects' | 'contact' | 'about';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  stack: string[];
  role: string;
  excerpt: string;
  overview: string;
  challenge: string;
  solution: string;
  highlights: string[];
  image?: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SocialLinkItem {
  id: 'facebook' | 'youtube' | 'github' | 'instagram';
  label: string;
  href: string;
}

export interface HeroCardItem {
  id: string;
  src: string;
  alt: string;
}

export const PROFILE_CONFIG = {
  kicker: 'Welcome To',
  title: "Muzaz's Home",
  rotatingDisciplines: [
    'Web Design',
    'UI/UX Craft',
    'Prompt Engineering',
    'AI & Automation',
    'And More',
  ],
  // Daftar foto untuk kartu di halaman Home (berganti otomatis tiap 20 detik).
  // Anda bisa mengganti path-nya dengan foto Anda di folder /public/ (misal: '/foto1.jpg').
  heroCards: [
    {
      id: 'sky-wings',
      src: '/src/assets/images/home_card_sky_wings_1796095703819.jpg',
      alt: 'Ilustrasi langit pastel dan pita biru safir',
    },
    {
      id: 'hydro-arch',
      src: '/src/assets/images/home_card_hydro_arch_1796095704873.jpg',
      alt: 'Arsitektur klasik dengan refleksi air biru senja',
    },
    {
      id: 'celestial-desk',
      src: '/src/assets/images/home_card_celestial_desk_1796095706059.jpg',
      alt: 'Meja kerja pengembang minimalis dengan cahaya prisma biru',
    },
    {
      id: 'monolith-blue',
      src: '/src/assets/images/home_card_monolith_blue_1796095706062.jpg',
      alt: 'Komposisi kaca safir buram dan keramik minimalis',
    },
  ] as HeroCardItem[],
  email: 'mzamzami1005@gmail.com',
  location: 'Indonesia',
  availability: 'Terbuka untuk kolaborasi proyek',
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
  { id: 'github', label: 'GitHub', href: 'https://github.com' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
];

export const SKILL_GROUPS = [
  {
    index: '01.',
    title: 'Web Design & UI/UX',
    description:
      'Merancang dan membangun antarmuka web yang bersih, responsif, dan nyaman digunakan di berbagai perangkat.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Tailwind CSS'],
  },
  {
    index: '02.',
    title: 'Prompt Engineering',
    description:
      'Mengembangkan prompt engineering untuk AI dan otomasi.',
    items: ['Google AI Studio', 'Langchain', 'OpenAI', 'Anthropic'],
  },
  {
    index: '03.',
    title: 'AI, Data & Automation',
    description:
      'Mengeksplorasi pengolahan data, skrip otomasi, dan penerapan kecerdasan buatan untuk solusi praktis.',
    items: ['Python', 'Data Analysis', 'Automation', 'Web APIs'],
  },
];

/**
 * Daftar Proyek — Saat ini berisi 1 proyek contoh sementara.
 * Silakan ganti seluruh isinya dengan proyek nyata yang Anda bangun nanti.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'contoh-proyek',
    title: 'Proyek Contoh Pertama',
    category: 'Contoh Sementara',
    year: '2026',
    stack: ['TypeScript', 'Tailwind CSS', 'Eksperimen'],
    role: 'Pembuat Proyek',
    image: '/src/assets/images/project_portfolio_ui_1796088317831.jpg',
    excerpt:
      'Ini adalah entri proyek contoh sementara untuk menguji tampilan kartu, animasi, dan jendela detail sebelum diganti dengan proyek nyata Anda.',
    overview:
      'Slot proyek contoh ini dibuat agar struktur tampilan tetap lengkap dan interaktif. Nantinya Anda bisa mengganti judul, deskripsi, gambar pratinjau, serta tautan repositori langsung dengan proyek asli yang Anda kerjakan.',
    challenge:
      'Menyiapkan struktur tampilan proyek yang rapi dan mudah disesuaikan tanpa perlu mengubah komponen antarmuka utama.',
    solution:
      'Memisahkan data proyek ke dalam daftar objek sederhana sehingga pembaruan proyek nyata bisa dilakukan dengan cepat.',
    highlights: [
      'Mendukung pratinjau modal interaktif beserta detail lengkap',
      'Tata letak otomatis menyesuaikan jumlah proyek yang tersedia',
      'Siap diganti dengan repositori dan demo proyek nyata',
    ],
    repoUrl: 'https://github.com',
  },
];
