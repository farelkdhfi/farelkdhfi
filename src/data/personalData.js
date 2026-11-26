import Tees from '../assets/projectsImg/Tees.png';
import Magessa from '../assets/projectsImg/magessa.png';
import SkinAI from '../assets/projectsImg/skinAI.png';
import HandVirtual from '../assets/projectsImg/handVirtualRobot.png';
import TasteAI from '../assets/projectsImg/tasteAI.png';
import JavascriptBooks from '../assets/projectsImg/javascriptBooks.png';
import TaskFlow from '../assets/projectsImg/taskFlow2.png';
import NeoBooth from '../assets/projectsImg/neobooth.png';
import Notetily from '../assets/projectsImg/notetily.png';
import Duonear from '../assets/projectsImg/duonear.png';
import LampiranCepat from '../assets/projectsImg/lampiranCepatAI.png';
import HakimAI from '../assets/projectsImg/hakimAI.png';
import Skripsimu from '../assets/projectsImg/skripsimu.png';

export const personalData = [
  {
    label: 'System Status',
    value: 'Online',
    color: 'text-emerald-500',
  },
  {
    label: 'Availability',
    value: 'Open for Work',
    color: 'text-white',
  },
  {
    label: 'Location',
    value: 'Indonesia',
    color: 'text-neutral-400',
  },
  {
    label: 'Work Preference',
    value: 'Remote-Ready',
    color: 'text-neutral-400',
  },
];

export const skillsData = [
  {
    name: 'React.js',
    level: 90,
    category: 'Frontend',
  },
  {
    name: 'Next.js',
    level: 90,
    category: 'Frontend',
  },
  {
    name: 'TypeScript',
    level: 88,
    category: 'Language',
  },
  {
    name: 'JavaScript',
    level: 90,
    category: 'Language',
  },
  {
    name: 'Vite',
    level: 85,
    category: 'Frontend',
  },
  {
    name: 'Tailwind CSS',
    level: 88,
    category: 'Frontend',
  },
  {
    name: 'Framer Motion',
    level: 75,
    category: 'Frontend',
  },
  {
    name: 'TanStack Query',
    level: 85,
    category: 'Frontend',
  },
  {
    name: 'React Hook Form',
    level: 85,
    category: 'Frontend',
  },
  {
    name: 'Zod',
    level: 80,
    category: 'Frontend',
  },
  {
    name: 'Node.js',
    level: 80,
    category: 'Backend',
  },
  {
    name: 'Express.js',
    level: 80,
    category: 'Backend',
  },
  {
    name: 'FastAPI',
    level: 65,
    category: 'Backend',
  },
  {
    name: 'Supabase',
    level: 85,
    category: 'Backend & Database',
  },
  {
    name: 'PostgreSQL',
    level: 80,
    category: 'Database',
  },
  {
    name: 'Prisma',
    level: 75,
    category: 'Database',
  },
  {
    name: 'Vitest',
    level: 70,
    category: 'Testing',
  },
  {
    name: 'Jest',
    level: 65,
    category: 'Testing',
  },
  {
    name: 'Python',
    level: 60,
    category: 'AI/ML',
  },
  {
    name: 'TensorFlow/Keras',
    level: 65,
    category: 'AI/ML',
  },
  {
    name: 'MediaPipe',
    level: 70,
    category: 'AI/ML',
  },
  {
    name: 'MobileNetV2',
    level: 65,
    category: 'AI/ML',
  },
  {
    name: 'Groq API',
    level: 80,
    category: 'AI Integration',
  },
  {
    name: 'OpenRouter API',
    level: 80,
    category: 'AI Integration',
  },
  {
    name: 'Gemini API',
    level: 75,
    category: 'AI Integration',
  },
  {
    name: 'Git & GitHub',
    level: 85,
    category: 'Tools',
  },
  {
    name: 'GitHub Actions',
    level: 75,
    category: 'DevOps',
  },
  {
    name: 'Docker',
    level: 65,
    category: 'DevOps',
  },
  {
    name: 'Web Workers',
    level: 75,
    category: 'Web Technologies',
  },
  {
    name: 'IndexedDB',
    level: 75,
    category: 'Web Technologies',
  },
  {
    name: 'Figma',
    level: 90,
    category: 'UI Design',
  },
];

