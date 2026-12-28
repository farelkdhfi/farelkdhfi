import duonear from '../assets/projectsImg/duonear.webp';
import hakimAI from '../assets/projectsImg/hakimAI.webp';
import javascriptBooks from '../assets/projectsImg/javascriptBooks.webp';
import lampiranCepat from '../assets/projectsImg/lampiranCepatAI.webp';
import magessa from '../assets/projectsImg/magessa.webp';
import monisStudio from '../assets/projectsImg/monis-studio.webp';
import neoBooth from '../assets/projectsImg/neobooth.webp';
import notetily from '../assets/projectsImg/notetily.webp';
import skinAI from '../assets/projectsImg/skinAI.webp';
import skripsimu from '../assets/projectsImg/skripsimu.webp';
import taskFlow from '../assets/projectsImg/taskFlow2.webp';
import tasik from '../assets/projectsImg/tasik.webp';
import tees from '../assets/projectsImg/Tees.webp';
import touchless from '../assets/projectsImg/handVirtualRobot.webp';

/*
 * Every visible string lives here. Text that differs by language is written
 * as { en, id }; names, dates and technologies are plain strings.
 */

export const email = 'farelkadhafi34@gmail.com';

export const socials = [
  { name: 'GitHub', url: 'https://github.com/farelkdhfi' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/setia-farel-muamar-kadhafi' },
  { name: 'X', url: 'https://x.com/farelkdhfi' },
];

const skripsimuMetrics = {
  signups: { en: '1,311', id: '1.311' },
  campuses: '260+',
  score: { en: '4.25/5', id: '4,25/5' },
  ratings: '840+',
  paidOrders: '59',
};

export const ui = {
  meta: {
    title: {
      en: 'Setia Farel Kadhafi, Full Stack Developer',
      id: 'Setia Farel Kadhafi, Full Stack Developer',
    },
    description: {
      en: 'Setia Farel Kadhafi is a full stack developer and co-founder of Skripsimu, building web products with Next.js, TypeScript, Node.js, and PostgreSQL.',
      id: 'Setia Farel Kadhafi adalah full stack developer dan co-founder Skripsimu yang membangun produk web dengan Next.js, TypeScript, Node.js, dan PostgreSQL.',
    },
  },
  nav: {
    skip: { en: 'Skip to content', id: 'Langsung ke konten' },
    work: { en: 'Work', id: 'Karya' },
    skills: { en: 'Skills', id: 'Keahlian' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    contact: { en: 'Contact', id: 'Kontak' },
    openMenu: { en: 'Open menu', id: 'Buka menu' },
    closeMenu: { en: 'Close menu', id: 'Tutup menu' },
    language: { en: 'Language', id: 'Bahasa' },
  },
  hero: {
    title: {
      en: 'I build web products, from the interface down to the database.',
      id: 'Saya membangun produk web, dari antarmuka hingga database.',
    },
    intro: {
      en: `I’m Setia Farel Kadhafi, a full stack developer in Indonesia and co-founder of Skripsimu, a document tool with ${skripsimuMetrics.signups.en} organic sign-ups from ${skripsimuMetrics.campuses} campuses. I’m open to new roles, including remote.`,
      id: `Saya Setia Farel Kadhafi, full stack developer di Indonesia dan co-founder Skripsimu, layanan dokumen dengan ${skripsimuMetrics.signups.id} pendaftar organik dari ${skripsimuMetrics.campuses} kampus. Saya terbuka untuk peran baru, termasuk remote.`,
    },
    work: { en: 'See my work', id: 'Lihat karya' },
    contact: { en: 'Email me', id: 'Kirim email' },
  },
  work: {
    title: { en: 'Selected work', id: 'Karya pilihan' },
    intro: {
      en: 'A commercial product, a real-time platform, a government system, and a machine learning thesis.',
      id: 'Produk komersial, platform real-time, sistem pemerintahan, dan skripsi machine learning.',
    },
    visit: { en: 'Visit site', id: 'Buka situs' },
    internal: {
      en: 'Internal system, so the source and demo aren’t public.',
      id: 'Sistem internal, jadi kode sumber dan demonya tidak dipublikasikan.',
    },
    moreTitle: { en: 'More projects', id: 'Proyek lainnya' },
    pick: { en: 'Pick a card to see the project', id: 'Pilih kartu untuk melihat proyeknya' },
    source: { en: 'Source code', id: 'Kode sumber' },
    close: { en: 'Close', id: 'Tutup' },
  },
  skills: {
    title: { en: 'What I work with', id: 'Yang saya kuasai' },
    intro: {
      en: 'Open an area to see the tools I use there and where I’ve used them.',
      id: 'Buka satu bidang untuk melihat alat yang saya pakai dan contoh penerapannya.',
    },
  },
  experience: {
    title: { en: 'Experience', id: 'Pengalaman' },
    education: { en: 'Education', id: 'Pendidikan' },
    award: { en: 'Award', id: 'Penghargaan' },
    portrait: { en: 'Portrait of Setia Farel Kadhafi', id: 'Foto Setia Farel Kadhafi' },
  },
  contact: {
    title: { en: 'Have a product to build? Let’s talk.', id: 'Punya produk yang ingin dibangun? Mari bicara.' },
    text: {
      en: 'I’m open to full stack and frontend roles with teams in Indonesia and abroad.',
      id: 'Saya terbuka untuk posisi full stack dan frontend, bersama tim di Indonesia maupun luar negeri.',
    },
    copy: { en: 'Copy address', id: 'Salin alamat' },
    copied: { en: 'Copied', id: 'Tersalin' },
    top: { en: 'Back to top', id: 'Kembali ke atas' },
  },
};

export const featuredProjects = [
  {
    title: 'Skripsimu',
    year: '2026',
    role: { en: 'Co-founder and full stack developer', id: 'Co-founder dan full stack developer' },
    summary: {
      en: 'A SaaS that formats academic Word documents, generates presentations, and lets students practice their thesis defense with AI.',
      id: 'SaaS untuk merapikan dokumen Word akademik, membuat presentasi, dan melatih sidang skripsi bersama AI.',
    },
    points: {
      en: [
        'Documents are formatted in the browser with Web Workers, so files stay private.',
        'Orders can be resumed through IndexedDB, and trials are limited by document fingerprint.',
        'Midtrans payments are confirmed by signature-verified webhooks.',
      ],
      id: [
        'Dokumen dirapikan langsung di browser dengan Web Workers, sehingga file tetap privat.',
        'Pesanan bisa dilanjutkan lewat IndexedDB, dan uji coba dibatasi dengan sidik jari dokumen.',
        'Pembayaran Midtrans dikonfirmasi lewat webhook dengan verifikasi signature.',
      ],
    },
    facts: [
      { value: skripsimuMetrics.signups, label: { en: 'organic sign-ups', id: 'pendaftar organik' } },
      { value: skripsimuMetrics.campuses, label: { en: 'campuses', id: 'kampus' } },
      { value: skripsimuMetrics.score, label: { en: `from ${skripsimuMetrics.ratings} ratings`, id: `dari ${skripsimuMetrics.ratings} penilaian` } },
      { value: skripsimuMetrics.paidOrders, label: { en: 'paid orders', id: 'pesanan lunas' } },
    ],
    tech: ['Next.js', 'TypeScript', 'Web Workers', 'IndexedDB', 'PostgreSQL', 'Prisma', 'Midtrans', 'Jest', 'Playwright', 'GitHub Actions'],
    image: skripsimu,
    url: 'https://skripsimu.com/',
    links: [],
  },
  {
    title: 'DUONEAR',
    year: '2026',
    role: { en: 'Independent project', id: 'Proyek mandiri' },
    summary: {
      en: 'A bilingual platform for couples with an AI assistant, shared features, real-time multiplayer games, and subscriptions.',
      id: 'Platform dua bahasa untuk pasangan dengan asisten AI, fitur bersama, game multiplayer real-time, dan langganan.',
    },
    points: {
      en: [
        'Multiplayer runs on server-side timers, row-level locking, and protected secret words.',
        'Subscription payments settle once, even when a webhook arrives twice.',
        'Row Level Security keeps each couple’s data separate.',
      ],
      id: [
        'Multiplayer berjalan dengan timer di server, row-level locking, dan kata rahasia yang terlindungi.',
        'Pembayaran langganan hanya diproses sekali, meski webhook datang dua kali.',
        'Row Level Security memisahkan data tiap pasangan.',
      ],
    },
    facts: [
      { value: { en: '1,238', id: '1.238' }, label: { en: 'automated tests across validation runs', id: 'tes otomatis di seluruh proses validasi' } },
      { value: { en: '1,012', id: '1.012' }, label: { en: 'bilingual database entries', id: 'entri database dua bahasa' } },
      { value: '14', label: { en: 'dependency vulnerabilities resolved', id: 'celah keamanan dependensi diperbaiki' } },
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Deno', 'TanStack Query', 'Mayar.id', 'Playwright', 'Docker', 'Sentry'],
    image: duonear,
    url: 'https://duonear.com/',
    links: [{ label: { en: 'Source code', id: 'Kode sumber' }, url: 'https://github.com/farelkdhfi/duonear' }],
  },
  {
    title: 'Magessa',
    year: '2025',
    role: { en: 'Internship at Bappelitbangda Kota Tasikmalaya', id: 'Magang di Bappelitbangda Kota Tasikmalaya' },
    summary: {
      en: 'A digital correspondence system that replaced paper-based workflows, built in a three-person team alongside two UI/UX designers.',
      id: 'Sistem persuratan digital yang menggantikan alur kerja berbasis kertas, dibangun dalam tim tiga orang bersama dua desainer UI/UX.',
    },
    points: {
      en: [
        'Letters move between five roles, with every transition validated on the server and logged.',
        'It generates PDF disposition sheets and runs a QR-code guestbook.',
      ],
      id: [
        'Surat berpindah di antara lima peran, dan setiap transisi divalidasi di server serta dicatat.',
        'Sistem ini membuat lembar disposisi PDF dan menjalankan buku tamu dengan QR code.',
      ],
    },
    facts: [
      { value: '80+', label: { en: 'REST API endpoints', id: 'endpoint REST API' } },
      { value: '9', label: { en: 'modules', id: 'modul' } },
      { value: '19', label: { en: 'database tables', id: 'tabel database' } },
      { value: '5', label: { en: 'user roles', id: 'peran pengguna' } },
    ],
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'JWT', 'Puppeteer'],
    image: magessa,
    url: null,
    links: [],
  },
  {
    title: 'SkinAI',
    year: '2026',
    role: { en: 'Undergraduate thesis', id: 'Skripsi' },
    summary: {
      en: 'Skin analysis from a photo, with a React frontend, an Express gateway of 15 endpoints, and a FastAPI model service.',
      id: 'Analisis kulit dari foto, dengan frontend React, gateway Express berisi 15 endpoint, dan layanan model FastAPI.',
    },
    points: {
      en: [
        'MediaPipe finds the facial regions, MobileNetV2 classifies them, and Grad-CAM shows what the model looked at.',
        'The services run in Docker on a VPS.',
      ],
      id: [
        'MediaPipe mendeteksi area wajah, MobileNetV2 mengklasifikasikannya, dan Grad-CAM menunjukkan bagian yang dilihat model.',
        'Semua layanan berjalan dengan Docker di sebuah VPS.',
      ],
    },
    facts: [],
    tech: ['React', 'Express.js', 'FastAPI', 'Supabase', 'MediaPipe', 'TensorFlow/Keras', 'Docker'],
    image: skinAI,
    url: 'https://skinai.my.id/',
    links: [
      { label: 'Frontend', url: 'https://github.com/farelkdhfi/skinai-fe' },
      { label: 'API gateway', url: 'https://github.com/farelkdhfi/skinai-be' },
      { label: { en: 'ML service', id: 'Layanan ML' }, url: 'https://github.com/farelkdhfi/skinai-ml' },
    ],
  },
];

/*
 * `card` is the front of the project's card on the wheel: its name split into
 * lines, and a background and text colour taken from the project's own site.
 */
export const moreProjects = [
  {
    title: 'MONIS Studio',
    card: { lines: ['MONIS', 'Studio'], ground: '#264536', ink: '#f4f6ef' },
    tech: ['Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS'],
    year: '2026',
    image: monisStudio,
    url: 'https://github.com/farelkdhfi/monis-studio',
    desc: {
      en: 'A 3D configurator for renting a furnished workspace, built for a frontend developer challenge.',
      id: 'Konfigurator 3D untuk menyewa ruang kerja lengkap, dibuat untuk tantangan frontend developer.',
    },
  },
  {
    title: 'HakimAI',
    card: { lines: ['Hakim', 'AI'], ground: '#b01f29', ink: '#fff' },
    tech: ['Next.js', 'React Three Fiber', 'Groq', 'ONNX Runtime', 'Zustand'],
    year: '2026',
    image: hakimAI,
    url: 'https://courtroom-ai-simulator.vercel.app/',
    desc: {
      en: 'A courtroom simulator where you play judge, prosecutor, lawyer, or defendant against AI.',
      id: 'Simulator ruang sidang tempat Anda berperan sebagai hakim, jaksa, pengacara, atau terdakwa bersama AI.',
    },
  },
  {
    title: 'TouchlessOS',
    card: { lines: ['Touchless', 'OS'], ground: '#2456d6', ink: '#fff' },
    tech: ['React', 'React Three Fiber', 'MediaPipe', 'Tailwind CSS'],
    year: '2025',
    image: touchless,
    url: 'https://hand-robot-virtual-3d.vercel.app/',
    desc: {
      en: 'A 3D dashboard and robotic hand controlled by real-time hand tracking.',
      id: 'Dasbor 3D dan tangan robot yang dikendalikan lewat pelacakan tangan real-time.',
    },
  },
  {
    title: 'LampiranCepat.AI',
    card: { lines: ['Lampiran', 'Cepat.AI'], ground: '#0b0b0b', ink: '#fff' },
    tech: ['Next.js', 'TypeScript', 'Gemini', 'Docxtemplater'],
    year: '2025',
    image: lampiranCepat,
    url: 'https://lampiran-cepat-ai.vercel.app/',
    desc: {
      en: 'Turns photos of receipts and invoices into eight editable administrative documents.',
      id: 'Mengubah foto kuitansi dan faktur menjadi delapan dokumen administrasi yang bisa diedit.',
    },
  },
  {
    title: 'Notetily',
    card: { lines: ['Notetily'], ground: '#f7f7f5', ink: '#0b0b0b' },
    tech: ['Next.js', 'TypeScript', 'Supabase', 'TanStack Query', 'Tiptap', 'React Flow'],
    year: '2025',
    image: notetily,
    url: 'https://notetily.vercel.app/',
    desc: {
      en: 'Connected notes with a graph view, and a cleanup tool for duplicate or inactive ones.',
      id: 'Catatan yang saling terhubung dalam graf, dengan alat untuk merapikan yang duplikat atau tidak aktif.',
    },
  },
  {
    title: 'NeoBooth',
    card: { lines: ['Neo', 'Booth'], ground: '#d3cec7', ink: '#141414' },
    tech: ['React', 'MediaPipe', 'Framer Motion', 'Tailwind CSS'],
    year: '2025',
    image: neoBooth,
    url: 'https://github.com/farelkdhfi/photo-booth-app',
    desc: {
      en: 'A photo booth in the browser with background segmentation and face tracking.',
      id: 'Photo booth di browser dengan segmentasi latar dan pelacakan wajah.',
    },
  },
  {
    title: 'TaskFlow',
    card: { lines: ['Task', 'Flow'], ground: '#1a1538', ink: '#d5ceff' },
    tech: ['React', 'Zustand', 'dnd-kit', 'Tailwind CSS'],
    year: '2025',
    image: taskFlow,
    url: 'https://github.com/farelkdhfi/task-flow',
    desc: {
      en: 'A drag-and-drop Kanban board that saves in the browser.',
      id: 'Papan Kanban drag-and-drop yang tersimpan di browser.',
    },
  },
  {
    title: 'JavaScript Books',
    card: { lines: ['JavaScript', 'Books'], ground: '#ecd678', ink: '#141414' },
    tech: ['React', 'PrismJS', 'Framer Motion', 'Tailwind CSS'],
    year: '2025',
    image: javascriptBooks,
    url: 'https://github.com/farelkdhfi/javascript-books',
    desc: {
      en: 'JavaScript lessons with a built-in code editor.',
      id: 'Pelajaran JavaScript dengan editor kode bawaan.',
    },
  },
  {
    title: 'TEES E-Commerce',
    card: { lines: ['TEES'], ground: '#1f7a5a', ink: '#fff' },
    tech: ['React', 'GSAP', 'Swiper', 'Tailwind CSS'],
    year: '2025',
    image: tees,
    url: 'https://tees-lombawdc.vercel.app/',
    desc: {
      en: 'A clothing storefront designed for a web development competition.',
      id: 'Tampilan toko pakaian untuk kompetisi pengembangan web.',
    },
  },
  {
    title: 'Tasikmalaya Smart City',
    card: { lines: ['Tasikmalaya', 'Smart City'], ground: '#ee9434', ink: '#141414' },
    tech: ['React', 'Three.js', 'Leaflet', 'Recharts', 'Tailwind CSS'],
    year: '2024',
    image: tasik,
    url: 'https://github.com/farelkdhfi/tasikmalaya-smart-city',
    desc: {
      en: 'A city operations dashboard, awarded 2nd Honorable Mention at FIT Competition 2024.',
      id: 'Dasbor operasional kota, peraih 2nd Honorable Mention di FIT Competition 2024.',
    },
  },
];

/** Ids match the liquid's forms in src/liquid/liquid.js. */
export const skillLayers = [
  {
    id: 'interface',
    title: { en: 'Interface', id: 'Antarmuka' },
    text: {
      en: 'Typed, responsive interfaces, from Skripsimu’s in-browser document tools to the 3D room editor in MONIS Studio.',
      id: 'Antarmuka yang typed dan responsif, dari alat dokumen Skripsimu di browser sampai editor ruangan 3D di MONIS Studio.',
    },
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'React Hook Form', 'Zod'],
  },
  {
    id: 'api',
    title: { en: 'API and integrations', id: 'API dan integrasi' },
    text: {
      en: 'Endpoints, payments, and AI services, including Magessa’s 80+ endpoints and DUONEAR’s tool-calling assistant.',
      id: 'Endpoint, pembayaran, dan layanan AI, termasuk 80+ endpoint di Magessa dan asisten tool-calling di DUONEAR.',
    },
    skills: ['Node.js', 'Express.js', 'FastAPI', 'JWT', 'Midtrans', 'Mayar.id', 'Groq', 'OpenRouter'],
  },
  {
    id: 'data',
    title: { en: 'Data', id: 'Data' },
    text: {
      en: 'Schemas, transactions, and access rules kept in the database, like the locking behind DUONEAR’s multiplayer.',
      id: 'Skema, transaksi, dan aturan akses yang dijaga di database, seperti mekanisme locking di multiplayer DUONEAR.',
    },
    skills: ['PostgreSQL', 'Supabase', 'Prisma', 'Row Level Security', 'Realtime'],
  },
  {
    id: 'delivery',
    title: { en: 'Testing and delivery', id: 'Pengujian dan rilis' },
    text: {
      en: 'What keeps it all together: unit to end-to-end tests, CI, containers, and error monitoring.',
      id: 'Yang menjaga semuanya tetap utuh: tes dari unit hingga end-to-end, CI, container, dan pemantauan error.',
    },
    skills: ['Jest', 'Vitest', 'Playwright', 'GitHub Actions', 'Docker', 'Sentry', 'Vercel'],
  },
];

export const jobs = [
  {
    company: 'Skripsimu',
    role: { en: 'Co-founder and full stack developer', id: 'Co-founder dan full stack developer' },
    period: { en: 'Sep 2026 to present', id: 'Sep 2026 sampai sekarang' },
    place: 'Indonesia',
    points: {
      en: [
        `Reached ${skripsimuMetrics.signups.en} organic sign-ups from ${skripsimuMetrics.campuses} campuses and ${skripsimuMetrics.paidOrders} paid orders by December 2026. Skripsimu averaged ${skripsimuMetrics.score.en} from ${skripsimuMetrics.ratings} ratings.`,
        'Designed the in-browser DOCX formatting engine and AI-powered thesis defense practice.',
        'Built resumable orders, trial controls, verified payment webhooks, partner pricing, and admin analytics.',
        'Configured GitHub Actions to run 106 automated tests (100 Jest and 6 Playwright).',
      ],
      id: [
        `Hingga Desember 2026, Skripsimu mencatat ${skripsimuMetrics.signups.id} pendaftar organik dari ${skripsimuMetrics.campuses} kampus dan ${skripsimuMetrics.paidOrders} pesanan lunas. Nilai rata-ratanya ${skripsimuMetrics.score.id} dari ${skripsimuMetrics.ratings} penilaian.`,
        'Merancang mesin pemformat DOCX di browser dan latihan sidang skripsi berbasis AI.',
        'Membangun pesanan yang bisa dilanjutkan, pembatasan uji coba, webhook pembayaran terverifikasi, harga mitra, dan analitik admin.',
        'Mengatur GitHub Actions untuk menjalankan 106 tes otomatis (100 Jest dan 6 Playwright).',
      ],
    },
  },
  {
    company: 'Bappelitbangda Kota Tasikmalaya',
    role: { en: 'IT intern', id: 'Magang IT' },
    period: { en: 'Jun to Jul 2025', id: 'Jun sampai Jul 2025' },
    place: 'Tasikmalaya, Indonesia',
    points: {
      en: [
        'Developed Magessa in a three-person team alongside two UI/UX designers.',
        'Built 80+ REST API endpoints across 9 modules and 19 tables, with multi-level disposition workflows for five roles.',
        'Added server-validated status changes, audit trails, role and ownership checks, and login rate limiting.',
        'Developed PDF disposition sheets, a QR-code guestbook, and multi-file upload rollback.',
      ],
      id: [
        'Mengembangkan Magessa dalam tim tiga orang bersama dua desainer UI/UX.',
        'Membangun 80+ endpoint REST API di 9 modul dan 19 tabel, dengan alur disposisi bertingkat untuk lima peran.',
        'Menambahkan perubahan status yang divalidasi server, jejak audit, pemeriksaan peran dan kepemilikan, serta pembatasan percobaan login.',
        'Mengembangkan lembar disposisi PDF, buku tamu QR code, dan rollback unggahan multi-file.',
      ],
    },
  },
];

export const education = {
  title: 'Universitas Siliwangi',
  detail: { en: 'Bachelor’s degree in Informatics, 2026', id: 'Sarjana Informatika, 2026' },
};

export const award = {
  title: { en: '2nd Honorable Mention, Web Development', id: '2nd Honorable Mention, Web Development' },
  detail: {
    en: 'FIT Competition 2024, Satya Wacana Christian University, Salatiga',
    id: 'FIT Competition 2024, Universitas Kristen Satya Wacana, Salatiga',
  },
};
