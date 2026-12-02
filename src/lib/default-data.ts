import type {
  SiteConfig,
  Skill,
  Experience,
  Project,
  Certificate,
} from "@prisma/client";

export interface PortfolioData {
  config: SiteConfig;
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
  certificates: Certificate[];
  isFallback?: boolean;
}

const now = new Date();

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  id: "default",
  fullName: "Athia Rahmadani, S.Tr.A.P.",
  nickname: "Athia",
  roleTitle: "Fresh Graduate Manajemen SDM Aparatur",
  headline:
    "Bikin Tata Kelola SDM & Pelayanan Publik Jadi Lebih Rapi, Hangat, dan Berdampak.",
  subheadline:
    "Halo! Aku lulusan Manajemen Sumber Daya Manusia Aparatur yang siap bantu urusan rekrutmen, analisis jabatan, administrasi kepegawaian, sampai inovasi pelayanan publik berbasis nilai BerAKHLAK.",
  aboutTitle: "Kenalan Lebih Dekat Yuk!",
  bio: "Buat aku, kerja di bidang SDM dan Administrasi Publik itu bukan cuma soal berkas dan regulasi—tapi gimana caranya manusia di dalam organisasi bisa berkembang bareng dan masyarakat dapet layanan terbaik. Selama kuliah dan magang, aku terbiasa menyusun analisis jabatan (Anjab & ABK), mengelola data kepegawaian, merancang materi rekrutmen, hingga bikin inovasi digital biar kerjaan tim makin sat-set dan minim drama.",
  location: "Jakarta & Bandung, Indonesia",
  university: "S.Tr. Manajemen Sumber Daya Manusia Aparatur",
  accentTheme: "soft-rose",
  isOpenToWork: true,
  openToWorkText: "Open to Work • HR, People Ops & Administrasi Publik",
  profileImageUrl: null,
  cvUrl: null,
  email: "halo.athia@gmail.com",
  linkedinUrl: "https://linkedin.com/in/athia-msdma",
  instagramUrl: "https://instagram.com/athia.hr",
  whatsappNumber: "6281234567890",
  footerNote: "Dibuat dengan penuh cinta, kopi, dan sedikit revisi ✨",
  updatedAt: now,
};

export const DEFAULT_SKILLS: Skill[] = [
  {
    id: "skill-1",
    name: "Rekrutmen & Seleksi",
    category: "HARD_SKILL",
    level: 92,
    description:
      "Screening CV, penyusunan panduan wawancara berbasis kompetensi, hingga koordinasi onboarding.",
    icon: "users",
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "skill-2",
    name: "Analisis Jabatan (Anjab & ABK)",
    category: "HARD_SKILL",
    level: 90,
    description:
      "Pemetaan uraian tugas, peta jabatan, dan analisis beban kerja sesuai regulasi KemenPAN-RB.",
    icon: "clipboard-list",
    sortOrder: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "skill-3",
    name: "Administrasi Kepegawaian",
    category: "HARD_SKILL",
    level: 94,
    description:
      "Pengelolaan arsip pegawai, surat-menyurat dinas, cuti, mutasi, serta rekap penilaian kinerja.",
    icon: "folder-check",
    sortOrder: 3,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "skill-4",
    name: "Microsoft Office & HRIS",
    category: "HARD_SKILL",
    level: 90,
    description:
      "Excel (Pivot, VLOOKUP/XLOOKUP, Dashboard), Word mail-merge, PowerPoint, dan dasar SIASN/HRIS.",
    icon: "laptop",
    sortOrder: 4,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "skill-5",
    name: "Pelayanan Publik BerAKHLAK",
    category: "SOFT_SKILL",
    level: 95,
    description:
      "Berorientasi pelayanan, akuntabel, kompeten, harmonis, loyal, adaptif, dan kolaboratif.",
    icon: "heart-handshake",
    sortOrder: 5,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "skill-6",
    name: "Komunikasi & Public Speaking",
    category: "SOFT_SKILL",
    level: 91,
    description:
      "Terbiasa jadi MC, moderator, fasilitator sosialisasi, dan menjembatani komunikasi lintas divisi.",
    icon: "message-circle-heart",
    sortOrder: 6,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "skill-7",
    name: "Detail-Oriented & Manajemen Waktu",
    category: "SOFT_SKILL",
    level: 93,
    description:
      "Rapi dalam pengarsipan dokumen penting dan terbiasa mengejar tenggat tanpa panik.",
    icon: "check-circle",
    sortOrder: 7,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "skill-8",
    name: "Desain Infografis & Canva",
    category: "HARD_SKILL",
    level: 88,
    description:
      "Bikin materi employer branding, poster rekrutmen, SOP visual, dan laporan kinerja yang enak dilihat.",
    icon: "palette",
    sortOrder: 8,
    createdAt: now,
    updatedAt: now,
  },
];