export const projectsData = [
  {
    id: 1,
    title: 'Skripsimu',
    category: 'SaaS & Document Automation',
    year: '2026',
    label: 'Personal Project',
    desc: 'Full-stack thesis formatting and defense preparation SaaS for university students. Automatically formats Word documents to academic standards, generates presentation slides, and provides timed thesis-defense practice with a virtual AI examiner. Features privacy-first in-browser DOCX processing through Web Workers, a resumable order system, Midtrans payment integration, and a multi-tier partner program.',
    tech: [
      'Next.js',
      'React',
      'TypeScript',
      'Web Workers',
      'IndexedDB',
      'Supabase',
      'PostgreSQL',
      'Prisma',
      'Midtrans',
      'Vitest',
    ],
    image: Skripsimu,
    url: 'https://skripsimu.com/',
  },

  {
    id: 2,
    title: 'Duonear',
    category: 'Full-Stack & Real-Time Application',
    year: '2026',
    label: 'Personal Project',
    desc: 'Full-stack LDR relationship platform independently designed and deployed end-to-end, serving five couples. Features shared goals and savings tracking, daily mood check-ins, AI-powered debate mediation, an AI assistant with multi-source tool calling, and real-time Draw & Guess. Implements a Free/Plus/Pro subscription system with trial management and Mayar.id payments, webhook-driven activation, concurrency-safe PostgreSQL RPCs, and comprehensive row-level security.',
    tech: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'TanStack Query',
      'Tailwind CSS',
      'Framer Motion',
      'Groq API',
      'OpenRouter API',
      'Supabase Edge Functions',
      'Zod',
      'React Hook Form',
      'Mayar.id',
      'GitHub Actions',
      'Vercel',
    ],
    image: Duonear,
    url: 'https://duonear.com/',
  },

  {
    id: 3,
    title: 'SkinAI',
    category: 'AI & Computer Vision',
    year: '2026',
    label: 'Thesis Project',
    desc: 'AI-powered skin analysis platform with live webcam capture and image upload workflows. Implements MediaPipe-based facial region detection and cropping across four facial zones, integrated with a MobileNetV2 machine learning service through FastAPI. Visualizes patch-level skin classification results using interactive heatmaps and a composite facial condition map.',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'FastAPI',
      'Supabase',
      'TanStack Query',
      'MediaPipe',
      'MobileNetV2',
      'TensorFlow/Keras',
    ],
    image: SkinAI,
    url: 'https://skinai.my.id/',
  },
];

