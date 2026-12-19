import type { PortfolioData } from '@/types/portfolio';

export const portfolioData: PortfolioData = {
  identity: {
    fullName: 'Achmad Miftakhul Hafi',
    nickname: 'Hafi',
    handle: 'Vyee',
    monogram: 'VY',
    role: {
      en: 'Backend, Mobile & Machine Learning Developer',
      id: 'Developer Backend, Mobile & Machine Learning',
    },
    location: 'Indonesia (East Java)',
    availability: {
      en: 'Open for Freelance',
      id: 'Tersedia untuk Freelance',
    },
    tagline: {
      en: 'Building structured Laravel backends, cross-platform Flutter apps, and applied Machine Learning workflows designed for clarity and long-term maintainability.',
      id: 'Membangun backend Laravel yang terstruktur, aplikasi mobile Flutter lintas platform, dan alur kerja Machine Learning terapan yang rapi serta mudah dirawat.',
    },
    bio: {
      en: 'Software Engineering student and Backend Developer Intern focused on layered SOLID architectures, transactional data integrity, cross-platform mobile apps, and practical automation.',
      id: 'Siswa Rekayasa Perangkat Lunak dan Backend Developer Intern yang berfokus pada arsitektur SOLID berlapis, integritas data transaksional, aplikasi mobile lintas platform, dan otomasi praktis.',
    },
  },
  portraitPath: '/avatar.jpg',
  aboutParagraphs: {
    en: [
      'I am Achmad Miftakhul Hafi (Vyee), a Software Engineering student at SMKN 1 Sukorejo and Backend Developer Intern at PT. Humma Teknologi Indonesia (Hummatech). My daily engineering work centers on designing layered SOLID Laravel backends, transactional MySQL and PostgreSQL schemas, and cross-platform Flutter clients.',
      'Beyond web and mobile delivery, I build read-only Python network automation tools for field technicians, design structured AI prompt workflows, and run classical Machine Learning experiments in Python and Scikit-learn with a focus on clean, maintainable systems.',
    ],
    id: [
      'Saya Achmad Miftakhul Hafi (Vyee), siswa Rekayasa Perangkat Lunak di SMKN 1 Sukorejo dan Backend Developer Intern di PT. Humma Teknologi Indonesia (Hummatech). Pekerjaan harian saya berfokus pada perancangan backend Laravel SOLID berlapis, skema transaksional MySQL dan PostgreSQL, serta klien mobile Flutter lintas platform.',
      'Di luar pengembangan web dan mobile, saya membangun utilitas otomasi jaringan Python read-only untuk teknisi lapangan, merancang alur kerja prompt AI terstruktur, dan menjalankan eksperimen Machine Learning klasik menggunakan Python dan Scikit-learn.',
    ],
  },
  marqueeDomains: {
    en: [
      'Backend Architecture',
      'SOLID Laravel Services',
      'Cross-Platform Mobile',
      'Transactional Integrity',
      'Applied Machine Learning',
      'Network SSH Automation',
      'Payment Gateway Webhooks',
      'AI Workflow Tooling',
    ],
    id: [
      'Arsitektur Backend',
      'Layanan Laravel SOLID',
      'Mobile Lintas Platform',
      'Integritas Transaksional',
      'Machine Learning Terapan',
      'Otomasi SSH Jaringan',
      'Webhook Payment Gateway',
      'Perangkat Alur Kerja AI',
    ],
  },
  marqueeStack: [
    'Laravel 13',
    'PHP 8.3',
    'Flutter',
    'Dart',
    'MySQL',
    'PostgreSQL',
    'Supabase',
    'Python 3',
    'Scikit-learn',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Sanctum & RBAC',
    'Midtrans & Tripay',
    'Netmiko SSH',
    'Linux',
  ],
  skillsModal: {
    areas: [
      {
        id: 'layered-backend',
        title: {
          en: 'Layered Backend Architecture',
          id: 'Arsitektur Backend Berlapis',
        },
        description: {
          en: 'SOLID Laravel services separating Controllers, FormRequests, Services, and Repositories with Sanctum & Spatie RBAC.',
          id: 'Layanan Laravel SOLID yang memisahkan Controller, FormRequest, Service, dan Repository dengan Sanctum & Spatie RBAC.',
        },
        stack: ['Laravel 13', 'PHP 8.3', 'Sanctum', 'Spatie RBAC'],
      },
      {
        id: 'mobile-clients',
        title: {
          en: 'Cross-Platform Mobile Apps',
          id: 'Aplikasi Mobile Lintas Platform',
        },
        description: {
          en: 'Operational and consumer Android apps in Flutter connected to rate-limited REST APIs and Supabase RPC.',
          id: 'Aplikasi Android operasional dan konsumen dengan Flutter yang terhubung ke REST API berbatas laju dan Supabase RPC.',
        },
        stack: ['Flutter', 'Dart', 'REST API', 'Supabase'],
      },
      {
        id: 'database-integrity',
        title: {
          en: 'Relational & Transactional Data',
          id: 'Basis Data Relasional & Transaksional',
        },
        description: {
          en: 'Normalized schemas, PostgreSQL Row-Level Security (RLS), atomic RPC functions, idempotency keys, and audit logs.',
          id: 'Skema ternormalisasi, PostgreSQL Row-Level Security (RLS), fungsi RPC atomik, idempotency key, dan log audit.',
        },
        stack: ['MySQL', 'PostgreSQL', 'SQLite', 'RLS & RPC'],
      },
      {
        id: 'payment-integrations',
        title: {
          en: 'Payment & Webhook Verification',
          id: 'Integrasi Pembayaran & Webhook',
        },
        description: {
          en: 'Idempotent Midtrans VA/QRIS and Tripay callback signature verification, OAuth testing, and Ngrok tunneling.',
          id: 'Verifikasi signature callback Midtrans VA/QRIS dan Tripay secara idempoten, uji OAuth, serta tunneling Ngrok.',
        },
        stack: ['Midtrans', 'Tripay API', 'OAuth', 'Ngrok'],
      },
      {
        id: 'applied-ml',
        title: {
          en: 'Applied Machine Learning',
          id: 'Machine Learning Terapan',
        },
        description: {
          en: 'Supervised and unsupervised modeling in Python: Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, K-Means.',
          id: 'Pemodelan supervised dan unsupervised di Python: Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, K-Means.',
        },
        stack: ['Python 3', 'Scikit-learn', 'Jupyter', 'SVM / RF'],
      },
      {
        id: 'automation-tooling',
        title: {
          en: 'Network Automation & AI Tooling',
          id: 'Otomasi Jaringan & Perangkat AI',
        },
        description: {
          en: 'Read-only Netmiko SSH Telegram bots for GPON/OLT checks and deterministic rule-based LLM prompt builders.',
          id: 'Bot Telegram SSH Netmiko read-only untuk pengecekan GPON/OLT dan penyusun prompt LLM deterministik berbasis aturan.',
        },
        stack: ['Netmiko SSH', 'React', 'TypeScript', 'Zod'],
      },
    ],
    stack: [
      'Laravel 13',
      'PHP 8.3',
      'Flutter',
      'Dart',
      'MySQL',
      'PostgreSQL',
      'Supabase',
      'SQLite',
      'Python 3',
      'Scikit-learn',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'Midtrans & Tripay',
      'Netmiko SSH',
    ],
  },
  focusAreas: [
    {
      id: 'backend',
      title: {
        en: 'Backend Architecture',
        id: 'Arsitektur Backend',
      },
      summary: {
        en: 'Layered SOLID Laravel services, Sanctum & RBAC authorization, webhook verification, and relational schema design.',
        id: 'Layanan Laravel SOLID berlapis, otorisasi Sanctum & RBAC, verifikasi webhook, dan perancangan skema relasional.',
      },
      stack: ['Laravel', 'PHP 8.3', 'MySQL', 'REST API'],
    },
    {
      id: 'mobile',
      title: {
        en: 'Cross-Platform Mobile',
        id: 'Mobile Lintas Platform',
      },
      summary: {
        en: 'Operational and consumer Android applications in Flutter paired with REST APIs or Supabase PostgreSQL RLS & RPC.',
        id: 'Aplikasi Android operasional dan konsumen dengan Flutter yang terhubung ke REST API atau Supabase PostgreSQL RLS & RPC.',
      },
      stack: ['Flutter', 'Dart', 'Supabase'],
    },
    {
      id: 'ml-automation',
      title: {
        en: 'Applied ML & Automation',
        id: 'ML Terapan & Otomasi',
      },
      summary: {
        en: 'Classical Machine Learning experimentation in Python, network SSH automation bots, and structured AI prompt tooling.',
        id: 'Eksperimen Machine Learning klasik dengan Python, bot otomasi SSH jaringan, dan perangkat alur kerja AI terstruktur.',
      },
      stack: ['Python', 'Scikit-learn', 'AI Tooling'],
    },
  ],
  projects: [
    {
      id: 'huniyuk',
      visualKey: 'huniyuk',
      title: 'HuniYuk',
      year: '2026',
      featured: true,
      statusCode: 'PROD',
      categories: ['backend', 'mobile', 'web'],
      role: {
        en: 'Backend Dev & Mobile Dev',
        id: 'Backend Dev & Mobile Dev',
      },
      status: {
        en: 'Team Production Project',
        id: 'Proyek Tim Produksi',
      },
      summary: {
        en: 'Boarding-house discovery and management platform for Tenants, Owners, and Admins with layered SOLID Laravel backend, Midtrans billing, and Flutter mobile app.',
        id: 'Platform pencarian dan pengelolaan indekos untuk Penyewa, Pemilik, dan Admin dengan backend Laravel SOLID berlapis, tagihan Midtrans, dan aplikasi Flutter.',
      },
      problem: {
        en: 'Boarding-house owners and tenants lacked a unified system for room availability, verified digital payments, recurring billing reminders, and structured damage reporting.',
        id: 'Pemilik dan penyewa indekos belum memiliki sistem terpadu untuk ketersediaan kamar, pembayaran digital terverifikasi, pengingat tagihan berkala, dan pelaporan kerusakan terstruktur.',
      },
      architecture: {
        en: 'Engineered a layered SOLID Laravel 13 backend separating Controllers, FormRequests, Services, and Repositories, secured with Sanctum tokens, Spatie RBAC, Google OAuth + OTP, and verified Midtrans VA/QRIS webhooks.',
        id: 'Merancang backend Laravel 13 berarsitektur SOLID berlapis yang memisahkan Controller, FormRequest, Service, dan Repository, diamankan dengan Sanctum, Spatie RBAC, Google OAuth + OTP, serta webhook Midtrans VA/QRIS.',
      },
      highlights: {
        en: [
          'Multi-role access control across Tenant, Owner, and Admin using Spatie RBAC and Sanctum',
          'Automated Midtrans VA & QRIS payment webhook verification with idempotent invoice updates',
          'Scheduled WhatsApp billing reminders and end-to-end room damage ticketing workflow',
          'Cross-platform Flutter mobile client synchronized with React web management dashboard',
        ],
        id: [
          'Kontrol akses multi-peran untuk Penyewa, Pemilik, dan Admin menggunakan Spatie RBAC dan Sanctum',
          'Verifikasi webhook pembayaran Midtrans VA & QRIS otomatis dengan pembaruan tagihan idempoten',
          'Pengingat tagihan WhatsApp terjadwal serta alur tiket pelaporan kerusakan kamar menyeluruh',
          'Klien mobile Flutter lintas platform yang tersinkronisasi dengan dasbor web React',
        ],
      },
      tech: [
        'Laravel 13',
        'PHP 8.3',
        'Flutter',
        'Dart',
        'MySQL',
        'Sanctum',
        'Spatie RBAC',
        'Midtrans',
        'React',
      ],
      metrics: [
        {
          label: { en: 'Roles', id: 'Peran' },
          value: '3 Actors',
        },
        {
          label: { en: 'Payments', id: 'Pembayaran' },
          value: 'VA / QRIS',
        },
        {
          label: { en: 'Architecture', id: 'Arsitektur' },
          value: 'SOLID Layered',
        },
      ],
    },
    {
      id: 'wirapos',
      visualKey: 'wirapos',
      title: 'WiraPOS',
      year: '2026',
      featured: true,
      statusCode: 'LIVE',
      categories: ['backend'],
      role: {
        en: 'Backend Developer (Intern)',
        id: 'Backend Developer (Magang)',
      },
      status: {
        en: 'Industry Product · Hummatech',
        id: 'Produk Industri · Hummatech',
      },
      summary: {
        en: 'Cloud Point of Sales platform for SMEs. Built backend statistics endpoints, OAuth integration testing, Tripay payment gateway callbacks via Ngrok, and production bug fixes.',
        id: 'Platform Point of Sales berbasis cloud untuk UMKM. Membangun endpoint statistik backend, pengujian integrasi OAuth, callback payment gateway Tripay via Ngrok, dan perbaikan bug.',
      },
      problem: {
        en: 'SME merchants needed reliable sales summary endpoints and verified payment gateway callbacks during active product iteration at Hummatech.',
        id: 'Pelaku UMKM membutuhkan endpoint ringkasan penjualan yang akurat dan callback payment gateway terverifikasi selama iterasi aktif produk di Hummatech.',
      },
      architecture: {
        en: 'Implemented optimized MySQL aggregation queries in Laravel for store analytics, validated OAuth flows in Postman, and tunnelled Tripay webhook callbacks locally using Ngrok.',
        id: 'Mengimplementasikan kueri agregasi MySQL yang teroptimasi di Laravel untuk analitik toko, memvalidasi alur OAuth di Postman, dan menguji callback webhook Tripay secara lokal via Ngrok.',
      },
      highlights: {
        en: [
          'Delivered backend statistics endpoints for daily, monthly, and product-level POS metrics',
          'Integrated and verified Tripay payment gateway callback signatures through Ngrok tunneling',
          'Tested OAuth authentication flows and documented endpoint contracts in Postman',
        ],
        id: [
          'Menyelesaikan endpoint statistik backend untuk metrik POS harian, bulanan, dan per produk',
          'Mengintegrasikan serta memverifikasi signature callback payment gateway Tripay via Ngrok',
          'Menguji alur autentikasi OAuth dan mendokumentasikan kontrak endpoint di Postman',
        ],
      },
      tech: [
        'Laravel',
        'PHP',
        'MySQL',
        'Tripay API',
        'OAuth',
        'Postman',
        'Ngrok',
      ],
      metrics: [
        {
          label: { en: 'Gateway', id: 'Gateway' },
          value: 'Tripay API',
        },
        {
          label: { en: 'Testing', id: 'Pengujian' },
          value: 'Postman + Ngrok',
        },
      ],
    },
    {
      id: 'fiber',
      visualKey: 'fiber',
      title: 'Fiber Monitoring Bot',
      year: '2026',
      featured: true,
      statusCode: 'LIVE',
      categories: ['backend', 'ai-tools'],
      role: {
        en: 'Python & Network Automation Dev',
        id: 'Developer Python & Otomasi Jaringan',
      },
      status: {
        en: 'Operational Utility Bot',
        id: 'Bot Utilitas Operasional',
      },
      summary: {
        en: 'Telegram bot enabling field technicians to inspect GPON/OLT ONU Rx Power live via read-only Netmiko SSH, regex parsing, and threshold classification.',
        id: 'Bot Telegram bagi teknisi lapangan untuk memeriksa ONU Rx Power GPON/OLT secara langsung melalui Netmiko SSH read-only, parsing regex, dan klasifikasi ambang batas.',
      },
      problem: {
        en: 'Field fiber technicians needed immediate optical signal checks without waiting for NOC engineers or manually navigating raw OLT CLI sessions on mobile.',
        id: 'Teknisi fiber lapangan membutuhkan pengecekan sinyal optik instan tanpa harus menunggu tim NOC atau menavigasi sesi CLI OLT secara manual dari ponsel.',
      },
      architecture: {
        en: 'Built a Python 3 Telegram bot executing strictly read-only Netmiko SSH commands (`show pon power onu-rx`), extracting dBm values via regex, caching OLT targets in SQLite, and classifying health from NORMAL to OFFLINE.',
        id: 'Membangun bot Telegram Python 3 yang menjalankan perintah SSH Netmiko read-only (`show pon power onu-rx`), mengekstrak nilai dBm dengan regex, menyimpan daftar OLT di SQLite, dan mengklasifikasikan status dari NORMAL hingga OFFLINE.',
      },
      highlights: {
        en: [
          'Read-only Netmiko SSH execution ensuring zero risk of unintended OLT configuration changes',
          'Deterministic regex parser converting raw CLI tables into structured dBm health states',
          'Threshold classification (NORMAL to OFFLINE) delivered in seconds inside Telegram',
        ],
        id: [
          'Eksekusi SSH Netmiko read-only untuk memastikan nol risiko perubahan konfigurasi OLT',
          'Parser regex deterministik yang mengubah tabel CLI mentah menjadi status sinyal dBm terstruktur',
          'Klasifikasi ambang batas (NORMAL hingga OFFLINE) terkirim dalam hitungan detik di Telegram',
        ],
      },
      tech: [
        'Python 3',
        'Telegram Bot',
        'Netmiko SSH',
        'SQLite',
        'Regex Parser',
      ],
      metrics: [
        {
          label: { en: 'Access', id: 'Akses' },
          value: 'Read-Only SSH',
        },
        {
          label: { en: 'Output', id: 'Keluaran' },
          value: 'dBm Classified',
        },
      ],
    },
    {
      id: 'avms',
      visualKey: 'avms',
      title: 'AVMS — PT ALDM',
      year: '2026',
      featured: true,
      statusCode: 'INTERNAL',
      categories: ['backend', 'mobile'],
      role: {
        en: 'Backend & API Developer',
        id: 'Developer Backend & API',
      },
      status: {
        en: 'Internal System',
        id: 'Sistem Internal',
      },
      summary: {
        en: 'Automated Visitor Management System connecting receptionists and admins through a rate-limited Flutter REST API and web administration dashboard.',
        id: 'Sistem Manajemen Tamu Otomatis yang menghubungkan resepsionis dan admin melalui REST API Flutter berbatas laju dan dasbor administrasi web.',
      },
      problem: {
        en: 'Manual paper visitor logbooks slowed down lobby check-ins and lacked real-time visibility for internal security and administration teams.',
        id: 'Buku tamu manual memperlambat proses check-in lobi dan tidak memberikan visibilitas real-time bagi tim keamanan dan administrasi internal.',
      },
      architecture: {
        en: 'Built a Laravel 13 REST API with rate limiting, structured JSON resource transformers for the Flutter receptionist app, and a Tailwind CSS web admin console.',
        id: 'Membangun REST API Laravel 13 dengan rate limiting, transformer JSON terstruktur untuk aplikasi resepsionis Flutter, dan konsol admin web Tailwind CSS.',
      },
      highlights: {
        en: [
          'Rate-limited Flutter REST API endpoints for fast visitor check-in and check-out',
          'Centralized web dashboard for real-time visitor logs and host notifications',
          'Clean separation between mobile API routes and administrative web workflows',
        ],
        id: [
          'Endpoint REST API Flutter dengan rate limiting untuk check-in dan check-out tamu yang cepat',
          'Dasbor web terpusat untuk log kunjungan real-time dan notifikasi penerima tamu',
          'Pemisahan rapi antara rute API mobile dan alur kerja web administratif',
        ],
      },
      tech: [
        'Laravel 13',
        'PHP 8.3',
        'Flutter API',
        'MySQL',
        'Tailwind CSS',
        'REST API',
      ],
      metrics: [
        {
          label: { en: 'API Guard', id: 'Proteksi API' },
          value: 'Rate-Limited',
        },
        {
          label: { en: 'Clients', id: 'Klien' },
          value: 'Flutter + Web',
        },
      ],
    },
    {
      id: 'spc',
      visualKey: 'spc',
      title: 'SPC Sosro Pallet Counter',
      year: '2026',
      featured: true,
      statusCode: 'ARCH',
      categories: ['mobile', 'backend'],
      role: {
        en: 'Mobile & System Architect',
        id: 'Arsitek Mobile & Sistem',
      },
      status: {
        en: 'Architecture & PRD',
        id: 'Arsitektur & PRD',
      },
      summary: {
        en: 'Android warehouse operational app for Operator and Admin roles featuring PostgreSQL RLS/RPC stock integrity, idempotency keys, immutable audit logs, and CSV/PDF export.',
        id: 'Aplikasi operasional gudang Android untuk peran Operator dan Admin dengan integritas stok PostgreSQL RLS/RPC, idempotency key, log audit permanen, dan ekspor CSV/PDF.',
      },
      problem: {
        en: 'High-frequency pallet movement in warehouse operations risks duplicate submissions, stock drift under poor connectivity, and untraceable manual edits.',
        id: 'Pergerakan palet berfrekuensi tinggi di gudang berisiko memicu input ganda, selisih stok saat jaringan lemah, dan perubahan manual yang sulit dilacak.',
      },
      architecture: {
        en: 'Designed a Flutter Android client backed by Supabase PostgreSQL using Row-Level Security (RLS), atomic RPC transactions, client-generated idempotency keys, and append-only audit trails.',
        id: 'Merancang klien Flutter Android dengan backend Supabase PostgreSQL menggunakan Row-Level Security (RLS), transaksi RPC atomik, idempotency key dari klien, dan jejak audit append-only.',
      },
      highlights: {
        en: [
          'Atomic PostgreSQL RPC functions preventing race conditions and negative pallet balances',
          'Idempotency key enforcement for safe retries on unstable warehouse Wi-Fi',
          'Immutable audit log table and one-tap CSV/PDF operational reporting',
        ],
        id: [
          'Fungsi RPC PostgreSQL atomik untuk mencegah race condition dan saldo palet negatif',
          'Penerapan idempotency key agar pengiriman ulang aman saat koneksi Wi-Fi gudang tidak stabil',
          'Tabel log audit permanen serta ekspor laporan operasional CSV/PDF sekali ketuk',
        ],
      },
      tech: [
        'Flutter',
        'Dart',
        'Supabase',
        'PostgreSQL',
        'RLS & RPC',
      ],
      metrics: [
        {
          label: { en: 'Integrity', id: 'Integritas' },
          value: 'Idempotent RPC',
        },
        {
          label: { en: 'Exports', id: 'Ekspor' },
          value: 'CSV / PDF',
        },
      ],
    },
    {
      id: 'promptforge',
      visualKey: 'promptforge',
      title: 'PromptForge & ML Labs',
      year: '2026',
      featured: true,
      statusCode: 'LABS',
      categories: ['web', 'ai-tools'],
      role: {
        en: 'Full-Stack & Applied ML Dev',
        id: 'Developer Full-Stack & ML Terapan',
      },
      status: {
        en: 'Personal & Research Labs',
        id: 'Proyek Pribadi & Riset',
      },
      summary: {
        en: 'AI Master Prompt Builder with a 6-step guided workflow, 10-section generator, and quality linting alongside classical Scikit-learn ML model experiments.',
        id: 'AI Master Prompt Builder dengan alur 6 langkah terpandu, generator 10 bagian, dan linting kualitas bersama eksperimen model ML klasik di Scikit-learn.',
      },
      problem: {
        en: 'Ad-hoc prompts produce inconsistent LLM outputs when teams omit constraints and schemas, while classical ML evaluation requires disciplined baseline comparisons.',
        id: 'Prompt yang ditulis secara spontan menghasilkan keluaran LLM yang tidak konsisten saat batasan dan skema terlewat, sementara evaluasi ML klasik membutuhkan perbandingan baseline yang disiplin.',
      },
      architecture: {
        en: 'Built a React + TypeScript + Zustand studio validated with Zod schemas and Laravel 13 version persistence, paired with Python & Jupyter notebooks evaluating Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, and K-Means.',
        id: 'Membangun studio React + TypeScript + Zustand bervalidasi Zod dengan penyimpanan versi di Laravel 13, dipadukan dengan notebook Python & Jupyter untuk mengevaluasi Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, dan K-Means.',
      },
      highlights: {
        en: [
          '6-step guided builder compiling 10-section structured prompts across 12 engineering & content task types',
          'Rule-based prompt linter scoring specificity, constraints, and schema completeness in real time',
          'Classical ML evaluation suite in Python & Scikit-learn covering supervised and clustering baselines',
        ],
        id: [
          'Penyusun terpandu 6 langkah yang merangkai prompt terstruktur 10 bagian untuk 12 tipe tugas',
          'Linter prompt berbasis aturan yang menilai kejelasan, batasan, dan kelengkapan skema secara real-time',
          'Rangkaian evaluasi ML klasik di Python & Scikit-learn untuk model supervised dan clustering',
        ],
      },
      tech: [
        'React',
        'TypeScript',
        'Zustand',
        'Zod',
        'Laravel 13',
        'Python',
        'Scikit-learn',
      ],
      metrics: [
        {
          label: { en: 'Workflow', id: 'Alur Kerja' },
          value: '6-Step / 10-Sec',
        },
        {
          label: { en: 'Models', id: 'Model ML' },
          value: '7 Algorithms',
        },
      ],
    },
    {
      id: 'satu-sekolah',
      visualKey: 'satusekolah',
      title: 'Satu-Sekolah',
      year: '2026',
      statusCode: 'LIVE',
      categories: ['backend', 'web'],
      role: {
        en: 'Full-Stack & Backend Developer',
        id: 'Developer Full-Stack & Backend',
      },
      status: {
        en: 'School Management Platform · Live Demo',
        id: 'Platform Manajemen Sekolah · Live Demo',
      },
      summary: {
        en: 'Integrated school management platform unifying academics, PKL internship portal, approval-based scheduling, GPS/photo attendance, and a public school portal for multi-role users.',
        id: 'Platform manajemen sekolah terpadu yang menyatukan akademik, portal PKL, penjadwalan berbasis persetujuan, presensi GPS/foto, dan portal publik sekolah untuk berbagai peran pengguna.',
      },
      problem: {
        en: 'Schools managed schedules, attendance, assessments, and PKL internship logs across spreadsheets and chat groups, creating scheduling conflicts, slow approvals, and opaque audit trails.',
        id: 'Sekolah mengelola jadwal, presensi, penilaian, dan log PKL lewat spreadsheet serta grup chat sehingga memicu bentrok jadwal, persetujuan lambat, dan jejak audit yang tidak jelas.',
      },
      architecture: {
        en: 'Built a Laravel 13 monolith with Blade, Tailwind CSS, and Spatie RBAC: approval-based schedule validation checks teacher, class, and room conflicts, while server-side middleware and policies guard attendance, tasks, exams, PKL journals, and public portal content.',
        id: 'Membangun monolit Laravel 13 dengan Blade, Tailwind CSS, dan Spatie RBAC: validasi jadwal berbasis persetujuan memeriksa bentrok guru, kelas, dan ruangan, sementara middleware serta policy sisi server menjaga presensi, tugas, ujian, jurnal PKL, dan konten portal publik.',
      },
      highlights: {
        en: [
          'Approval-based schedule workflow validating teacher, classroom, and room conflicts before publishing',
          'Role-scoped dashboards for admin, teachers, homeroom teachers, PKL mentors, and students with server-side authorization',
          'GPS/photo PKL attendance, daily journals, leave requests, task submissions, and grading workflows',
          'Public school portal for news, announcements, and events plus OTP password recovery and 96 passing tests',
        ],
        id: [
          'Alur pengajuan jadwal dengan validasi bentrok guru, kelas, dan ruangan sebelum diterbitkan admin',
          'Dasbor sesuai peran untuk admin, guru, wali kelas, pembimbing PKL, dan siswa dengan otorisasi sisi server',
          'Presensi PKL GPS/foto, jurnal harian, izin, pengumpulan tugas, dan alur penilaian',
          'Portal publik sekolah untuk berita, pengumuman, dan agenda plus pemulihan kata sandi OTP dan 96 pengujian lulus',
        ],
      },
      tech: [
        'Laravel 13',
        'PHP 8.3',
        'Blade',
        'Tailwind CSS',
        'Vite',
        'Spatie RBAC',
        'SQLite',
        'Docker',
      ],
      metrics: [
        {
          label: { en: 'Access', id: 'Akses' },
          value: 'Multi-Role RBAC',
        },
        {
          label: { en: 'Workflow', id: 'Alur' },
          value: 'Schedule Approval',
        },
        {
          label: { en: 'Tests', id: 'Pengujian' },
          value: '96 Passing',
        },
      ],
      links: {
        repo: 'https://github.com/HapieeOur/Satu-Sekolah',
        demo: 'https://satu-sekolah.vercel.app',
      },
    },
    {
      id: 'gobite',
      visualKey: 'gobite',
      title: 'GoBite',
      year: '2026',
      statusCode: 'PROD',
      categories: ['mobile'],
      role: {
        en: 'Mobile Developer (Flutter)',
        id: 'Developer Mobile (Flutter)',
      },
      status: {
        en: 'Restaurant Self-Ordering App',
        id: 'Aplikasi Pemesanan Restoran Mandiri',
      },
      summary: {
        en: 'Flutter restaurant ordering app with dine-in table selection, categorized menu browsing, cart & checkout, order status tracking, and a realtime admin dashboard backed by Supabase.',
        id: 'Aplikasi pemesanan restoran berbasis Flutter dengan pilih meja dine-in, katalog menu berkategori, keranjang & checkout, lacak status pesanan, dan dasbor admin realtime di Supabase.',
      },
      problem: {
        en: 'Small restaurants needed a lightweight self-ordering flow that tracks occupied tables, incoming orders, and menu availability without maintaining a custom backend server.',
        id: 'Restoran kecil membutuhkan alur pemesanan mandiri yang ringan untuk melacak meja terpakai, pesanan masuk, dan ketersediaan menu tanpa mengelola server backend sendiri.',
      },
      architecture: {
        en: 'Built a Flutter client wired directly to Supabase PostgreSQL and Realtime channels: customers pick a table, compose a cart, and submit checkout which inserts orders and order_items with trigger-generated order codes, while the admin dashboard streams live updates and manages menus.',
        id: 'Membangun klien Flutter yang terhubung langsung ke Supabase PostgreSQL dan channel Realtime: pelanggan memilih meja, menyusun keranjang, dan checkout yang menyisipkan orders serta order_items dengan kode pesanan dari trigger, sementara dasbor admin menerima pembaruan realtime dan mengelola menu.',
      },
      highlights: {
        en: [
          'Dine-in table selection updates table occupancy state to prevent double-booking',
          'Category-filtered menu browsing, popular-by-rating section, cart, checkout with payment method selection, and order status tracking',
          'Admin panel with menu CRUD, order management, and live metrics for revenue and active orders via Supabase Realtime',
          'SharedPreferences session state preserving order type and selected table number',
        ],
        id: [
          'Pemilihan meja dine-in memperbarui status keterisian meja untuk mencegah pemesanan ganda',
          'Katalog menu per kategori, bagian populer berdasarkan rating, keranjang, checkout dengan metode pembayaran, dan lacak status pesanan',
          'Panel admin dengan CRUD menu, kelola pesanan, dan metrik realtime pendapatan serta pesanan aktif via Supabase Realtime',
          'State sesi SharedPreferences menyimpan tipe pesanan dan nomor meja yang dipilih',
        ],
      },
      tech: [
        'Flutter',
        'Dart',
        'Supabase',
        'PostgreSQL',
        'Realtime',
        'SharedPreferences',
      ],
      metrics: [
        {
          label: { en: 'Roles', id: 'Peran' },
          value: 'Customer + Admin',
        },
        {
          label: { en: 'Sync', id: 'Sinkronisasi' },
          value: 'Supabase Realtime',
        },
        {
          label: { en: 'Platform', id: 'Platform' },
          value: 'Flutter App',
        },
      ],
      links: {
        repo: 'https://github.com/HapieeOur/Gobite',
      },
    },
    {
      id: 'invenlab',
      visualKey: 'invenlab',
      title: 'InvenLab',
      year: '2026',
      statusCode: 'PROD',
      categories: ['backend'],
      role: {
        en: 'Backend API Developer',
        id: 'Developer Backend API',
      },
      status: {
        en: 'Laboratory Inventory REST API',
        id: 'REST API Inventaris Laboratorium',
      },
      summary: {
        en: 'Role-based REST API for laboratory equipment inventory and lending, built with Laravel Sanctum, role middleware, and stock-aware borrow and return services.',
        id: 'REST API berbasis peran untuk inventaris dan peminjaman alat laboratorium, dibangun dengan Laravel Sanctum, middleware peran, serta layanan pinjam-kembali yang menjaga stok.',
      },
      problem: {
        en: 'Lab staff needed a safe API to manage equipment catalogs and loans so students could view availability and their own loan history without exposing admin mutations.',
        id: 'Petugas lab membutuhkan API aman untuk mengelola katalog dan peminjaman agar siswa hanya melihat ketersediaan serta riwayat pinjamannya sendiri tanpa akses ke operasi admin.',
      },
      architecture: {
        en: 'Developed a Laravel 12 JSON API with Sanctum token authentication, custom CheckRole middleware (admin, petugas, siswa), FormRequest validation, API Resources, search/filter/sort/paginated equipment queries, and a PeminjamanService that validates stock and adjusts inventory on borrow and return.',
        id: 'Membangun API JSON Laravel 12 dengan autentikasi token Sanctum, middleware CheckRole kustom (admin, petugas, siswa), validasi FormRequest, API Resource, pencarian/filter/urut/paginasi alat, serta PeminjamanService yang memvalidasi stok dan menyesuaikan inventaris saat pinjam dan kembali.',
      },
      highlights: {
        en: [
          'Role-based access control separating admin, staff (petugas), and student capabilities with custom middleware',
          'Equipment search, condition filtering, allow-listed sorting, and pagination over related categories',
          'Stock validation that decrements inventory on borrow and increments it on return through a dedicated service',
          'Student-scoped loan listings with ownership checks returning 403 on cross-user access',
        ],
        id: [
          'Kontrol akses berbasis peran yang memisahkan hak admin, petugas, dan siswa lewat middleware kustom',
          'Pencarian alat, filter kondisi, pengurutan berbasis allow-list, dan paginasi beserta relasi kategori',
          'Validasi stok yang mengurangi inventaris saat dipinjam dan menambahkannya saat dikembalikan lewat service khusus',
          'Daftar peminjaman siswa yang dibatasi kepemilikan dengan respons 403 untuk akses data pengguna lain',
        ],
      },
      tech: [
        'Laravel 12',
        'PHP 8.2',
        'Sanctum',
        'MySQL',
        'REST API',
        'Eloquent',
      ],
      metrics: [
        {
          label: { en: 'Access', id: 'Akses' },
          value: '3 Roles',
        },
        {
          label: { en: 'Auth', id: 'Autentikasi' },
          value: 'Sanctum Tokens',
        },
        {
          label: { en: 'Stock', id: 'Stok' },
          value: 'Auto Adjust',
        },
      ],
      links: {
        repo: 'https://github.com/HapieeOur/InvenLab',
      },
    },
    {
      id: 'task-manager',
      visualKey: 'taskmanager',
      title: 'Jadwal Tugasku',
      year: '2026',
      statusCode: 'PROD',
      categories: ['backend', 'web'],
      role: {
        en: 'Full-Stack Web Developer',
        id: 'Developer Web Full-Stack',
      },
      status: {
        en: 'Task & Weekly Schedule Manager',
        id: 'Manajer Tugas & Jadwal Mingguan',
      },
      summary: {
        en: 'Laravel task manager with a weekly calendar view, priority ordering, drag-and-drop reordering, completion tracking, reminders, and both Blade web and Sanctum API interfaces.',
        id: 'Manajer tugas Laravel dengan tampilan kalender mingguan, prioritas, seret-lepas urutan, pelacakan selesai, pengingat, serta antarmuka web Blade dan API Sanctum.',
      },
      problem: {
        en: 'Students and workers juggling college, work, and personal tasks lacked a clear weekly schedule with priority handling and reminders across web and mobile clients.',
        id: 'Pelajar dan pekerja yang menangani kuliah, kerja, dan urusan pribadi kesulitan melihat jadwal mingguan dengan prioritas dan pengingat di klien web maupun mobile.',
      },
      architecture: {
        en: 'Built a Laravel 12 app around a user-scoped Task model with query scopes (today, thisWeek, pending, completed, ordered), policy-protected CRUD, a Blade + Tailwind weekly calendar enhanced with SortableJS, and a mirrored Sanctum JSON API sharing the same domain logic and scheduled reminder command.',
        id: 'Membangun aplikasi Laravel 12 dengan model Task milik pengguna dan query scope (today, thisWeek, pending, completed, ordered), CRUD terlindungi policy, kalender mingguan Blade + Tailwind dengan SortableJS, serta API JSON Sanctum yang berbagi logika domain dan perintah pengingat terjadwal.',
      },
      highlights: {
        en: [
          'Weekly calendar grouped by day with week navigation and today summary (total, done, pending)',
          'Priority pinning, completion timestamps, and drag-and-drop ordering per day via SortableJS',
          'Scheduled tasks:send-reminders command plus upcoming reminders endpoint with configurable minute offsets',
          'Throttled web authentication and a mirrored Sanctum API for mobile or SPA clients',
        ],
        id: [
          'Kalender mingguan terkelompok per hari dengan navigasi pekan dan ringkasan hari ini (total, selesai, belum)',
          'Pin prioritas, cap waktu selesai, dan pengurutan seret-lepas per hari via SortableJS',
          'Perintah terjadwal tasks:send-reminders serta endpoint pengingat mendatang dengan offset menit yang bisa diatur',
          'Autentikasi web dengan throttle dan API Sanctum paralel untuk klien mobile atau SPA',
        ],
      },
      tech: [
        'Laravel 12',
        'PHP 8.2',
        'Blade',
        'Tailwind CSS',
        'Sanctum',
        'SortableJS',
      ],
      metrics: [
        {
          label: { en: 'View', id: 'Tampilan' },
          value: 'Weekly Calendar',
        },
        {
          label: { en: 'Interface', id: 'Antarmuka' },
          value: 'Web + API',
        },
        {
          label: { en: 'Reminder', id: 'Pengingat' },
          value: 'Scheduled',
        },
      ],
      links: {
        repo: 'https://github.com/HapieeOur/Task-Manager',
      },
    },
    {
      id: 'peminjaman-lab',
      visualKey: 'peminjamanlab',
      title: 'LabSystem — Peminjaman Lab',
      year: '2026',
      statusCode: 'PROD',
      categories: ['backend', 'web'],
      role: {
        en: 'Full-Stack PHP Developer',
        id: 'Developer PHP Full-Stack',
      },
      status: {
        en: 'Lab Equipment Loan System',
        id: 'Sistem Peminjaman Alat Lab',
      },
      summary: {
        en: 'Native PHP & MySQL lab equipment lending system with student-card verification, multi-item loan requests, transactional approval workflow, and stock tracking.',
        id: 'Sistem peminjaman alat lab berbasis PHP native & MySQL dengan verifikasi kartu pelajar, pengajuan multi-alat, alur persetujuan transaksional, dan pelacakan stok.',
      },
      problem: {
        en: 'Lab officers tracked equipment loans on paper, making stock availability, student verification, and return confirmation unreliable.',
        id: 'Petugas lab mencatat peminjaman alat di kertas sehingga ketersediaan stok, verifikasi siswa, dan konfirmasi pengembalian tidak akurat.',
      },
      architecture: {
        en: 'Implemented a framework-free PHP application with session authentication, prepared MySQLi statements, role guards (admin and user), and transaction-wrapped approval and return flows that atomically adjust stock.',
        id: 'Membangun aplikasi PHP tanpa framework dengan autentikasi sesi, prepared statement MySQLi, penjaga peran (admin dan user), serta alur persetujuan dan pengembalian berbalut transaksi yang menyesuaikan stok secara atomik.',
      },
      highlights: {
        en: [
          'Student-card upload and admin verification gate before student accounts can borrow',
          'Multi-item loan request with date validation and live stock availability checks',
          'Five-state workflow: waiting, approved, borrowed, returned, and rejected with a reason',
          'Atomic stock decrement on approval and restoration on return using MySQL transactions',
        ],
        id: [
          'Unggah kartu pelajar dan verifikasi admin sebelum akun siswa dapat meminjam',
          'Pengajuan pinjam multi-alat dengan validasi tanggal dan pengecekan ketersediaan stok',
          'Alur lima status: menunggu, disetujui, dipinjam, dikembalikan, dan ditolak beserta alasan',
          'Pengurangan stok atomik saat disetujui dan pemulihan saat dikembalikan memakai transaksi MySQL',
        ],
      },
      tech: [
        'PHP',
        'MySQL',
        'MySQLi',
        'Sessions',
        'HTML/CSS',
        'JavaScript',
      ],
      metrics: [
        {
          label: { en: 'Roles', id: 'Peran' },
          value: 'Admin + Siswa',
        },
        {
          label: { en: 'Workflow', id: 'Alur' },
          value: '5 States',
        },
        {
          label: { en: 'Data', id: 'Data' },
          value: 'Prepared Statements',
        },
      ],
      links: {
        repo: 'https://github.com/HapieeOur/peminjaman-lab',
      },
    },
  ],
  experienceTimeline: [
    {
      id: 'hummatech',
      kindTag: {
        en: 'INTERNSHIP',
        id: 'MAGANG',
      },
      title: {
        en: 'Backend Developer Intern (PKL)',
        id: 'Backend Developer Intern (PKL)',
      },
      organization: 'PT. Humma Teknologi Indonesia (Hummatech)',
      location: 'Malang',
      period: 'Jul 2026 – Dec 2026',
      summary: {
        en: 'Cleared the live-coding backend roadmap and contributed directly to production Laravel systems and team architecture.',
        id: 'Lolos roadmap live-coding backend dan berkontribusi langsung pada sistem produksi Laravel serta arsitektur tim.',
      },
      highlights: {
        en: [
          'Passed the live-coding backend evaluation roadmap covering Laravel fundamentals, Eloquent, and API design',
          'Built statistics endpoints, OAuth validation, and Tripay payment callback integrations on WiraPOS',
          'Architected core SOLID backend modules for HuniYuk (HT-PROJ-001) with Sanctum, Spatie RBAC, and Midtrans',
        ],
        id: [
          'Lulus evaluasi live-coding backend mencakup fundamental Laravel, Eloquent, dan perancangan API',
          'Membangun endpoint statistik, validasi OAuth, dan integrasi callback pembayaran Tripay pada WiraPOS',
          'Merancang modul backend inti berarsitektur SOLID untuk HuniYuk (HT-PROJ-001) dengan Sanctum, Spatie RBAC, dan Midtrans',
        ],
      },
      tags: ['Laravel', 'PHP 8.3', 'MySQL', 'Tripay', 'Midtrans', 'SOLID'],
    },
    {
      id: 'ml-ai-labs',
      kindTag: {
        en: 'INDEPENDENT LABS',
        id: 'RISET MANDIRI',
      },
      title: {
        en: 'Applied Machine Learning & AI Exploration',
        id: 'Eksplorasi Machine Learning & AI Terapan',
      },
      organization: 'Independent & Academic Labs',
      location: 'East Java',
      period: '2025 – 2026',
      summary: {
        en: 'Hands-on model experimentation in Python & Jupyter Notebooks alongside structured AI developer tooling.',
        id: 'Eksperimen model secara langsung menggunakan Python & Jupyter Notebook serta pengembangan perangkat alur AI terstruktur.',
      },
      highlights: {
        en: [
          'Implemented and evaluated supervised & unsupervised models: Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, and K-Means',
          'Designed PromptForge to standardize LLM engineering workflows with deterministic linting and version control',
        ],
        id: [
          'Mengimplementasikan dan mengevaluasi model supervised & unsupervised: Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, dan K-Means',
          'Merancang PromptForge untuk menstandarkan alur kerja rekayasa prompt LLM dengan linting deterministik dan kontrol versi',
        ],
      },
      tags: ['Python', 'Scikit-learn', 'Jupyter', 'SVM / RF / K-Means', 'PromptForge'],
    },
    {
      id: 'smkn1-sukorejo',
      kindTag: {
        en: 'EDUCATION',
        id: 'PENDIDIKAN',
      },
      title: {
        en: 'Rekayasa Perangkat Lunak (Software Engineering)',
        id: 'Rekayasa Perangkat Lunak (Software Engineering)',
      },
      organization: 'SMK Negeri 1 Sukorejo',
      location: 'Pasuruan, East Java',
      period: '2024 – 2027',
      summary: {
        en: 'Vocational Software Engineering track (Class XII) focused on backend web engineering, relational databases, cross-platform mobile development, and software architecture.',
        id: 'Program keahlian Rekayasa Perangkat Lunak (Kelas XII) yang berfokus pada rekayasa web backend, basis data relasional, pengembangan mobile lintas platform, dan arsitektur perangkat lunak.',
      },
      highlights: {
        en: [
          'Built structured web and mobile applications using Laravel, Flutter, MySQL, and PostgreSQL',
          'Applied SOLID design principles, REST API contracts, and Git-based team collaboration',
        ],
        id: [
          'Membangun aplikasi web dan mobile terstruktur menggunakan Laravel, Flutter, MySQL, dan PostgreSQL',
          'Menerapkan prinsip desain SOLID, kontrak REST API, dan kolaborasi tim berbasis Git',
        ],
      },
      tags: ['Software Engineering', 'Class XII', 'Laravel', 'Flutter', 'Databases'],
    },
  ],
  experiences: [
    {
      id: 'hummatech',
      title: {
        en: 'Backend Developer Intern (PKL)',
        id: 'Backend Developer Intern (PKL)',
      },
      organization: 'PT. Humma Teknologi Indonesia (Hummatech)',
      location: 'Malang',
      period: 'Jul 2026 – Dec 2026',
      badge: {
        en: 'Industry Internship',
        id: 'Magang Industri',
      },
      summary: {
        en: 'Cleared the live-coding backend roadmap and contributed directly to production Laravel systems and team architecture.',
        id: 'Lolos roadmap live-coding backend dan berkontribusi langsung pada sistem produksi Laravel serta arsitektur tim.',
      },
      highlights: {
        en: [
          'Passed the live-coding backend evaluation roadmap covering Laravel fundamentals, Eloquent, and API design',
          'Built statistics endpoints, OAuth validation, and Tripay payment callback integrations on WiraPOS',
          'Architected core SOLID backend modules for HuniYuk (HT-PROJ-001) with Sanctum, Spatie RBAC, and Midtrans',
        ],
        id: [
          'Lulus evaluasi live-coding backend mencakup fundamental Laravel, Eloquent, dan perancangan API',
          'Membangun endpoint statistik, validasi OAuth, dan integrasi callback pembayaran Tripay pada WiraPOS',
          'Merancang modul backend inti berarsitektur SOLID untuk HuniYuk (HT-PROJ-001) dengan Sanctum, Spatie RBAC, dan Midtrans',
        ],
      },
      tags: ['Laravel', 'PHP 8.3', 'MySQL', 'Tripay', 'Midtrans', 'SOLID'],
    },
    {
      id: 'ml-ai-labs',
      title: {
        en: 'Applied Machine Learning & AI Exploration',
        id: 'Eksplorasi Machine Learning & AI Terapan',
      },
      organization: 'Independent & Academic Labs',
      location: 'East Java',
      period: '2025 – 2026',
      badge: {
        en: 'Applied Research',
        id: 'Riset Terapan',
      },
      summary: {
        en: 'Hands-on model experimentation in Python & Jupyter Notebooks alongside structured AI developer tooling.',
        id: 'Eksperimen model secara langsung menggunakan Python & Jupyter Notebook serta pengembangan perangkat alur AI terstruktur.',
      },
      highlights: {
        en: [
          'Implemented and evaluated supervised & unsupervised models: Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, and K-Means',
          'Designed PromptForge to standardize LLM engineering workflows with deterministic linting and version control',
        ],
        id: [
          'Mengimplementasikan dan mengevaluasi model supervised & unsupervised: Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, dan K-Means',
          'Merancang PromptForge untuk menstandarkan alur kerja rekayasa prompt LLM dengan linting deterministik dan kontrol versi',
        ],
      },
      tags: ['Python', 'Scikit-learn', 'Jupyter', 'SVM / RF / K-Means', 'PromptForge'],
    },
  ],
  education: [
    {
      id: 'smkn1-sukorejo',
      institution: 'SMK Negeri 1 Sukorejo',
      program: {
        en: 'Rekayasa Perangkat Lunak (Software Engineering)',
        id: 'Rekayasa Perangkat Lunak (Software Engineering)',
      },
      locationAndPeriod: {
        en: 'Pasuruan, East Java · Class XII, 2024 – 2027',
        id: 'Pasuruan, Jawa Timur · Kelas XII, 2024 – 2027',
      },
      focus: {
        en: 'Focused on backend web engineering, relational databases, cross-platform mobile development, and software architecture.',
        id: 'Berfokus pada rekayasa web backend, basis data relasional, pengembangan mobile lintas platform, dan arsitektur perangkat lunak.',
      },
    },
  ],
  techCategories: [
    {
      id: 'backend-db',
      title: {
        en: 'Backend & Database',
        id: 'Backend & Basis Data',
      },
      description: {
        en: 'Server-side frameworks, relational engines, authorization, and systems languages.',
        id: 'Framework sisi server, mesin basis data relasional, otorisasi, dan bahasa sistem.',
      },
      items: [
        'Laravel',
        'PHP 8.3',
        'MySQL',
        'PostgreSQL',
        'Supabase',
        'SQLite',
        'REST API',
        'Sanctum & RBAC',
        'Python',
        'Rust (Exploring)',
      ],
    },
    {
      id: 'mobile-frontend',
      title: {
        en: 'Mobile & Frontend UI',
        id: 'Mobile & Antarmuka Frontend',
      },
      description: {
        en: 'Cross-platform mobile apps, typed web interfaces, and predictable state management.',
        id: 'Aplikasi mobile lintas platform, antarmuka web bertipe kuat, dan manajemen state yang terprediksi.',
      },
      items: [
        'Flutter',
        'Dart',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Vue 3',
        'Zustand',
        'TanStack Query',
      ],
    },
    {
      id: 'ml-tools',
      title: {
        en: 'ML, Tools & Integrations',
        id: 'ML, Perangkat & Integrasi',
      },
      description: {
        en: 'Machine learning toolkits, payment gateways, network automation, and delivery workflows.',
        id: 'Perangkat machine learning, payment gateway, otomasi jaringan, dan alur pengiriman.',
      },
      items: [
        'Scikit-learn & Jupyter',
        'Midtrans & Tripay',
        'Git / GitHub / GitLab',
        'Postman',
        'Ngrok',
        'Netmiko SSH',
        'Linux',
      ],
    },
  ],
  socials: [
    {
      id: 'email',
      label: 'Email',
      handle: 'miftakhulhafi1249@gmail.com',
      href: 'mailto:miftakhulhafi1249@gmail.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'HapieeOur',
      href: 'https://github.com/HapieeOur/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@haa.piie',
      href: 'https://instagram.com/haa.piie',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '+62 822-3258-3770',
      href: 'https://wa.me/6282232583770',
    },
  ],
  terminalLines: [
    '$ whoami -> achmad-miftakhul-hafi (vyee)',
    '$ role -> backend, mobile & applied ml developer',
    '$ stack -> laravel-13, flutter-dart, python-sklearn, postgresql',
    '$ location -> pasuruan, east java, indonesia (gmt+7)',
    '$ status -> open for freelance & backend engineering roles',
  ],
  uiCopy: {
    nav: {
      overview: { en: 'Overview', id: 'Ringkasan' },
      projects: { en: 'Projects', id: 'Proyek' },
      about: { en: 'About', id: 'Tentang' },
      experience: { en: 'Experience', id: 'Pengalaman' },
      stack: { en: 'Stack', id: 'Teknologi' },
      contact: { en: 'Contact', id: 'Kontak' },
      skillsButton: { en: 'Skills', id: 'Keahlian' },
      availableBadge: { en: 'Open for Freelance', id: 'Tersedia untuk Freelance' },
      toggleTheme: { en: 'Toggle theme', id: 'Ganti tema' },
      toggleLanguage: { en: 'Switch language', id: 'Ganti bahasa' },
    },
    hero: {
      eyebrow: { en: 'Developer Portfolio', id: 'Portofolio Developer' },
      ctaProjects: { en: 'Explore Projects', id: 'Lihat Proyek' },
      ctaContact: { en: 'Get in Touch', id: 'Hubungi Saya' },
      ctaSkills: { en: 'View Skills & Stack', id: 'Lihat Keahlian & Stack' },
      locationLabel: { en: 'Based in', id: 'Berbasis di' },
      focusHeading: { en: 'Core Engineering Focus', id: 'Fokus Rekayasa Utama' },
    },
    projects: {
      sectionIndex: '01',
      eyebrow: { en: 'Selected Work', id: 'Karya Pilihan' },
      heading: { en: 'Featured Systems & Applications', id: 'Sistem & Aplikasi Unggulan' },
      subheading: {
        en: 'Production backends, cross-platform mobile apps, network automation bots, and structured AI tooling built in 2026.',
        id: 'Backend produksi, aplikasi mobile lintas platform, bot otomasi jaringan, dan perangkat AI terstruktur yang dibangun pada 2026.',
      },
      featuredBadge: { en: 'Featured Case Study', id: 'Studi Kasus Utama' },
      inspectButton: { en: 'Inspect Architecture', id: 'Lihat Arsitektur' },
      filterLabels: {
        all: { en: 'All', id: 'Semua' },
        backend: { en: 'Backend', id: 'Backend' },
        mobile: { en: 'Mobile', id: 'Mobile' },
        web: { en: 'Web', id: 'Web' },
        'ai-tools': { en: 'AI & Tools', id: 'AI & Alat' },
      },
      modal: {
        roleLabel: { en: 'Role', id: 'Peran' },
        statusLabel: { en: 'Status', id: 'Status' },
        yearLabel: { en: 'Year', id: 'Tahun' },
        problemHeading: { en: 'Problem Context', id: 'Konteks Masalah' },
        architectureHeading: { en: 'System Architecture', id: 'Arsitektur Sistem' },
        highlightsHeading: { en: 'Key Engineering Highlights', id: 'Poin Rekayasa Utama' },
        stackHeading: { en: 'Technology Stack', id: 'Teknologi yang Digunakan' },
        metricsHeading: { en: 'System Snapshot', id: 'Ringkasan Sistem' },
        closeLabel: { en: 'Close modal', id: 'Tutup modal' },
      },
    },
    about: {
      sectionIndex: '02',
      eyebrow: { en: 'Profile', id: 'Profil' },
      heading: { en: 'About', id: 'Tentang' },
      portraitAlt: {
        en: 'Portrait of Achmad Miftakhul Hafi (Vyee)',
        id: 'Foto profil Achmad Miftakhul Hafi (Vyee)',
      },
      skillsButton: { en: 'Inspect Skills & Stack', id: 'Lihat Keahlian & Stack' },
    },
    skillsModal: {
      title: { en: 'Engineering Capabilities & Stack', id: 'Kapabilitas Rekayasa & Teknologi' },
      subtitle: {
        en: 'Core backend, mobile, database, and applied ML competencies.',
        id: 'Kompetensi inti backend, mobile, basis data, dan ML terapan.',
      },
      areasHeading: { en: 'Engineering Areas', id: 'Bidang Rekayasa' },
      stackHeading: { en: 'Primary Stack', id: 'Teknologi Utama' },
      closeLabel: { en: 'Close skills modal', id: 'Tutup modal keahlian' },
    },
    experience: {
      sectionIndex: '03',
      eyebrow: { en: 'Track Record', id: 'Rekam Jejak' },
      heading: { en: 'Experience & Academic Foundation', id: 'Pengalaman & Fondasi Akademik' },
      subheading: {
        en: 'Industry internship delivery paired with independent Machine Learning experimentation and Software Engineering study.',
        id: 'Pengalaman magang industri yang dipadukan dengan eksperimen Machine Learning mandiri dan studi Rekayasa Perangkat Lunak.',
      },
      educationHeading: { en: 'Education', id: 'Pendidikan' },
    },
    stack: {
      eyebrow: { en: 'Capabilities', id: 'Kapabilitas' },
      heading: { en: 'Technical Stack', id: 'Tumpukan Teknologi' },
      subheading: {
        en: 'Tools and languages used to ship maintainable APIs, mobile clients, and applied ML workflows.',
        id: 'Perangkat dan bahasa yang digunakan untuk merilis API yang terstruktur, klien mobile, dan alur ML terapan.',
      },
    },
    contact: {
      sectionIndex: '04',
      eyebrow: { en: 'Collaboration', id: 'Kolaborasi' },
      heading: { en: 'Let us Build Something Reliable', id: 'Mari Bangun Sistem yang Andal' },
      subheading: {
        en: 'Available for freelance backend, Flutter mobile, and automation projects. Reach out directly via email or WhatsApp.',
        id: 'Tersedia untuk proyek freelance backend, aplikasi mobile Flutter, dan otomasi. Hubungi langsung melalui email atau WhatsApp.',
      },
      directChannelsLabel: { en: 'Direct Channels', id: 'Kanal Langsung' },
      copyEmailLabel: { en: 'Copy email', id: 'Salin email' },
      copiedEmailLabel: { en: 'Copied', id: 'Tersalin' },
      form: {
        title: { en: 'Send a Quick Brief', id: 'Kirim Ringkasan Singkat' },
        nameLabel: { en: 'Your Name', id: 'Nama Anda' },
        namePlaceholder: { en: 'e.g. Budi Santoso', id: 'mis. Budi Santoso' },
        emailLabel: { en: 'Your Email', id: 'Email Anda' },
        emailPlaceholder: { en: 'you@company.com', id: 'anda@perusahaan.com' },
        subjectLabel: { en: 'Project Topic', id: 'Topik Proyek' },
        subjectPlaceholder: {
          en: 'Laravel API, Flutter App, or Automation',
          id: 'API Laravel, Aplikasi Flutter, atau Otomasi',
        },
        messageLabel: { en: 'Project Details', id: 'Detail Proyek' },
        messagePlaceholder: {
          en: 'Share your goals, timeline, and key requirements...',
          id: 'Ceritakan tujuan, linimasa, dan kebutuhan utama Anda...',
        },
        submitButton: { en: 'Open in Email Client', id: 'Buka di Aplikasi Email' },
        mailtoNotice: {
          en: 'Submits via your default email client to miftakhulhafi1249@gmail.com.',
          id: 'Dikirim melalui aplikasi email bawaan Anda ke miftakhulhafi1249@gmail.com.',
        },
        successMessage: {
          en: 'Email draft prepared. If your mail app did not open, copy the address on the left.',
          id: 'Draf email siap. Jika aplikasi email tidak terbuka, salin alamat di sebelah kiri.',
        },
      },
    },
    footer: {
      builtWith: {
        en: 'Crafted with React, TypeScript & Tailwind CSS.',
        id: 'Dibangun dengan React, TypeScript & Tailwind CSS.',
      },
      rights: {
        en: 'All rights reserved.',
        id: 'Seluruh hak cipta dilindungi.',
      },
      terminalTitle: {
        en: 'vyee@local:~',
        id: 'vyee@local:~',
      },
      wibLabel: {
        en: 'Local Time',
        id: 'Waktu Lokal',
      },
    },
  },
};