export const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    title: "Magang Divisi Perencanaan & Pengembangan SDM",
    organization: "Badan Kepegawaian Daerah (BKD) Provinsi",
    type: "INTERNSHIP",
    location: "Bandung, Jawa Barat",
    startDate: "Feb 2025",
    endDate: "Jul 2025",
    description:
      "Membantu tim kepegawaian dalam pemutakhiran data profil aparatur, penyusunan dokumen Analisis Jabatan (Anjab), serta digitalisasi arsip layanan pegawai.",
    highlights: [
      "Membantu verifikasi dan merapikan 350+ berkas administrasi kepegawaian secara digital sehingga pencarian arsip jauh lebih cepat.",
      "Terlibat dalam penyusunan draft Analisis Beban Kerja (ABK) untuk 4 unit kerja pelayanan publik.",
      "Merancang 6 konten infografis alur layanan cuti dan kenaikan pangkat agar pegawai lebih mudah paham prosedurnya.",
    ],
    imageUrl: null,
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "exp-2",
    title: "HR & People Operations Intern",
    organization: "PT Harmoni Talenta Nusantara",
    type: "INTERNSHIP",
    location: "Jakarta Selatan (Hybrid)",
    startDate: "Agu 2024",
    endDate: "Des 2024",
    description:
      "Mendukung proses end-to-end rekrutmen staf administrasi dan program magang, mulai dari publikasi lowongan hingga onboarding karyawan baru.",
    highlights: [
      "Melakukan screening awal 200+ lamaran dan menjadwalkan 45+ sesi interview bersama user dengan tingkat kehadiran kandidat 95%.",
      "Menyusun buku saku digital (Onboarding Kit) untuk menyambut anak magang baru biar langsung nyaman kerja.",
      "Membuat tracker rekrutmen otomatis di Excel yang memudahkan HR Lead memantau progres posisi terbuka.",
    ],
    imageUrl: null,
    sortOrder: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "exp-3",
    title: "Kepala Departemen Pengembangan Sumber Daya Mahasiswa",
    organization: "Himpunan Mahasiswa MSDM Aparatur",
    type: "ORGANIZATION",
    location: "Kampus",
    startDate: "Jan 2023",
    endDate: "Des 2024",
    description:
      "Memimpin 14 pengurus untuk merancang program kaderisasi, pelatihan soft skills, dan evaluasi kinerja internal organisasi.",
    highlights: [
      "Menginisiasi program 'HR & Career Clinic' yang diikuti 180+ mahasiswa tingkat akhir.",
      "Menerapkan sistem penilaian kinerja pengurus berbasis KPI sederhana yang meningkatkan partisipasi rapat hingga 35%.",
    ],
    imageUrl: null,
    sortOrder: 3,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "exp-4",
    title: "Koordinator Divisi Acara & Kesekretariatan",
    organization: "Seminar Nasional Reformasi Birokrasi & Smart ASN",
    type: "COMMITTEE",
    location: "Auditorium Kampus",
    startDate: "Sep 2023",
    endDate: "Nov 2023",
    description:
      "Mengatur alur acara, surat-menyurat narasumber instansi pemerintah, serta koordinasi sertifikat elektronik untuk 400+ peserta.",
    highlights: [
      "Menyusun rundown presisi dan mengelola komunikasi dengan 3 narasumber dari KemenPAN-RB dan praktisi HR.",
      "Mencapai skor kepuasan peserta 4.8/5.0 berdasarkan survei pasca-acara.",
    ],
    imageUrl: null,
    sortOrder: 4,
    createdAt: now,
    updatedAt: now,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Skripsi: Optimalisasi Digitalisasi Layanan Kepegawaian Berbasis BerAKHLAK",
    category: "Riset & Skripsi",
    summary:
      "Penelitian terapan tentang percepatan layanan administrasi cuti & mutasi aparatur melalui standar operasional digital.",
    description:
      "Dalam riset tugas akhir ini, aku menganalisis hambatan birokrasi pada layanan administrasi kepegawaian tingkat daerah. Dengan memetakan alur kerja eksisting, mewawancarai 15 pegawai, dan menyusun rekomendasi SOP berbasis formulir digital serta dashboard pemantauan SLA, usulan model ini mampu memangkas waktu verifikasi berkas dari 5 hari kerja menjadi estimasi 2 hari kerja dengan transparansi status yang jelas.",
    role: "Peneliti Utama",
    period: "2025",
    tags: ["Skripsi", "Administrasi Publik", "BerAKHLAK", "SOP Digital"],
    thumbnailUrl: null,
    externalUrl: "https://linkedin.com/in/athia-msdma",
    featured: true,
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "proj-2",
    title: "SiRapi-HR: Prototipe Dashboard Rekap Absensi, Cuti & Kompetensi",
    category: "Sistem Informasi SDM",
    summary:
      "Inovasi sistem pelaporan SDM sederhana berbasis spreadsheet terintegrasi & Google Looker Studio untuk unit kerja kecil.",
    description:
      "Berangkat dari keresahan tim administrasi yang masih rekap data pelatihan dan cuti secara manual di file terpisah, aku merancang prototipe dashboard SDM bernama SiRapi-HR. Sistem ini mengintegrasikan form pengajuan cuti, rekap jam pelatihan ASN (minimal 20 JP/tahun), dan visualisasi demografi pegawai agar pimpinan bisa mengambil keputusan pengembangan kompetensi lebih cepat.",
    role: "Perancang Sistem & Analis Data",
    period: "2025",
    tags: ["HRIS", "Excel Dashboard", "People Analytics", "Inovasi"],
    thumbnailUrl: null,
    externalUrl: "https://linkedin.com/in/athia-msdma",
    featured: true,
    sortOrder: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "proj-3",
    title: "Kit Infografis Rekrutmen & Employer Branding Ramah Gen Z",
    category: "Infografis Rekrutmen",
    summary:
      "Seri desain visual panduan rekrutmen, tips wawancara STAR, dan budaya kerja untuk menarik talenta muda.",
    description:
      "Proyek kreatif ini menggabungkan pemahaman proses rekrutmen HR dengan komunikasi visual yang estetik dan gampang dicerna. Aku membuat 12 template carousel media sosial, poster pengumuman seleksi terbuka, dan panduan persiapan wawancara metode STAR agar kandidat merasa disambut dan mendapat kandidat experience yang positif sejak tahap awal.",
    role: "HR Content & Visual Designer",
    period: "2024",
    tags: ["Rekrutmen", "Employer Branding", "Infografis", "Canva"],
    thumbnailUrl: null,
    externalUrl: "https://instagram.com/athia.hr",
    featured: false,
    sortOrder: 3,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "proj-4",
    title: "Studi Kasus Penyusunan Anjab & Peta Jabatan Unit Pelayanan Terpadu",
    category: "Pelayanan Publik",
    summary:
      "Simulasi komprehensif analisis jabatan, syarat kompetensi, dan penghitungan kebutuhan pegawai pada dinas layanan publik.",
    description:
      "Sebagai bagian dari praktikum unggulan MSDM Aparatur, aku menyusun dokumen Analisis Jabatan (Anjab) dan Analisis Beban Kerja (ABK) lengkap untuk 6 jabatan pelaksana dan fungsional. Output mencakup matriks kompetensi manajerial, sosial kultural, serta rekomendasi redistribusi beban kerja agar pelayanan loket tetap prima di jam sibuk.",
    role: "Analis Jabatan (Proyek Akademik)",
    period: "2024",
    tags: ["Anjab & ABK", "Manajemen ASN", "Pelayanan Publik"],
    thumbnailUrl: null,
    externalUrl: null,
    featured: false,
    sortOrder: 4,
    createdAt: now,
    updatedAt: now,
  },
];

