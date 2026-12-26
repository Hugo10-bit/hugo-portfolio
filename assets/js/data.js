/* ==========================================================================
   Verified Portfolio Data for Hugo Putra Pratama (GitHub: Hugo10-bit)
   All repositories, live demo URLs, languages, dates, and descriptions
   are sourced directly from GitHub and local project files.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    firstName: "Hugo",
    restName: "Putra Pratama",
    fullName: "Hugo Putra Pratama",
    handle: "Hugo10-bit",
    email: "hugoputra10@gmail.com",
    phone: "+62 895-4136-71820",
    phoneRaw: "0895413671820",
    birthDate: {
      en: "January 1, 2010",
      id: "01 Januari 2010"
    },
    githubUrl: "https://github.com/Hugo10-bit",
    websiteUrl: "https://hugoporto.vercel.app",
    avatar: "assets/img/profile.jpg",
    school: "SMK Telkom Banjarbaru",
    schoolUrl: "https://www.smktelkom-bjb.sch.id/",
    major: "Rekayasa Perangkat Lunak",
    publicRepos: 15,
    followers: 16,
    following: 6,
    role: {
      en: "SMK Telkom Banjarbaru, Rekayasa Perangkat Lunak",
      id: "SMK Telkom Banjarbaru, Rekayasa Perangkat Lunak"
    },
    bio: {
      en: [
        "I am a student developer focused on building full-stack web applications and clean user interfaces. Most of my production work uses Laravel, PHP, JavaScript, and MySQL to solve practical problems for schools, food businesses, local communities, and small organizations.",
        "Alongside full-stack systems such as SigapUKS, Toon Burger, Lumoo Coffee, and TEAMKUCAI, I also build lightweight interactive web experiments and browser-based games to sharpen frontend craft and interaction design."
      ],
      id: [
        "Saya adalah pelajar developer yang berfokus membangun aplikasi web full-stack dan antarmuka pengguna yang rapi. Sebagian besar project saya menggunakan Laravel, PHP, JavaScript, dan MySQL untuk menyelesaikan kebutuhan nyata di sekolah, bisnis kuliner, komunitas, dan organisasi.",
        "Selain sistem full-stack seperti SigapUKS, Toon Burger, Lumoo Coffee, dan TEAMKUCAI, saya juga membuat eksperimen web interaktif dan game berbasis browser untuk mengasah detail frontend serta desain interaksi."
      ]
    },
    contactNote: {
      en: "Feel free to reach out via email at hugoputra10@gmail.com or inspect my work on GitHub.",
      id: "Silakan hubungi saya melalui email hugoputra10@gmail.com atau lihat karya terbaru di GitHub."
    }
  },

  languageColors: {
    JavaScript: "#d4b217",
    Blade: "#e34c26",
    PHP: "#4f5d95",
    HTML: "#e44d26",
    Python: "#3572a5",
    CSS: "#563d7c"
  },

  /* Real chronological milestones derived directly from Hugo10-bit GitHub repos */
  news: [
    {
      date: "Dec 2026",
      en: "Updated Lumoo Coffee storefront, product catalog, and admin management modules.",
      id: "Memperbarui website Lumoo Coffee, katalog produk, dan modul manajemen admin.",
      projectId: "LumooCoffe"
    },
    {
      date: "Dec 2026",
      en: "Launched TEAMKUCAI on Vercel with Laravel 12, live world polling, and bilingual EN/ID UI.",
      id: "Meluncurkan TEAMKUCAI di Vercel dengan Laravel 12, pembaruan live world otomatis, dan tampilan bilingual EN/ID.",
      projectId: "TEAMKUCAI"
    },
    {
      date: "Nov 2026",
      en: "Shipped SigapUKS (uks_pplg) for school health unit visit logging and automatic medicine stock tracking.",
      id: "Merilis SigapUKS (uks_pplg) untuk pencatatan kunjungan siswa UKS dan pemantauan stok obat otomatis.",
      projectId: "uks_pplg"
    },
    {
      date: "Nov 2026",
      en: "Completed Ar-Raudhah school database and Munaqasyah assessment system for TPQ and RTQ.",
      id: "Menyelesaikan sistem database sekolah dan penilaian Munaqasyah TPQ serta RTQ Yayasan Cahaya Amanah Ar-Raudhah.",
      projectId: "arraudhah-project"
    },
    {
      date: "Nov 2026",
      en: "Built Kebun Hugo Laravel management system for nature tourism, organic garden products, and educational wildlife data.",
      id: "Membangun sistem manajemen Kebun Hugo berbasis Laravel untuk wisata alam, produk kebun organik, dan data satwa edukasi.",
      projectId: "kebun-hugo"
    },
    {
      date: "Sep 2026",
      en: "Published Toon Burger online ordering app and UNO for My GF PWA card game.",
      id: "Mempublikasikan aplikasi pemesanan Toon Burger dan game kartu PWA UNO for My GF.",
      projectId: "kelompok5_toonburger"
    }
  ],

  /* Curated projects and offline fallback */
  projects: [
    {
      id: "Company-s-Profile",
      name: "Company Profile",
      repoName: "Company-s-Profile",
      category: "work",
      selected: false,
      abbr: "HTML",
      primaryLanguage: "HTML",
      stack: ["HTML"],
      stars: 0,
      forks: 0,
      createdAt: "2026-09-07",
      updatedAt: "2026-09-07",
      repoUrl: "https://github.com/Hugo10-bit/Company-s-Profile",
      demoUrl: "https://hugo10-bit.github.io/Company-s-Profile/",
      previewImage: "assets/img/previews/company.webp",
      summary: {
        en: "A landing page for small businesses looking for networking and IT support.",
        id: "Halaman layanan jaringan dan dukungan TI untuk usaha kecil."
      },
      features: {
        en: ["Service overview and contact links."],
        id: ["Ringkasan layanan dan tautan kontak."]
      }
    },
    {
      id: "LumooCoffe",
      name: "Lumoo Coffee",
      repoName: "LumooCoffe",
      category: "work",
      selected: true,
      abbr: "PHP / JS",
      primaryLanguage: "JavaScript",
      stack: ["JavaScript", "PHP", "MySQL", "CSS", "Python", "Vercel"],
      stars: 1,
      forks: 0,
      createdAt: "2026-11-21",
      updatedAt: "2026-12-22",
      repoUrl: "https://github.com/Hugo10-bit/LumooCoffe",
      demoUrl: "https://lumoocoffe.vercel.app/",
      previewImage: "assets/img/previews/lumoocoffe.webp",
      summary: {
        en: "Full-stack coffee shop web application with bestseller showcase, interactive menu, store locations, customer authentication, and an admin management panel.",
        id: "Aplikasi web kedai kopi full-stack lengkap dengan tampilan menu terlaris, halaman menu, lokasi gerai, autentikasi pelanggan, dan panel admin."
      },
      features: {
        en: [
          "Public storefront covering Home, About Us, Menu, Store Locations, and Contact pages.",
          "Customer registration, login, and session management connected to MySQL.",
          "Dedicated admin module and API endpoints for managing coffee products and menu data.",
          "Includes Vercel deployment configuration and structured SQL seed scripts."
        ],
        id: [
          "Tampilan publik lengkap mencakup Beranda, Tentang Kami, Daftar Menu, Lokasi Gerai, dan Kontak.",
          "Sistem registrasi, login, dan sesi pelanggan terhubung ke database MySQL.",
          "Modul admin khusus serta endpoint API untuk mengelola produk kopi dan data menu.",
          "Dilengkapi konfigurasi deployment Vercel dan skrip database SQL."
        ]
      }
    },
    {
      id: "TEAMKUCAI",
      name: "TEAMKUCAI",
      repoName: "TEAMKUCAI",
      category: "work",
      selected: false,
      abbr: "LARAVEL 12",
      primaryLanguage: "Blade",
      stack: ["Laravel 12", "Blade", "PHP", "CSS", "JavaScript", "Docker"],
      stars: 1,
      forks: 0,
      createdAt: "2026-12-14",
      updatedAt: "2026-12-14",
      repoUrl: "https://github.com/Hugo10-bit/TEAMKUCAI",
      demoUrl: "https://teamkucai.com/",
      previewImage: "assets/img/previews/teamkucai.webp",
      summary: {
        en: "Growtopia community portal built with Laravel 12 featuring auto-refreshing live world status, bilingual EN/ID switcher, events carousel, and an admin dashboard.",
        id: "Portal komunitas Growtopia berbasis Laravel 12 dengan status live world yang diperbarui otomatis, pengalih bahasa EN/ID, carousel event, dan panel admin."
      },
      features: {
        en: [
          "Live Current World and Players Online status refreshed every 10 seconds via /api/world.",
          "One-click Copy World Name action with instant feedback.",
          "Built-in bilingual EN/ID interface persisted in localStorage.",
          "Admin panel (/admin) to manage live worlds, events, rules, partner teams, and verified sellers."
        ],
        id: [
          "Status Live Current World dan jumlah pemain aktif yang diperbarui tiap 10 detik melalui /api/world.",
          "Salin nama world sekali klik dengan notifikasi langsung.",
          "Antarmuka bilingual EN/ID yang tersimpan di localStorage.",
          "Panel admin (/admin) untuk mengelola live world, event, aturan, tim partner, dan daftar penjual terpercaya."
        ]
      }
    },
    {
      id: "uks_pplg",
      name: "SigapUKS",
      repoName: "uks_pplg",
      category: "work",
      selected: false,
      abbr: "LARAVEL 12",
      primaryLanguage: "Blade",
      stack: ["Laravel 12", "Blade", "PHP", "MySQL", "CSS"],
      stars: 1,
      forks: 0,
      createdAt: "2026-11-30",
      updatedAt: "2026-11-30",
      repoUrl: "https://github.com/Hugo10-bit/uks_pplg",
      demoUrl: "https://sigapuks.vercel.app/",
      previewImage: "assets/img/previews/sigapuks.webp",
      summary: {
        en: "School Health Unit (UKS) information system built with Laravel 12 and MySQL to digitize student visits, medicine expiration monitoring, and automatic inventory updates.",
        id: "Sistem Informasi Unit Kesehatan Sekolah (UKS) berbasis Laravel 12 dan MySQL untuk mendigitalkan pencatatan kunjungan siswa, pemantauan kadaluarsa obat, dan penyesuaian stok otomatis."
      },
      features: {
        en: [
          "Full CRUD management for student records and detailed visit histories.",
          "Medicine and first-aid inventory tracking with expiry date monitoring.",
          "Automatic medicine stock deduction on each visit and stock restoration when visits are edited or deleted.",
          "Integrated summary reporting deployed live on Vercel."
        ],
        id: [
          "CRUD lengkap untuk data siswa beserta detail riwayat kunjungan UKS.",
          "Pemantauan stok obat dan perlengkapan P3K beserta tanggal kadaluarsa.",
          "Pengurangan stok obat otomatis setiap kunjungan serta pengembalian stok saat data diubah atau dihapus.",
          "Rekapitulasi laporan terintegrasi dan sudah tayang di Vercel."
        ]
      }
    },
    {
      id: "kelompok5_toonburger",
      name: "Toon Burger",
      repoName: "kelompok5_toonburger",
      category: "work",
      selected: true,
      abbr: "LARAVEL",
      primaryLanguage: "Blade",
      stack: ["Laravel", "Blade", "JavaScript", "PHP", "CSS", "Docker"],
      stars: 1,
      forks: 0,
      createdAt: "2026-09-07",
      updatedAt: "2026-12-09",
      repoUrl: "https://github.com/Hugo10-bit/kelompok5_toonburger",
      demoUrl: "https://toonburger.vercel.app/",
      previewImage: "assets/img/previews/toonburger.webp",
      summary: {
        en: "Burger ordering and restaurant operations web platform supporting dine-in, takeaway, and delivery checkout, customer order reviews, and an admin management panel.",
        id: "Aplikasi web pemesanan burger dan operasional restoran yang mendukung dine-in, takeaway, delivery, ulasan pelanggan, serta panel manajemen admin."
      },
      features: {
        en: [
          "Customer menu browsing, shopping cart, multi-mode checkout (takeaway, delivery, dine-in), and order history.",
          "Customer review workflow after order completion.",
          "Admin dashboard to manage menu items, categories, restaurant tables, incoming orders, and customer messages."
        ],
        id: [
          "Penjelajahan menu pelanggan, keranjang belanja, checkout (takeaway, delivery, dine-in), dan riwayat pesanan.",
          "Sistem review pelanggan untuk pesanan yang telah selesai.",
          "Panel admin untuk mengelola produk, kategori, meja restoran, pesanan, dan pesan pelanggan."
        ]
      }
    },
    {
      id: "arraudhah-project",
      name: "Ar-Raudhah School & Munaqasyah DB",
      repoName: "arraudhah-project",
      category: "work",
      selected: true,
      abbr: "FULL-STACK",
      primaryLanguage: "JavaScript",
      stack: ["JavaScript", "Blade", "PHP", "Python", "Docker"],
      stars: 1,
      forks: 0,
      createdAt: "2026-10-21",
      updatedAt: "2026-11-22",
      repoUrl: "https://github.com/Hugo10-bit/arraudhah-project",
      demoUrl: "https://ycaarraudhah.my.id/",
      previewImage: "assets/img/previews/arraudhah.webp",
      summary: {
        en: "School database and Munaqasyah assessment web application developed for TPQ and RTQ Yayasan Cahaya Amanah Ar-Raudhah.",
        id: "Aplikasi database sekolah dan penilaian Munaqasyah TPQ serta RTQ untuk Yayasan Cahaya Amanah Ar-Raudhah."
      },
      features: {
        en: [
          "Centralized student database for TPQ and RTQ educational programs.",
          "Structured Munaqasyah evaluation tracking and scoring records.",
          "Containerized setup with Dockerfile and deployment scripts."
        ],
        id: [
          "Database siswa terpusat untuk program pendidikan TPQ dan RTQ.",
          "Pencatatan dan pengelolaan penilaian Munaqasyah secara terstruktur.",
          "Dilengkapi konfigurasi Dockerfile dan skrip deployment."
        ]
      }
    },
    {
      id: "kebun-hugo",
      name: "Kebun Hugo",
      repoName: "kebun-hugo",
      category: "work",
      selected: false,
      abbr: "LARAVEL",
      primaryLanguage: "PHP",
      stack: ["PHP", "Laravel", "Blade", "MySQL", "CSS"],
      stars: 0,
      forks: 0,
      createdAt: "2026-10-22",
      updatedAt: "2026-11-02",
      repoUrl: "https://github.com/Hugo10-bit/kebun-hugo",
      demoUrl: "",
      summary: {
        en: "Laravel management system for nature tourism tickets, organic farm products, and an educational wildlife collection with full CRUD and database seeders.",
        id: "Sistem informasi berbasis Laravel untuk pengelolaan tiket wisata alam, produk perkebunan organik, dan koleksi satwa edukasi lengkap dengan CRUD serta seeder database."
      },
      features: {
        en: [
          "Product and menu management for park entry tickets, plant seedlings, organic produce, and beverages.",
          "Educational wildlife registry tracking species, origin, habitat, and health status.",
          "Complete CRUD workflows with form validation, notifications, and MySQL migrations/seeders."
        ],
        id: [
          "Manajemen menu dan produk untuk tiket wisata, bibit tanaman, hasil kebun organik, dan minuman segar.",
          "Manajemen koleksi satwa konservasi dan edukasi lengkap dengan jenis, asal, habitat, serta status kesehatan.",
          "Operasi CRUD lengkap dengan validasi form, notifikasi interaktif, dan migrasi/seeder MySQL."
        ]
      }
    },

    /* FUN / CREATIVE INTERACTIVE PROJECTS (6 original repos) */
    {
      id: "uno-for-my-gf",
      name: "UNO Online PWA",
      repoName: "uno-for-my-gf",
      category: "fun",
      selected: false,
      abbr: "PWA / JS",
      primaryLanguage: "HTML",
      stack: ["HTML", "JavaScript", "PWA", "Web Audio API"],
      stars: 0,
      forks: 0,
      createdAt: "2026-09-15",
      updatedAt: "2026-09-17",
      repoUrl: "https://github.com/Hugo10-bit/uno-for-my-gf",
      demoUrl: "https://hugo10-bit.github.io/uno-for-my-gf/",
      previewImage: "assets/img/previews/uno-pwa.webp",
      summary: {
        en: "Installable Progressive Web App (PWA) online UNO card game playable across phones and laptops, complete with a synthesized Web Audio API Lo-Fi piano soundtrack.",
        id: "Game kartu UNO online berformat Progressive Web App (PWA) yang dapat dipasang di HP maupun laptop, dilengkapi musik latar piano Lo-Fi sintetis berbasis Web Audio API."
      },
      features: {
        en: [
          "Progressive Web App with manifest.json and Service Worker for fullscreen mobile installation.",
          "Zero-download synthesized Lo-Fi electric piano background music via Web Audio API.",
          "Playable directly in the browser on GitHub Pages."
        ],
        id: [
          "Mendukung instalasi Progressive Web App (manifest.json dan Service Worker) untuk tampilan penuh di HP.",
          "Musik latar piano elektrik Lo-Fi sintetis berbasis Web Audio API tanpa file audio berat.",
          "Langsung dapat dimainkan lewat browser melalui GitHub Pages."
        ]
      }
    },
    {
      id: "Nebula-Hearts-3d",
      name: "Nebula Hearts 3D",
      repoName: "Nebula-Hearts-3d",
      category: "fun",
      selected: false,
      abbr: "PYTHON",
      primaryLanguage: "Python",
      stack: ["Python", "3D Graphics"],
      stars: 1,
      forks: 0,
      createdAt: "2026-06-18",
      updatedAt: "2026-06-18",
      repoUrl: "https://github.com/Hugo10-bit/Nebula-Hearts-3d",
      demoUrl: "",
      summary: {
        en: "Creative 3D particle heart visualization scripted in Python exploring mathematical curves and glowing nebula geometry.",
        id: "Eksperimen visualisasi partikel 3D berbentuk hati menggunakan Python yang mengeksplorasi kurva matematis dan efek nebula."
      },
      features: {
        en: [
          "Procedural 3D heart point cloud animation written in Python.",
          "Lightweight standalone script structure (index.py and notes)."
        ],
        id: [
          "Animasi titik partikel 3D prosedural yang ditulis dengan Python.",
          "Struktur skrip ringan yang mudah dijalankan secara lokal."
        ]
      }
    },
    {
      id: "gerberaaa-buatttttttttt-pacaaaaaalllllllll-atuuuuuuuuuuu",
      name: "Gerbera Interactive Bloom",
      repoName: "gerberaaa-buatttttttttt-pacaaaaaalllllllll-atuuuuuuuuuuu",
      category: "fun",
      selected: false,
      abbr: "HTML / AUDIO",
      primaryLanguage: "HTML",
      stack: ["HTML", "CSS", "Audio", "GitHub Pages"],
      stars: 1,
      forks: 0,
      createdAt: "2026-08-12",
      updatedAt: "2026-08-12",
      repoUrl: "https://github.com/Hugo10-bit/gerberaaa-buatttttttttt-pacaaaaaalllllllll-atuuuuuuuuuuu",
      demoUrl: "https://hugo10-bit.github.io/gerberaaa-buatttttttttt-pacaaaaaalllllllll-atuuuuuuuuuuu/",
      previewImage: "assets/img/previews/gerbera.webp",
      summary: {
        en: "Interactive blooming Gerbera flower web animation paired with synchronized background music, hosted on GitHub Pages.",
        id: "Halaman web animasi bunga Gerbera interaktif yang dipadukan dengan audio latar, tayang di GitHub Pages."
      },
      features: {
        en: [
          "Single-file HTML/CSS floral animation experiment.",
          "Integrated audio playback and GitHub Pages deployment."
        ],
        id: [
          "Eksperimen animasi bunga dalam satu halaman HTML/CSS.",
          "Terintegrasi dengan pemutar audio latar dan tayang di GitHub Pages."
        ]
      }
    },
    {
      id: "flowerrr-for-my-girll",
      name: "Animated Flower Card",
      repoName: "flowerrr-for-my-girll",
      category: "fun",
      selected: false,
      abbr: "HTML / CSS",
      primaryLanguage: "HTML",
      stack: ["HTML", "CSS", "GitHub Pages"],
      stars: 0,
      forks: 0,
      createdAt: "2026-11-12",
      updatedAt: "2026-11-12",
      repoUrl: "https://github.com/Hugo10-bit/flowerrr-for-my-girll",
      demoUrl: "https://hugo10-bit.github.io/flowerrr-for-my-girll/",
      previewImage: "assets/img/previews/flower.webp",
      summary: {
        en: "CSS and HTML animated floral greeting page crafted as a personal interactive digital gift.",
        id: "Halaman ucapan bunga beranimasi dengan HTML dan CSS yang dibuat sebagai karya web interaktif personal."
      },
      features: {
        en: [
          "Pure HTML and CSS animated petal motion.",
          "Live static preview on GitHub Pages."
        ],
        id: [
          "Animasi kelopak bunga murni menggunakan HTML dan CSS.",
          "Dapat diakses langsung melalui GitHub Pages."
        ]
      }
    },
    {
      id: "iloveyouu-for-my-girl",
      name: "Interactive Web Note",
      repoName: "iloveyouu-for-my-girl",
      category: "fun",
      selected: false,
      abbr: "HTML / CSS",
      primaryLanguage: "HTML",
      stack: ["HTML", "CSS", "GitHub Pages"],
      stars: 0,
      forks: 0,
      createdAt: "2026-11-12",
      updatedAt: "2026-11-12",
      repoUrl: "https://github.com/Hugo10-bit/iloveyouu-for-my-girl",
      demoUrl: "https://hugo10-bit.github.io/iloveyouu-for-my-girl/",
      previewImage: "assets/img/previews/love.webp",
      summary: {
        en: "Lightweight interactive HTML greeting card experiment published directly via GitHub Pages.",
        id: "Eksperimen kartu ucapan web interaktif ringan berbasis HTML yang dipublikasikan lewat GitHub Pages."
      },
      features: {
        en: [
          "Compact single-page interactive HTML layout.",
          "Published on GitHub Pages for instant mobile sharing."
        ],
        id: [
          "Tata letak HTML interaktif satu halaman yang ringkas.",
          "Dipublikasikan di GitHub Pages agar mudah dibuka di ponsel."
        ]
      }
    },
    {
      id: "kesayangannnn-akuuuu",
      name: "Musical Web Greeting",
      repoName: "kesayangannnn-akuuuu",
      category: "fun",
      selected: false,
      abbr: "HTML / AUDIO",
      primaryLanguage: "HTML",
      stack: ["HTML", "CSS", "Audio", "GitHub Pages"],
      stars: 1,
      forks: 0,
      createdAt: "2026-06-02",
      updatedAt: "2026-06-02",
      repoUrl: "https://github.com/Hugo10-bit/kesayangannnn-akuuuu",
      demoUrl: "https://hugo10-bit.github.io/kesayangannnn-akuuuu/",
      previewImage: "assets/img/previews/sayang.webp",
      summary: {
        en: "Early interactive HTML web greeting combined with custom background audio playback.",
        id: "Halaman web ucapan interaktif awal berbasis HTML yang dipadukan dengan pemutaran audio latar."
      },
      features: {
        en: [
          "Custom interactive HTML page with bundled audio track.",
          "Hosted live on GitHub Pages."
        ],
        id: [
          "Halaman HTML interaktif dengan berkas audio terintegrasi.",
          "Tayang langsung di GitHub Pages."
        ]
      }
    }
  ],

  /* Verified CV data built strictly from Hugo Putra Pratama's real profile and projects */
  cv: {
    headline: { en: "Full-Stack Web Developer", id: "Full-Stack Web Developer" },
    summary: {
      en: "Software engineering student building web applications with Laravel, JavaScript and MySQL. My projects cover student assessment, online ordering and menu management.",
      id: "Siswa Rekayasa Perangkat Lunak yang mengembangkan aplikasi web dengan Laravel, JavaScript, dan MySQL untuk penilaian santri, pemesanan daring, dan pengelolaan menu."
    },
    highlights: {
      kelompok5_toonburger: {
        en: "Built a shopping cart and checkout for dine-in, takeaway and delivery orders.",
        id: "Mengembangkan keranjang belanja dan proses pemesanan untuk makan di tempat, bawa pulang, dan pesan antar."
      },
      LumooCoffe: {
        en: "Built customer sign-in and an admin panel for managing the coffee shop menu.",
        id: "Mengembangkan sistem login pelanggan dan panel admin untuk mengelola menu kedai kopi."
      },
      "arraudhah-project": {
        en: "Centralized student records and Munaqasyah scores across nine subjects for TPQ and RTQ Ar-Raudhah.",
        id: "Mengintegrasikan data santri dan nilai sembilan mata uji Munaqasyah untuk TPQ dan RTQ Ar-Raudhah."
      }
    },
    education: [
      {
        years: { en: "2025 - Present", id: "2025 - Sekarang" },
        school: "SMK TELKOM BANJARBARU",
        url: "https://www.smktelkom-bjb.sch.id/",
        detail: {
          en: "Vocational High School, Rekayasa Perangkat Lunak (Software Engineering)",
          id: "Sekolah Menengah Kejuruan, Rekayasa Perangkat Lunak (RPL)"
        }
      },
      {
        years: { en: "2022 - 2025", id: "2022 - 2025" },
        school: "SMPN 4 BANJARBARU",
        url: "https://smpn4banjarbaru.sch.id/",
        detail: {
          en: "Junior High School",
          id: "Sekolah Menengah Pertama"
        }
      },
      {
        years: { en: "2016 - 2022", id: "2016 - 2022" },
        school: "SDN 2 LUT",
        url: "https://sdn2landasanulintimurbjb.blogspot.com/",
        detail: {
          en: "Elementary School",
          id: "Sekolah Dasar"
        }
      },
      {
        years: { en: "2014 - 2016", id: "2014 - 2016" },
        school: "TK RINDAM VI MULAWARMAN",
        url: "",
        detail: {
          en: "Kindergarten",
          id: "Taman Kanak-Kanak"
        }
      }
    ],
    skills: [
      { group: { en: "Development", id: "Pengembangan" }, items: "PHP, Laravel, JavaScript, HTML, CSS, Python, MySQL" },
      { group: { en: "Tools", id: "Perangkat" }, items: "Git, Docker, Vercel" }
    ]
  },

  /* UI Strings (EN / ID) - Capitalized Title Case throughout */
  ui: {
    en: {
      skipToContent: "Skip to Main Content",
      navAbout: "About",
      navProjects: "Projects",
      navRepos: "Repositories",
      navReposShort: "Repos",
      navCv: "CV",
      openSearch: "Search Portfolio (Ctrl+K)",
      toggleTheme: "Toggle Color Theme",
      toggleLang: "Switch Language to Indonesian",
      openMenu: "Toggle Navigation Menu",
      viewAllProjects: "View All Projects",
      browseProjectsBtn: "Browse Projects",
      viewCvBtn: "View CV",
      newsTitle: "News",
      selectedTitle: "Selected Projects",
      codeBtn: "Code",
      demoBtn: "Live Site",
      detailsBtn: "Details",
      projectsTitle: "Projects",
      projectsSubtitle: "Selected original repositories from GitHub, grouped into web applications (Work) and interactive creative experiments (Fun).",
      filterAll: "All",
      filterWork: "Work",
      filterFun: "Fun",
      searchPlaceholder: "Filter by name or stack...",
      workCategory: "Work",
      funCategory: "Fun",
      showingCount: "Showing {shown} of {total} Projects",
      emptyProjectsTitle: "No Matching Projects",
      emptyProjectsBody: "Try clearing the search query or switching back to all categories.",
      resetFilters: "Reset Filters",
      reposTitle: "Repositories",
      reposSubtitle: "Open-source repositories and language overview from github.com/Hugo10-bit.",
      reposPublicLabel: "Public Repos",
      reposFollowersLabel: "Followers",
      reposFollowingLabel: "Following",
      syncGithub: "Sync Live from GitHub",
      syncing: "Syncing...",
      syncSnapshot: "Snapshot: Dec 2026",
      syncSuccess: "Synced Live from GitHub API",
      syncError: "Could not reach GitHub API (offline or rate-limited). Showing last available data.",
      retrySync: "Retry Sync",
      sortUpdated: "Sort: Recently Updated",
      sortStars: "Sort: Most Stars",
      sortName: "Sort: Name (A-Z)",
      langAll: "All Languages",
      emptyReposTitle: "No Repositories Match This Filter",
      emptyReposBody: "Choose another programming language or reset your search keyword.",
      cvTitle: "CV",
      cvSubtitle: "Available in English and Indonesian.",
      printCv: "Print / Save PDF",
      cvSummaryTitle: "Summary",
      cvExperienceTitle: "Selected Projects",
      cvSkillsTitle: "Skills",
      cvEducationTitle: "Education",
      cvBirthLabel: "Born",
      modalFeatures: "Key Highlights",
      modalClose: "Close",
      modalOpenRepo: "Open GitHub Repository",
      modalOpenDemo: "Open Live Website",
      searchModalPlaceholder: "Search projects, pages, or technologies...",
      searchNoResults: "No matching pages or projects found for that query.",
      searchHintNav: "Use Up/Down and Enter to Open",
      searchHintEsc: "ESC to Close",
      chatButton: "Ask AI",
      chatTitle: "AI Assistant",
      chatSubtitle: "Ask anything or about Hugo",
      chatWelcome: "Hi! I can help answer any question (coding, school topics, writing, general knowledge) or tell you about Hugo's projects and CV.",
      chatPlaceholder: "Ask anything...",
      chatSend: "Send",
      chatClear: "Clear Chat",
      chatClose: "Close Chat",
      chatThinking: "Thinking...",
      chatRetry: "Retry",
      chatErrNotConfigured: "Gemini AI is not connected yet. Add GEMINI_API_KEY in Vercel Environment Variables and redeploy.",
      chatErrUnavailable: "Gemini AI is temporarily unavailable. Please try again in a moment.",
      chatPrompts: [
        "Tell me about Hugo's projects",
        "Explain MVC in Laravel simply",
        "Help me write a MySQL query"
      ]
    },
    id: {
      skipToContent: "Lompat ke Konten Utama",
      navAbout: "Tentang",
      navProjects: "Project",
      navRepos: "Repositori",
      navReposShort: "Repo",
      navCv: "CV",
      openSearch: "Cari di Portofolio (Ctrl+K)",
      toggleTheme: "Ganti Tema Warna",
      toggleLang: "Ganti Bahasa ke Inggris",
      openMenu: "Buka Menu Navigasi",
      viewAllProjects: "Lihat Semua Project",
      browseProjectsBtn: "Lihat Project",
      viewCvBtn: "Lihat CV",
      newsTitle: "Pembaruan",
      selectedTitle: "Project Pilihan",
      codeBtn: "Kode",
      demoBtn: "Website",
      detailsBtn: "Detail",
      projectsTitle: "Project",
      projectsSubtitle: "Koleksi repositori original dari GitHub, dikelompokkan menjadi aplikasi web (Work) dan eksperimen kreatif interaktif (Fun).",
      filterAll: "Semua",
      filterWork: "Work",
      filterFun: "Fun",
      searchPlaceholder: "Cari nama atau teknologi...",
      workCategory: "Work",
      funCategory: "Fun",
      showingCount: "Menampilkan {shown} dari {total} Project",
      emptyProjectsTitle: "Tidak Ada Project yang Cocok",
      emptyProjectsBody: "Coba hapus kata kunci pencarian atau kembali ke semua kategori.",
      resetFilters: "Reset Filter",
      reposTitle: "Repositori",
      reposSubtitle: "Daftar repositori open-source dan ringkasan bahasa pemrograman dari github.com/Hugo10-bit.",
      reposPublicLabel: "Repo Publik",
      reposFollowersLabel: "Pengikut",
      reposFollowingLabel: "Mengikuti",
      syncGithub: "Sinkronisasi Live GitHub",
      syncing: "Menyinkronkan...",
      syncSnapshot: "Data Tersimpan: Des 2026",
      syncSuccess: "Berhasil Disinkronkan dari GitHub API",
      syncError: "Tidak dapat menghubungi GitHub API (offline atau batas kuota). Menampilkan data terakhir yang tersedia.",
      retrySync: "Coba Lagi",
      sortUpdated: "Urutkan: Terbaru Diperbarui",
      sortStars: "Urutkan: Bintang Terbanyak",
      sortName: "Urutkan: Nama (A-Z)",
      langAll: "Semua Bahasa",
      emptyReposTitle: "Tidak Ada Repositori yang Cocok",
      emptyReposBody: "Pilih bahasa pemrograman lain atau kosongkan kata kunci pencarian.",
      cvTitle: "CV",
      cvSubtitle: "Tersedia dalam bahasa Indonesia dan Inggris.",
      printCv: "Cetak / Simpan PDF",
      cvSummaryTitle: "Ringkasan",
      cvExperienceTitle: "Proyek Pilihan",
      cvSkillsTitle: "Kemampuan",
      cvEducationTitle: "Pendidikan",
      cvBirthLabel: "Lahir",
      modalFeatures: "Fitur Utama",
      modalClose: "Tutup",
      modalOpenRepo: "Buka Repositori GitHub",
      modalOpenDemo: "Buka Website Langsung",
      searchModalPlaceholder: "Cari project, halaman, atau teknologi...",
      searchNoResults: "Tidak ditemukan halaman atau project untuk kata kunci tersebut.",
      searchHintNav: "Gunakan Atas/Bawah dan Enter",
      searchHintEsc: "ESC untuk Tutup",
      chatButton: "Tanya AI",
      chatTitle: "Asisten AI",
      chatSubtitle: "Tanya apa saja atau tentang Hugo",
      chatWelcome: "Halo! Saya bisa bantu jawab pertanyaan apa saja (coding, pelajaran sekolah, penulisan, pengetahuan umum) atau informasi tentang project dan CV Hugo.",
      chatPlaceholder: "Tanya apa saja...",
      chatSend: "Kirim",
      chatClear: "Hapus Chat",
      chatClose: "Tutup Chat",
      chatThinking: "Sedang mengetik...",
      chatRetry: "Coba Lagi",
      chatErrNotConfigured: "Gemini AI belum tersambung. Tambahkan GEMINI_API_KEY di Vercel Environment Variables lalu Redeploy.",
      chatErrUnavailable: "Layanan Gemini AI sedang sibuk atau belum merespons. Silakan coba lagi sebentar lagi.",
      chatPrompts: [
        "Ceritakan project yang dibuat Hugo",
        "Jelaskan konsep MVC di Laravel",
        "Bantu buatkan query MySQL"
      ]
    }
  }
};
