import type { LanguageCode } from '../hooks/useLanguage';
import { NAV_ITEMS, PROFILE, PROJECTS, QUOTE } from './portfolio';
import type { NavItem, ProfileInfo, ProjectItem, QuoteInfo } from '../types/portfolio';

const NAV_LABELS_EN: Record<string, string> = {
  profil: 'PROFILE',
  karya: 'PROJECTS',
  prinsip: 'PRINCIPLE',
  kontak: 'CONTACT',
};

const PROJECT_TRANSLATIONS_EN: Record<
  string,
  { title: string; summary: string; alt: string }
> = {
  'proyek-01': {
    title: 'Go Turtles',
    summary:
      'Go-Turtles is a web platform built to support sea turtle conservation at Pangumbahan Beach, Ujung Genteng, Sukabumi. It serves as an information hub, educational resource, and interactive bridge between the public and conservation teams for ecotourism and funding.',
    alt: 'Go Turtles project preview',
  },
  'proyek-02': {
    title: 'Hakordia Bedas Run 2026',
    summary:
      'Official event management and registration platform for the 2026 International Anti-Corruption Day (HAKORDIA) run in Bandung Regency. Built to handle structured high-volume registration for general participants, civil servants, and participants with disabilities.',
    alt: 'Hakordia Bedas Run 2026 project preview',
  },
  'proyek-03': {
    title: 'Employee Performance Appraisal System',
    summary:
      'Internal web portal that digitizes and automates employee performance reviews using the Analytical Hierarchy Process (AHP) method, replacing manual spreadsheet tracking with a measurable, objective, and auditable workflow.',
    alt: 'Employee Performance Appraisal System project preview',
  },
  'proyek-04': {
    title: 'Offline Tutoring Management System',
    summary:
      'SIMBEL is a web platform managing in-person Edutech and Cybersecurity tutoring workflows for students, university learners, and school groups at YukMari Project. It unifies registration, venue and session scheduling, WhatsApp admin confirmation, class tracking, and attendance in one structured flow.',
    alt: 'Offline Tutoring Management System project preview',
  },
  'proyek-05': {
    title: 'New Branch Location Decision System',
    summary:
      'Decision support web application helping managers evaluate and map candidate branch locations using the TOPSIS (Technique for Order of Preference by Similarity to Ideal Solution) method with interactive map visualization.',
    alt: 'New Branch Location Decision System project preview',
  },
  'proyek-06': {
    title: 'Smart Livestock Monitoring System',
    summary:
      'Integrated Internet of Things (IoT) platform for real-time environmental monitoring and risk mitigation in livestock barns. Built to keep barn conditions stable and support animal welfare through data-driven early alerts.',
    alt: 'Smart Livestock Monitoring System project preview',
  },
  'proyek-07': {
    title: 'Noshy',
    summary:
      'NOSHY (Cafe Archive) is a modern cafe directory helping visitors find the best spots for coffee, relaxing, and working from cafes (WFC) in Bandung without needing to create an account.',
    alt: 'Noshy project preview',
  },
  'proyek-08': {
    title: 'HMIF UNIKOM',
    summary:
      'Organizational website introducing HMIF Unikom while streamlining internal operations including cashflow tracking, secretariat administration, attendance, and dynamic division events.',
    alt: 'HMIF UNIKOM project preview',
  },
  'proyek-09': {
    title: 'Innoventure 2025',
    summary:
      'Competition web platform featuring the event landing page, participant submission uploads, live leaderboard, and judge scoring system.',
    alt: 'Innoventure 2025 project preview',
  },
};

export function getNavItems(language: LanguageCode): NavItem[] {
  if (language === 'id') return NAV_ITEMS;
  return NAV_ITEMS.map((item) => ({
    ...item,
    label: NAV_LABELS_EN[item.id] ?? item.label,
  }));
}