export const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "Pelatihan Human Resources Generalist & Recruitment Essentials",
    issuer: "MySkill x Praktisi HR Indonesia",
    issuedDate: "Oktober 2025",
    description:
      "Menyelesaikan studi kasus end-to-end recruitment, penyusunan job description, administrasi BPJS & payroll dasar, serta KPI karyawan.",
    imageUrl: null,
    credentialUrl: "https://linkedin.com/in/athia-msdma",
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "cert-2",
    title: "Sertifikasi Kompetensi Microsoft Excel for HR & Data Reporting",
    issuer: "Lembaga Pelatihan Kerja Digital",
    issuedDate: "Agustus 2025",
    description:
      "Menguasai pengolahan data karyawan menggunakan Pivot Table, XLOOKUP, Data Validation, dan pembuatan dashboard laporan SDM.",
    imageUrl: null,
    credentialUrl: "https://linkedin.com/in/athia-msdma",
    sortOrder: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "cert-3",
    title: "Workshop Penyusunan Analisis Jabatan & Analisis Beban Kerja (Anjab-ABK)",
    issuer: "Pusat Pengembangan Kompetensi ASN",
    issuedDate: "Mei 2025",
    description:
      "Pelatihan intensif penyusunan informasi jabatan, evaluasi jabatan, dan pemetaan kebutuhan SDM aparatur berbasis regulasi terbaru.",
    imageUrl: null,
    credentialUrl: null,
    sortOrder: 3,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "cert-4",
    title: "Pelayanan Prima & Internalisasi Core Values BerAKHLAK",
    issuer: "Forum Muda Administrasi Publik Indonesia",
    issuedDate: "Desember 2024",
    description:
      "Pembekalan standar etika pelayanan publik, penanganan keluhan masyarakat secara empatik, dan komunikasi birokrasi modern.",
    imageUrl: null,
    credentialUrl: null,
    sortOrder: 4,
    createdAt: now,
    updatedAt: now,
  },
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  config: DEFAULT_SITE_CONFIG,
  skills: DEFAULT_SKILLS,
  experiences: DEFAULT_EXPERIENCES,
  projects: DEFAULT_PROJECTS,
  certificates: DEFAULT_CERTIFICATES,
  isFallback: true,
};
