// Semua isi web ada di sini. Mau nambah project / foto / sertifikat,
// cukup tambah item di array yang sesuai, tampilannya ikut otomatis.

export const profile = {
  name: "Alya Fauziah",
  role: "Fullstack Developer",
  // badge status kecil di atas headline Home
  status: "Open for internship",
  city: "Bandung",
  photo: "/assets/profile.jpg",
  // foto buat kartu ID di About Me (beda dari foto Home). Belum ada file-nya = pakai foto Home dulu
  aboutPhoto: "/assets/about.jpg",
  cv: "/assets/CV_AlyaFauziah.pdf",
  email: "alyaafauziahhhh@gmail.com",
};

export const socials = [
  { label: "GitHub", icon: "github", url: "https://github.com/Xyzett" },
  { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/alya-fauziah-1a79b834a" },
  { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/alyafz_" },
];

// type: "fullstack" atau "uiux" (dipakai untuk tab filter)
export const projects = [
  {
    title: "Smart Attendance ORMAWA",
    slug: "smart-attendance-ormawa",
    type: "fullstack",
    role: "Fullstack Developer",
    image: "/assets/presensi-ormawa.png",
    tags: ["Laravel", "MySQL", "PHP", "JavaScript"],
    // summary = teks singkat di kartu; description = teks lengkap di halaman detail
    summary: "Sistem presensi digital untuk kegiatan ORMAWA UKRI, menggantikan presensi manual berbasis kertas.",
    description:
      "Sistem presensi digital untuk kegiatan ORMAWA UKRI, menggantikan presensi manual berbasis kertas. Panitia membagikan barcode atau tautan kepada peserta, peserta memindai dan mengisi formulir, kemudian menandatangani langsung pada kanvas digital. Saya mengembangkan sistem ini secara fullstack, mulai dari frontend hingga backend.",
    // Halaman detail. null = belum ada datanya (tampil "[isi nanti]")
    detail: {
      problem: "Presensi manual berbasis kertas.",
      features: [
        "Panitia membagikan barcode atau tautan kepada peserta",
        "Peserta memindai dan mengisi formulir",
        "Peserta menandatangani langsung pada kanvas digital",
      ],
      result: null,
      screenshots: [],
    },
    links: [
      { label: "GitHub", url: "https://github.com/Xyzett/Presensi-Ormawa" },
      {
        label: "Figma",
        url: "https://www.figma.com/design/FStVMoDNTvXm0a7aUEEbGV/Presensi-Ormawa-Ukri?node-id=0-1&t=mD3r49HKGgaQT4Eo-1",
      },
    ],
  },
  {
    title: "SI Koran Mandala",
    slug: "si-koran-mandala",
    type: "fullstack",
    role: "Fullstack Developer",
    image: "/assets/korman.png",
    tags: ["PHP", "MySQL", "Docker", "Figma"],
    summary: "Sistem informasi untuk pengelolaan Koran Mandala, mencakup absensi redaksi, inventaris aset, dan pengelolaan bisnis.",
    description:
      "Sistem informasi untuk pengelolaan Koran Mandala, mencakup absensi redaksi, inventaris aset, dan pengelolaan bisnis. Saya bertanggung jawab pada bagian frontend dan UI/UX.",
    detail: {
      problem: null,
      features: ["Absensi redaksi", "Inventaris aset", "Pengelolaan bisnis"],
      result: null,
      screenshots: [],
    },
    links: [
      { label: "GitHub", url: "https://github.com/Xyzett/korman" },
      {
        label: "Figma",
        url: "https://www.figma.com/design/WRjY4IRix97OlzxsqR2ADP/Korman?node-id=0-1&t=TFSslT0gYGuUnpNC-1",
      },
    ],
  },
  {
    title: "Website HMSI UKRI",
    slug: "website-hmsi-ukri",
    type: "uiux",
    role: "UI/UX + WordPress",
    image: "/assets/hmsi-ukri.png",
    tags: ["Figma", "WordPress"],
    summary: "Website profil Himpunan Mahasiswa Sistem Informasi UKRI yang dibangun dengan WordPress.",
    description:
      "Website profil Himpunan Mahasiswa Sistem Informasi UKRI yang dibangun dengan WordPress. Saya merancang tampilannya di Figma, kemudian mengimplementasikannya ke WordPress tanpa penulisan kode.",
    detail: {
      problem: null,
      features: ["Rancangan tampilan di Figma", "Implementasi ke WordPress tanpa penulisan kode"],
      result: null,
      screenshots: [],
    },
    links: [
      {
        label: "Figma",
        url: "https://www.figma.com/design/CTHQkNFu7TPeRVmxKE9G15/HMSI?node-id=0-1&t=mwyJ5U5T42U9VCLi-1",
      },
    ],
  },
  {
    title: "Ayo Bantu Redesign",
    slug: "ayo-bantu-redesign",
    type: "uiux",
    role: "UI/UX Designer",
    image: "/assets/ayo-bantu.png",
    tags: ["Figma", "UX Research", "Prototyping"],
    summary: "Redesain UI/UX aplikasi Ayo Bantu.",
    description:
      "Redesain UI/UX aplikasi Ayo Bantu, mencakup pembaruan tampilan, penambahan mode gelap, dan pengembangan fitur agar aplikasi lebih mudah digunakan.",
    detail: {
      problem: null,
      features: ["Pembaruan tampilan", "Penambahan mode gelap", "Pengembangan fitur agar aplikasi lebih mudah digunakan"],
      result: null,
      screenshots: [],
    },
    links: [
      {
        label: "Figma",
        url: "https://www.figma.com/design/fFqCyzXKg5ItfSbHCUx5GU/AYO-BANTU?node-id=0-1&t=DK6uJTk2k7bhoSip-1",
      },
    ],
  },
];

// Galeri foto acak di bagian Karya.
// x / y = posisi dalam persen, w = lebar (%), h = tinggi (px), rotate = kemiringan (derajat).
// Item tanpa `src` tampil sebagai kotak kosong: ganti dengan foto kegiatanmu
// (taruh fotonya di public/assets/gallery/ lalu isi src: "/assets/gallery/nama-foto.jpg").
export const gallery = [
  { src: "/assets/presensi-ormawa.png", alt: "Smart Attendance ORMAWA", x: 2, y: 16, w: 24, h: 190, rotate: -6 },
  { label: "Foto kegiatan HMSI", x: 6, y: 58, w: 20, h: 170, rotate: 4 },
  { label: "Foto lomba / pencapaian", x: 27, y: 2, w: 22, h: 230, rotate: 3 },
  { src: "/assets/korman.png", alt: "SI Koran Mandala", x: 31, y: 56, w: 20, h: 160, rotate: -3 },
  { label: "Foto presentasi / seminar", x: 52, y: 10, w: 20, h: 250, rotate: -4 },
  { src: "/assets/hmsi-ukri.png", alt: "Website HMSI UKRI", x: 73, y: 0, w: 24, h: 180, rotate: 6 },
  { label: "Foto bareng tim / organisasi", x: 70, y: 50, w: 26, h: 200, rotate: -5 },
];

// Kosongkan = tab "Sertifikat" otomatis disembunyikan.
// Contoh isi: { kind: "Sertifikat", title: "Nama sertifikat", from: "Penyelenggara · 2025" }
export const certificates = [];

// Logo dari Devicon (CorelDRAW nggak ada di sana, jadi pakai Simple Icons)
const devicon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

export const stack = [
  {
    group: "Backend",
    items: [
      { name: "Laravel / PHP", logos: [devicon("laravel"), devicon("php")] },
      { name: "MySQL", logos: [devicon("mysql")] },
      { name: "Python", logos: [devicon("python")] },
      { name: "Docker", logos: [devicon("docker")] },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "HTML & CSS", logos: [devicon("html5"), devicon("css3")] },
      { name: "JavaScript", logos: [devicon("javascript")] },
      { name: "React", logos: [devicon("react")] },
    ],
  },
  {
    group: "Desain (sampingan)",
    items: [
      { name: "Figma", logos: [devicon("figma")] },
      { name: "Canva", logos: [devicon("canva")] },
      { name: "CorelDRAW", logos: ["https://cdn.simpleicons.org/coreldraw"] },
    ],
  },
];

// ===== About Me =====
// logo: taruh file logonya di public/assets/logos/ dengan nama file persis seperti di bawah.
// Selama file-nya belum ada, yang tampil inisial (misal "DO") di kotak navy.
export const education = [
  {
    school: "Universitas Kebangsaan Republik Indonesia (UKRI)",
    title: "Sistem Informasi",
    level: "S1",
    place: "Bandung",
    period: "2023 – sekarang",
    logo: "/assets/logos/ukri.png",
    initials: "UKRI",
  },
];

// role = posisi magang (kosong = tampil "Internship")
export const internships = [
  {
    company: "PT Pilar Timur Teknologi",
    role: "Fullstack Web Developer",
    detail: "Digital Oasis",
    period: "Sep – Nov 2026",
    logo: "/assets/logos/digital-oasis.png",
    initials: "DO",
  },
  {
    company: "Prodi Sistem Informasi UKRI",
    role: "Fullstack Web Developer",
    detail: "Universitas Kebangsaan Republik Indonesia",
    period: "Sep – Des 2026",
    logo: "/assets/logos/prodi-si-ukri.png",
    initials: "SI",
  },
  {
    company: "PT Cipta Esensi Merenah",
    role: "Fullstack Web Developer",
    detail: "",
    period: "Sep – Nov 2026",
    logo: "/assets/logos/cipta-esensi-merenah.png",
    initials: "CEM",
  },
];

// role / period / logo boleh dikosongin
export const organizations = [
  {
    name: "Himpunan Mahasiswa Sistem Informasi (HMSI) UKRI",
    role: "Kepala Bidang Teknologi & Digitalisasi",
    period: "2025 – 2026",
    logo: "/assets/logos/hmsi.png",
    initials: "HMSI",
  },
  {
    name: "Komdigi DPC PKS Solokanjeruk",
    role: "",
    period: "Jan 2026 – sekarang",
    logo: "/assets/logos/komdigi-pks.png",
    initials: "KD",
  },
];