export function getProfile(language: LanguageCode): ProfileInfo {
  if (language === 'id') return PROFILE;
  return {
    ...PROFILE,
    verticalAccent: 'PORTFOLIO',
    creditLine: `Portfolio by ${PROFILE.name}`,
    greetingPrefix: "Hello, I'm",
    bio: 'I am a Computer Science graduate focused on Full-Stack Web Development (React.js, Next.js, Laravel, TypeScript, Tailwind CSS, and database architecture). I have hands-on experience building end-to-end web applications from backend systems to user interfaces for government, education, decision support, and conservation platforms. Certified as a BNSP Data Analyst with additional experience in IoT, C++, and Python, I am also accustomed to leading teams to deliver reliable, functional, and user-friendly digital solutions.',
    portraitNoteLeft: 'NO. 001 / PORTRAIT',
    portraitNoteRight: 'EDITION 2026',
    metadata: [
      { label: 'NAME', value: 'Rifqi Muhammad Hamzah' },
      { label: 'LOCATION', value: 'Bandung, Indonesia' },
      { label: 'ROLE', value: 'Full-Stack Web Developer' },
    ],
    heroVisual: {
      ...PROFILE.heroVisual,
      alt: 'Geometric wireframe portrait of Rifqi Muhammad Hamzah',
    },
    profileVisual: {
      ...PROFILE.profileVisual,
      alt: 'Geometric wireframe profile portrait of Rifqi Muhammad Hamzah',
    },
  };
}

export function getProjects(language: LanguageCode): ProjectItem[] {
  if (language === 'id') return PROJECTS;
  return PROJECTS.map((project) => {
    const tr = PROJECT_TRANSLATIONS_EN[project.id];
    if (!tr) return project;
    return {
      ...project,
      title: tr.title,
      summary: tr.summary,
      image: {
        ...project.image,
        alt: tr.alt,
      },
    };
  });
}

export function getQuote(language: LanguageCode): QuoteInfo {
  if (language === 'id') return QUOTE;
  return {
    ...QUOTE,
    eyebrow: '03 / WORK PRINCIPLE',
    highlightText: 'Good design never feels complicated,',
    mutedText: "it simply makes the user's goal clear.",
  };
}

