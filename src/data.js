const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;
const deviconLatest = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export const typingTexts = [
  "Information Systems Student",
  "Frontend Developer",
  "UI/UX Designer",
];

export const socials = [
  { icon: "bx bxl-github", url: "https://github.com/Xyzett" },
  { icon: "bx bxl-linkedin-square", url: "https://www.linkedin.com/in/alya-fauziah-1a79b834a" },
  { icon: "bx bxl-instagram", url: "https://www.instagram.com/alyafz_" },
];

export const aboutCards = [
  {
    icon: "school",
    title: "Education",
    text: "Information Systems Student at Universitas Kebangsaan Republik Indonesia",
  },
  {
    icon: "code",
    title: "Frontend Dev",
    text: "Building modern websites using HTML, CSS, JavaScript, and React.",
  },
  {
    icon: "palette",
    title: "UI/UX Design",
    text: "Creating aesthetic, responsive, and user friendly interfaces.",
  },
];

export const devSkills = [
  { name: "Laravel", icon: devicon("laravel/laravel-original.svg") },
  { name: "MySQL", icon: deviconLatest("mysql/mysql-original.svg") },
  { name: "HTML5", icon: devicon("html5/html5-original.svg") },
  { name: "CSS3", icon: devicon("css3/css3-original.svg") },
  { name: "JavaScript", icon: devicon("javascript/javascript-original.svg") },
  { name: "React", icon: devicon("react/react-original.svg") },
  { name: "Python", icon: devicon("python/python-original.svg") },
  { name: "Docker", icon: deviconLatest("docker/docker-original.svg") },
];

export const designSkills = [
  { name: "Figma", icon: devicon("figma/figma-original.svg") },
  { name: "Canva", icon: "/assets/canva.png", size: 70 },
  { name: "CorelDRAW", icon: "https://cdn.simpleicons.org/coreldraw/27A100", size: 70 },
];

// Ikon teknologi yang dipakai di kartu project
const tech = {
  laravel: { name: "Laravel", icon: devicon("laravel/laravel-original.svg") },
  mysql: { name: "MySQL", icon: deviconLatest("mysql/mysql-original.svg") },
  html: { name: "HTML", icon: devicon("html5/html5-original.svg") },
  css: { name: "CSS", icon: devicon("css3/css3-original.svg") },
  js: { name: "JavaScript", icon: devicon("javascript/javascript-original.svg") },
  php: { name: "PHP", icon: devicon("php/php-original.svg") },
  figma: { name: "Figma", icon: devicon("figma/figma-original.svg") },
  wordpress: { name: "WordPress", icon: devicon("wordpress/wordpress-plain.svg") },
  docker: { name: "Docker", icon: deviconLatest("docker/docker-original.svg") },
};

export const projects = [
  {
    title: "Smart Attendance ORMAWA",
    image: "/assets/presensi-ormawa.png",
    alt: "Smart Attendance ORMAWA UKRI",
    description:
      "Campus Activity Presence System. Pengembangan website smart attendance untuk manajemen presensi kegiatan ORMAWA UKRI.",
    tech: [tech.laravel, tech.mysql, tech.html, tech.css, tech.js, tech.php],
    links: [
      { label: "GitHub", url: "https://github.com/Xyzett/Presensi-Ormawa" },
      {
        label: "Figma",
        url: "https://www.figma.com/design/FStVMoDNTvXm0a7aUEEbGV/Presensi-Ormawa-Ukri?node-id=0-1&t=mD3r49HKGgaQT4Eo-1",
      },
    ],
  },
  {
    title: "Website HMSI UKRI",
    image: "/assets/hmsi-ukri.png",
    alt: "Web HMSI UKRI",
    description:
      "Perancangan UI/UX dan implementasi website Himpunan Mahasiswa Sistem Informasi UKRI menggunakan CMS WordPress.",
    tech: [tech.figma, tech.wordpress, { name: "UI/UX Design" }],
    links: [
      {
        label: "Figma",
        url: "https://www.figma.com/design/CTHQkNFu7TPeRVmxKE9G15/HMSI?node-id=0-1&t=mwyJ5U5T42U9VCLi-1",
      },
    ],
  },
  {
    title: "SI Koran Mandala",
    image: "/assets/korman.png",
    alt: "SI Koran Mandala",
    description:
      "Desain (UI/UX) sekaligus pengembangan website untuk Sistem Informasi portal berita Koran Mandala.",
    tech: [tech.php, tech.mysql, tech.figma, tech.html, tech.css, tech.docker],
    links: [
      { label: "GitHub", url: "https://github.com/Xyzett/korman" },
      {
        label: "Figma",
        url: "https://www.figma.com/design/WRjY4IRix97OlzxsqR2ADP/Korman?node-id=0-1&t=TFSslT0gYGuUnpNC-1",
      },
    ],
  },
  {
    title: "Ayo Bantu App Redesign",
    image: "/assets/ayo-bantu.png",
    alt: "Redesain Aplikasi Ayo Bantu",
    description:
      'Proyek redesign UI/UX untuk aplikasi "Ayo Bantu" guna meningkatkan estetika visual dan pengalaman pengguna.',
    tech: [tech.figma, { name: "UX Research" }, { name: "Prototyping" }],
    links: [
      {
        label: "Figma",
        url: "https://www.figma.com/design/fFqCyzXKg5ItfSbHCUx5GU/AYO-BANTU?node-id=0-1&t=DK6uJTk2k7bhoSip-1",
      },
    ],
  },
];