export const additionalProjects = [
  {
    title: 'Magessa',
    image: Magessa,
    year: '2025',
    desc: 'Internal full-stack government application independently developed during a two-month internship, replacing manual paper-based correspondence processes. Features role-based document management and disposition workflows across five user roles, internal social-style documentation, and a QR-code-based guestbook system.',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'Supabase',
      'QR Code',
    ],
    url: 'https://magessa.vercel.app/',
  },

  {
    title: 'LampiranCepat.AI',
    image: LampiranCepat,
    year: '2025',
    desc: 'AI document automation platform that converts receipt and invoice images into eight editable administrative documents, with vendor-based document consolidation and Word/PDF export.',
    tech: [
      'Next.js',
      'TypeScript',
      'Gemini API',
      'OpenRouter API',
    ],
    url: 'https://lampiran-cepat-ai.vercel.app/',
  },

  {
    title: 'HakimAI',
    image: HakimAI,
    year: '2026',
    desc: 'Interactive AI courtroom simulator where users can create or select legal cases and assume roles such as judge, prosecutor, lawyer, or defendant in turn-based courtroom conversations.',
    tech: [
      'Next.js',
      'TypeScript',
      'Groq API',
    ],
    url: 'https://courtroom-ai-simulator.vercel.app/',
  },

  {
    title: 'Notetily',
    image: Notetily,
    year: '2025',
    desc: 'Knowledge management app with connected note graphs, folders, favorites, archives, search, and a cleanup system for detecting duplicate, untitled, unorganized, and inactive notes.',
    tech: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'TanStack Query',
      'React Hook Form',
      'Zod',
    ],
    url: 'https://notetily.vercel.app/',
  },

  {
    title: 'TouchlessOS',
    image: HandVirtual,
    year: '2025',
    desc: 'Interactive 3D dashboard controlled through real-time hand tracking, featuring gesture recognition, a robotic hand model, physics-based objects, and dynamic performance modes.',
    tech: [
      'React.js',
      'MediaPipe',
      'Three.js',
      'React Three Fiber',
      'WebGL',
    ],
    url: 'https://hand-robot-virtual-3d.vercel.app/',
  },

  {
    title: 'TasteAI',
    image: TasteAI,
    year: '2025',
    desc: 'AI-powered culinary assistant that generates recipes, provides nutritional information, supports follow-up questions, and offers voice-based recipe playback.',
    tech: [
      'React.js',
      'Tailwind CSS',
      'Groq API',
    ],
    url: 'https://tasteai-recipe-assistant.vercel.app/',
  },

  {
    title: 'Photo Booth App',
    image: NeoBooth,
    year: '2025',
    desc: 'Interactive web-based photo booth application allowing users to capture moments with custom frames and filters directly from the browser.',
    tech: [
      'React.js',
      'Tailwind CSS',
      'Three.js',
    ],
    url: 'https://photo-booth-app-sigma.vercel.app/',
  },

  {
    title: 'TaskFlow',
    image: TaskFlow,
    year: '2025',
    desc: 'Modern productivity application designed to manage tasks and organize workflows through a clean and intuitive interface.',
    tech: [
      'React.js',
      'Tailwind CSS',
      'Three.js',
    ],
    url: 'https://task-flow-pink-omega.vercel.app/',
  },

  {
    title: 'JavaScript Books',
    image: JavascriptBooks,
    year: '2025',
    desc: 'Curated digital library and documentation platform built to track and showcase a journey through JavaScript concepts and learning materials.',
    tech: [
      'React.js',
      'Tailwind CSS',
      'JavaScript',
    ],
    url: 'https://javascript-books.vercel.app/',
  },

  {
    title: 'TEES E-Commerce',
    image: Tees,
    year: '2025',
    desc: 'Frontend e-commerce experience created for a web development competition, focused on apparel browsing and a modern shopping interface.',
    tech: [
      'React.js',
      'Tailwind CSS',
      'UI Design',
    ],
    url: 'https://tees-lombawdc.vercel.app/',
  },
];

export const experiencesData = [
  {
    role: 'IT Intern',
    company: 'Bappelitbangda Kota Tasikmalaya',
    period: 'Jun 2025 — Jul 2025',
    location: 'Tasikmalaya, Indonesia',
    achievements: [
      'Sole developer of Magessa, an internal full-stack web application for digital correspondence and organizational information management, delivered within a two-month internship.',
      'Built a role-based document management and disposition workflow supporting five user roles: Admin, Head, Secretary, Division Head, and Staff.',
      'Delivered an application replacing manual paper-based processes, used daily by government staff across multiple departments.',
      'Developed internal social-style documentation features and a QR-code-based guestbook system using React.js, Node.js, Express.js, and Supabase.',
    ],
  },
];

export const awardsData = [
  {
    title: '2nd Honorable Mention — Web Development',
    event: 'FIT Competition 2024',
    year: '2024',
    location: 'Satya Wacana Christian University, Salatiga',
    desc: 'Received 2nd Honorable Mention in the Web Development category for the theme "Idea to Action: Creating Sustainable Solution for Smart City".',
  },
];

export const socialMediaLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/farelkdhfi',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/setia-farel-muamar-kadhafi',
  },
  {
    name: 'X',
    url: 'https://x.com/farelkdhfi',
  },
];