export const UI_COPY = {
  en: {
    skipToMain: 'Skip to main content',
    preloader: {
      ariaLabel: 'Loading portfolio',
      loadingAssets: 'LOADING ASSETS...',
      fontsLabel: 'TYPOGRAPHY & FONTS',
      documentLabel: 'MAIN DOCUMENT',
      readyLabel: 'READY // 準備完了',
      assetCounter: 'ASSETS',
      skip: 'Skip',
    },
    nav: {
      backToTop: (signature: string) => `Back to top, ${signature}`,
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      mobileDialogAria: 'Navigation menu',
      mobileIndexLabel: '[MOKUROKU // INDEX]',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      darkText: 'Dark',
      lightText: 'Light',
      switchLangAria: 'Switch language to Indonesian',
      langShort: 'EN',
      menuOpen: 'Close',
      menuClosed: 'Menu',
      activeBadge: '[ACTIVE]',
    },
    hero: {
      techStackAria: 'Core technology stack',
    },
    profile: {
      chapterLabel: '01 PROFILE',
      scrollLabel: 'SCROLL',
      portraitHeader: 'PROFILE PORTRAIT',
      summaryHeader: 'PROFILE SUMMARY',
      introEyebrow: 'INTRODUCTION',
      officialBioFooter: 'OFFICIAL BIO',
      credentials: [
        { kanji: '学', label: 'B.Sc. Computer Science' },
        { kanji: '証', label: 'BNSP Data Analyst' },
        { kanji: '導', label: 'Full-Stack & Team Lead' },
      ],
    },
    works: {
      chapterLabel: '02 PROJECTS',
      archiveLabel: 'ARCHIVE',
      countSuffix: 'PROJECTS',
      eyebrow: 'ENGINEERING & SYSTEM PORTFOLIO',
      headingLead: 'Selected',
      headingItalic: 'projects',
      guidePrefix: 'Hover over the frame to slide open the ',
      guideEm: 'Fusuma',
      guideSuffix: ' doors and inspect each full project preview.',
      stackAria: (title: string) => `Technologies used in ${title}`,
      privateAria: (title: string) =>
        `Access status for ${title}: Private Project (Internal Access)`,
      privateLabel: 'Private Project',
      openAria: (title: string) => `Open project ${title}`,
      openLabel: 'Open Project',
    },
    quote: {
      chapterLabel: '03 PRINCIPLE',
    },
    contact: {
      chapterLabel: '04 CONTACT',
      pavilionHeader: 'FUMI-BAKO // CORRESPONDENCE BOX',
      openStatus: 'OPEN FOR COLLABORATION',
      eyebrow: '[ICHI-GO ICHI-E // 一期一会 ・ DISCUSSION & PROJECTS]',
      headingLine1: 'Thanks for',
      headingLine2: 'stopping by!',
      introPre: 'Interested in discussing ',
      introEm: 'full-stack',
      introPost:
        ' web development, system architecture, or a new collaboration? Send a direct note through the plaques below.',
      directMailLabel: 'DIRECT MAIL // DENSHIN',
      openForm: 'Open Message Form',
      closeForm: 'Close Message Form',
      copyEmail: 'Copy Email Address',
      emailCopied: 'Email Copied',
      copySuccess: (email: string) => `Email address ${email} copied to clipboard.`,
      copyFallback: (email: string) =>
        `Automatic copy is unavailable. Reach out directly at ${email}.`,
      channelsHeader: 'COMMUNICATION CHANNELS',
      sendMailLabel: 'SEND EMAIL',
      channelsCount: '04 CHANNELS',
      formHeader: 'SHOIN FUMI // CORRESPONDENCE SHEET',
      successTitle: 'Message ready to send',
      successBodyPrefix: 'Click the plaque below to open a pre-filled email draft to ',
      openEmailApp: 'Open in Email App',
      writeNew: 'Write Another Message',
      fieldName: 'Your Name',
      fieldNamePlaceholder: 'Your full name',
      fieldEmail: 'Email Address',
      fieldEmailPlaceholder: 'name@email.com',
      fieldMessage: 'Message',
      fieldMessagePlaceholder:
        'Briefly share your project or what you would like to discuss...',
      submitting: 'Preparing message...',
      submit: 'Prepare Message',
      errName: 'Please enter at least 2 characters for your name.',
      errEmail: 'Please enter a valid email address (example: name@email.com).',
      errMessage: 'Please write at least 10 characters so the context is clear.',
      mailtoSubject: (name: string) => `Portfolio Inquiry from ${name || 'Visitor'}`,
      mailtoBody: (name: string, email: string, msg: string) =>
        `Name: ${name}\nEmail: ${email}\n\n${msg}`,
      backToTop: 'Back to Top',
      editionFooter: 'EDITION 2026 // BANDUNG',
    },
  },
  id: {
    skipToMain: 'Lewati ke konten utama',
    preloader: {
      ariaLabel: 'Memuat portofolio',
      loadingAssets: 'MEMUAT ASET...',
      fontsLabel: 'TIPOGRAFI & FONT',
      documentLabel: 'DOKUMEN UTAMA',
      readyLabel: 'SIAP // 準備完了',
      assetCounter: 'ASET',
      skip: 'Lewati',
    },
    nav: {
      backToTop: (signature: string) => `Kembali ke atas, ${signature}`,
      mainNavAria: 'Navigasi utama',
      mobileNavAria: 'Navigasi mobile',
      mobileDialogAria: 'Menu navigasi',
      mobileIndexLabel: '[MOKUROKU // INDEKS]',
      switchToDark: 'Aktifkan mode gelap',
      switchToLight: 'Aktifkan mode terang',
      darkText: 'Gelap',
      lightText: 'Terang',
      switchLangAria: 'Ganti bahasa ke Inggris',
      langShort: 'ID',
      menuOpen: 'Tutup',
      menuClosed: 'Menu',
      activeBadge: '[AKTIF]',
    },
    hero: {
      techStackAria: 'Indeks teknologi utama',
    },
    profile: {
      chapterLabel: '01 PROFIL',
      scrollLabel: 'GULUNGAN',
      portraitHeader: 'POTRET PROFIL',
      summaryHeader: 'RINGKASAN PROFIL',
      introEyebrow: 'PERKENALAN',
      officialBioFooter: 'BIODATA RESMI',
      credentials: [
        { kanji: '学', label: 'S1 Teknik Informatika' },
        { kanji: '証', label: 'BNSP Data Analyst' },
        { kanji: '導', label: 'Full-Stack & Team Lead' },
      ],
    },
    works: {
      chapterLabel: '02 PROYEK',
      archiveLabel: 'ARSIP',
      countSuffix: 'PROYEK',
      eyebrow: 'PORTOFOLIO PENGEMBANGAN & SISTEM',
      headingLead: 'Proyek',
      headingItalic: 'pilihan',
      guidePrefix: 'Arahkan kursor pada bingkai untuk membuka pintu geser ',
      guideEm: 'Fusuma',
      guideSuffix: ' dan melihat pratinjau penuh setiap proyek.',
      stackAria: (title: string) => `Teknologi ${title}`,
      privateAria: (title: string) =>
        `Status akses ${title}: Project Private (Akses Internal)`,
      privateLabel: 'Project Private',
      openAria: (title: string) => `Buka project ${title}`,
      openLabel: 'Buka Project',
    },
    quote: {
      chapterLabel: '03 PRINSIP',
    },
    contact: {
      chapterLabel: '04 KONTAK',
      pavilionHeader: 'FUMI-BAKO // KOTAK KORESPONDENSI',
      openStatus: 'TERBUKA UNTUK KOLABORASI',
      eyebrow: '[ICHI-GO ICHI-E // 一期一会 ・ DISKUSI & PROYEK]',
      headingLine1: 'Terima kasih sudah',
      headingLine2: 'mampir!',
      introPre: 'Tertarik mendiskusikan pengembangan aplikasi web ',
      introEm: 'full-stack',
      introPost:
        ', arsitektur sistem, atau peluang kolaborasi baru? Kirimkan surat langsung melalui plakat di bawah ini.',
      directMailLabel: 'SURAT LANGSUNG // DENSHIN',
      openForm: 'Buka Formulir Pesan',
      closeForm: 'Tutup Formulir Pesan',
      copyEmail: 'Salin Alamat Email',
      emailCopied: 'Email Tersalin',
      copySuccess: (email: string) =>
        `Alamat email ${email} disalin ke papan klip.`,
      copyFallback: (email: string) =>
        `Salin otomatis tidak tersedia. Gunakan ${email} secara langsung.`,
      channelsHeader: 'KANAL KOMUNIKASI',
      sendMailLabel: 'KIRIM SURAT',
      channelsCount: '04 KANAL',
      formHeader: 'SHOIN FUMI // LEMBAR SURAT KORESPONDENSI',
      successTitle: 'Pesan siap dikirim',
      successBodyPrefix:
        'Klik plakat di bawah untuk membuka draf email terisi otomatis ke ',
      openEmailApp: 'Buka di Aplikasi Email',
      writeNew: 'Tulis Pesan Baru',
      fieldName: 'Nama Anda',
      fieldNamePlaceholder: 'Nama lengkap Anda',
      fieldEmail: 'Alamat Email',
      fieldEmailPlaceholder: 'nama@email.com',
      fieldMessage: 'Pesan',
      fieldMessagePlaceholder:
        'Ceritakan singkat proyek atau hal yang ingin didiskusikan...',
      submitting: 'Menyiapkan pesan...',
      submit: 'Siapkan Pesan',
      errName: 'Masukkan nama minimal 2 karakter.',
      errEmail: 'Masukkan alamat email yang valid (contoh: nama@email.com).',
      errMessage: 'Tulis pesan minimal 10 karakter agar konteksnya jelas.',
      mailtoSubject: (name: string) =>
        `Pesan Portofolio dari ${name || 'Pengunjung'}`,
      mailtoBody: (name: string, email: string, msg: string) =>
        `Nama: ${name}\nEmail: ${email}\n\n${msg}`,
      backToTop: 'Kembali ke Atas',
      editionFooter: 'EDISI 2026 // BANDUNG',
    },
  },
} as const;
