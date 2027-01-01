/**
 * Semua teks yang bisa berubah ada di file ini.
 * Edit nilai di sini tanpa perlu menyentuh komponen di src/components.
 *
 * Penanda [ISI ...] = data asli yang masih harus dilengkapi sebelum tayang.
 */

export type IkonLayanan =
  | "website"
  | "mobile"
  | "software"
  | "sistem"
  | "booking"
  | "desain"
  | "maintenance";

export type Layanan = {
  ikon: IkonLayanan;
  judul: string;
  /** Satu kalimat pendek. */
  deskripsi: string;
};

/** Kartu di kelompok Enterprise & Business Systems. Ikonnya dipilih di Layanan.tsx. */
export type SistemBisnis = {
  singkatan: "ERP" | "CRM" | "HRM" | "SCM" | "POS" | "CMS";
  nama: string;
  /** Satu sampai dua kalimat. */
  deskripsi: string;
};

export type Paket = {
  /** Satu baris di bawah harga: untuk siapa paket ini. */
  cocokUntuk: string;
  nama: string;
  /** Tulis angka saja, contoh "Rp2.500.000". Kata "mulai dari" ditambahkan otomatis. */
  harga: string;
  fitur: string[];
  /** Paket yang ditonjolkan (latar navy). Cukup satu. */
  unggulan?: boolean;
};

export type Langkah = {
  judul: string;
  /** Satu kalimat. */
  deskripsi: string;
};

/** Kategori filter portofolio. Urutan di sini = urutan tombol filter. */
export const KATEGORI_PROYEK = ["Website", "Aplikasi Mobile", "Web App & ERP", "Kasir (POS)", "IoT"] as const;
export type KategoriProyek = (typeof KATEGORI_PROYEK)[number];

export type Proyek = {
  nama: string;
  /** Satu proyek boleh masuk beberapa kategori filter. */
  kategori: KategoriProyek[];
  /** Keterangan kecil di atas nama proyek. */
  label: string;
  deskripsi: string;
  /** Path gambar di /public/portfolio (rasio 16:10). */
  gambar: string;
  /**
   * Ukuran tampil: "unggulan" = blok penuh, "besar" = zig-zag gambar & teks,
   * kosong = kartu di grid 3 kolom.
   */
  tampilan?: "unggulan" | "besar";
  /** Poin "Solusi yang kami kembangkan" (proyek unggulan). */
  solusi?: string[];
  /** Chip teknologi. Isi hanya yang benar-benar dipakai di proyek itu. */
  teknologi?: string[];
  /** Jenis klien, tanpa nama (bila nama klien tidak boleh ditampilkan). */
  klien?: string;
  /** Hanya untuk situs klien yang live dan boleh dibuka publik. */
  situs?: string;
};

export type Faq = { tanya: string; jawab: string };

/** Dua fakta singkat di section Tentang Kami. Hanya isi yang bisa dibuktikan. */
export const STATS = [
  { angka: "PT Resmi", label: "Berbadan hukum, memiliki NIB & terdaftar PKP" },
  { angka: "Web · Mobile · ERP · IoT", label: "Cakupan solusi yang sudah kami kerjakan" },
];

export const site = {
  namaPerusahaan: "PT Inti Aryatama Mandiri",
  namaPendek: "Inti Aryatama",
  /** Akun media sosial: { label, href }. Kosong = tidak ada yang tampil di footer. */
  socials: [] as { label: string; href: string }[],
  /** Ditulis kecil di bawah namaPendek pada logo navbar. */
  namaLanjutan: "Mandiri",
  tagline: "Pengembangan Software & Solusi Digital Bisnis",
  url: "https://www.intiaryatama.co.id",

  seo: {
    // Judul ≤ 65 karakter & deskripsi ≤ 160 karakter agar tidak terpotong di hasil Google.
    title: "Software House Bekasi: Website, Aplikasi & ERP | Inti Aryatama",
    description:
      "PT Inti Aryatama Mandiri, software house Bekasi untuk website, aplikasi mobile, dan sistem bisnis: ERP, CRM, HRM, SCM, POS, CMS. Konsultasi gratis via WhatsApp.",
    keywords: [
      "software house Bekasi",
      "jasa pembuatan website",
      "jasa pembuatan aplikasi",
      "aplikasi mobile",
      "software custom",
      "ERP custom",
      "sistem ERP untuk UMKM",
      "sistem bisnis custom",
      "aplikasi CRM",
      "aplikasi HRM",
      "sistem SCM",
      "aplikasi POS",
      "CMS website",
      "sistem kasir",
      "sistem manajemen bisnis",
      "digitalisasi UMKM",
      "software house Indonesia",
    ],
  },

  kontak: {
    // Nomor WhatsApp untuk tautan wa.me: format internasional tanpa "+" atau spasi.
    whatsappNomor: "628131005647",
    // Nomor WhatsApp yang ditampilkan di halaman.
    whatsappTampil: "+62 813-1005-647",
    email: "halo@intiaryatama.co.id",
    // Alamat yang ditampilkan di halaman: cukup kota & provinsi, tanpa nama jalan.
    alamat: "Bekasi, Jawa Barat",
    // Dipakai di data terstruktur untuk Google (layout.tsx).
    kota: "Bekasi",
    provinsi: "Jawa Barat",
    nib: "1309240065393",
    opsiPertemuan:
      "Tersedia pertemuan tatap muka di kantor Anda (area Jabodetabek) atau konsultasi virtual via Google Meet / Zoom.",
  },

  /** Pesan awal yang terisi otomatis saat tombol WhatsApp diklik. */
  pesanWa: {
    umum: "Halo PT Inti Aryatama Mandiri, saya ingin konsultasi gratis tentang kebutuhan digital usaha saya.",
    /** {layanan} dan {paket} diganti otomatis dengan nama yang diklik. */
    layanan: "Halo PT Inti Aryatama Mandiri, saya ingin konsultasi tentang layanan {layanan}.",
    paket: "Halo PT Inti Aryatama Mandiri, saya tertarik dengan paket {paket}. Mohon info lebih lanjut.",
    penawaran: "Halo PT Inti Aryatama Mandiri, saya ingin meminta penawaran harga untuk kebutuhan usaha saya.",
  },

  navigasi: [
    { label: "Tentang", href: "#tentang" },
    { label: "Layanan", href: "#layanan" },
    { label: "Portofolio", href: "#portofolio" },
    { label: "Proses", href: "#proses" },
    { label: "Kontak", href: "#kontak" },
  ],
  tombolKonsultasi: "Konsultasi Gratis",
  /** Dibacakan pembaca layar pada tautan yang membuka tab baru. */
  labelTabBaru: "(buka di tab baru)",

  halaman404: {
    judul: "Halaman tidak ditemukan",
    deskripsi: "Alamat yang Anda buka tidak ada atau sudah dipindahkan.",
    tombol: "Kembali ke beranda",
  },

  hero: {
    /** Label kecil di atas judul. */
    label: "SOFTWARE HOUSE · BEKASI",
    judul: "Website, aplikasi, dan sistem bisnis yang dibangun",
    /** Lanjutan judul yang berwarna aksen. */
    judulAksen: "sesuai cara kerja perusahaan Anda.",
    deskripsi:
      "Dari UMKM hingga perusahaan, kami merancang website, aplikasi mobile, ERP, dan sistem kasir yang siap dipakai tim Anda sehari-hari.",
    tombolKedua: "Lihat Portofolio",
    /** Baris kecil di bawah tombol. */
    tepercaya: ["PT resmi", "NIB & PKP", "Konsultasi gratis"],
    /** Kartu kecil di sekitar mockup, diambil dari fitur proyek di portofolio. */
    kartuFitur: [
      { ikon: "stok", judul: "Stok menipis", teks: "6 barang" },
      { ikon: "sertifikat", judul: "Sertifikat terbit", teks: "#0124" },
    ] as { ikon: "stok" | "sertifikat"; judul: string; teks: string }[],
    /** Screenshot asli proyek klien di dalam frame laptop dan HP. */
    mockup: {
      /** Screenshot panjang (1440×1840): bergulir pelan di layar laptop. */
      laptop: { src: "/portfolio/smr-konsultan-panjang.jpg", alt: "Website SMR Konsultan, konsultan pajak di Bekasi" },
      hp: { src: "/portfolio/smu-app-hp.jpg", alt: "Dashboard admin SMU App, aplikasi manajemen armada" },
    },
  },

  tentang: {
    nomor: "01",
    badge: "Tentang Kami",
    judul: "Software house untuk UMKM dan perusahaan",
    paragraf:
      "PT Inti Aryatama Mandiri adalah software house di Bekasi yang mengembangkan website, aplikasi mobile, software custom, dan sistem manajemen bisnis. Setiap solusi kami rancang sesuai cara kerja tim Anda.",
    labelVisi: "Visi",
    visi: "Menjadi perusahaan teknologi informasi yang terkemuka dan terpercaya di Indonesia dalam menyediakan solusi digital untuk UMKM dan perusahaan.",
    labelMisi: "Misi",
    misi: [
      "Menyediakan jasa pembuatan website, aplikasi, dan software yang berkualitas tinggi dan sesuai kebutuhan pelanggan.",
      "Meningkatkan kepuasan pelanggan melalui pelayanan yang responsif dan profesional dalam setiap pengerjaan proyek.",
      "Mengembangkan kemampuan dan pengetahuan tim untuk terus meningkatkan kualitas layanan.",
      "Membantu UMKM Indonesia berkembang melalui teknologi yang tepat guna dan terjangkau.",
    ],
    /** Dilanjutkan otomatis dengan akronim dari `huruf` di bawah: "… INTI". */
    judulNilai: "Nilai kami adalah",
    nilai: [
      {
        huruf: "I",
        nama: "Integritas",
        deskripsi: "Jujur soal biaya, waktu, dan kemampuan, tanpa janji berlebihan.",
      },
      {
        huruf: "N",
        nama: "Nyata",
        deskripsi: "Solusi yang benar-benar dipakai dan terasa manfaatnya untuk bisnis Anda.",
      },
      {
        huruf: "T",
        nama: "Tuntas",
        deskripsi: "Mengerjakan sampai selesai, termasuk dukungan setelah peluncuran.",
      },
      {
        huruf: "I",
        nama: "Inovatif",
        deskripsi: "Terus belajar teknologi baru supaya solusi Anda tidak cepat usang.",
      },
    ],
  },

  layanan: {
    nomor: "02",
    badge: "Layanan",
    judul: "Layanan pengembangan yang menyesuaikan cara kerja bisnis Anda",
    deskripsi:
      "Dari kehadiran online pertama hingga sistem operasional internal, setiap solusi dirancang agar mudah dipakai tim Anda sehari-hari.",
    daftar: [
      {
        ikon: "website",
        judul: "Pembuatan Website",
        deskripsi: "Company profile, toko online, katalog, dan landing page.",
      },
      {
        ikon: "mobile",
        judul: "Aplikasi Mobile",
        deskripsi: "Aplikasi untuk Android dan iOS.",
      },
      {
        ikon: "software",
        judul: "Software Custom",
        deskripsi: "Sistem yang dibuat khusus sesuai alur kerja bisnis.",
      },
      {
        ikon: "sistem",
        judul: "Sistem Kasir (POS) & Manajemen Bisnis",
        deskripsi: "Penjualan, stok, dan laporan.",
      },
      {
        ikon: "booking",
        judul: "Sistem Booking & Reservasi",
        deskripsi: "Lapangan, klinik, salon, dan jasa lainnya.",
      },
      {
        ikon: "desain",
        judul: "Desain UI/UX",
        deskripsi: "Tampilan aplikasi dan website yang mudah dipakai.",
      },
      {
        ikon: "maintenance",
        judul: "Maintenance & Dukungan Teknis",
        deskripsi: "Perawatan, perbaikan, dan pengembangan lanjutan.",
      },
    ] satisfies Layanan[],
    /**
     * Enam layanan setara, tampil sebagai kartu di atas bento. Judul kelompok dan isinya
     * juga dipakai di formulir, pesan WhatsApp, dan data terstruktur untuk Google.
     */
    enterprise: {
      judul: "Enterprise & Business Systems",
      deskripsi:
        "Sistem bisnis yang dibuat sesuai alur kerja perusahaan Anda. Bisa dimulai dari satu sistem, lalu dikembangkan dan diintegrasikan bertahap.",
      tombol: "Konsultasikan kebutuhan sistem Anda",
      daftar: [
        {
          singkatan: "ERP",
          nama: "Enterprise Resource Planning",
          deskripsi: "Mengelola stok, penjualan, pembelian, dan keuangan dalam satu sistem, lengkap dengan dashboard pemilik.",
        },
        {
          singkatan: "CRM",
          nama: "Customer Relationship Management",
          deskripsi: "Menyimpan data pelanggan, riwayat transaksi, follow-up penjualan, dan kampanye promo.",
        },
        {
          singkatan: "HRM",
          nama: "Human Resource Management",
          deskripsi: "Mengelola data karyawan, absensi, cuti, dan penggajian secara rapi.",
        },
        {
          singkatan: "SCM",
          nama: "Supply Chain Management",
          deskripsi: "Memantau pemasok, pembelian, gudang, dan pengiriman barang dari hulu ke hilir.",
        },
        {
          singkatan: "POS",
          nama: "Point of Sale",
          deskripsi: "Aplikasi kasir untuk toko dan outlet, dengan struk dan laporan penjualan harian.",
        },
        {
          singkatan: "CMS",
          nama: "Content Management System",
          deskripsi: "Kelola isi website, artikel, dan katalog produk sendiri tanpa coding.",
        },
      ] satisfies SistemBisnis[],
    },
  },

  /**
   * Bento layanan: satu tile besar. Layanan lain di `layanan.daftar` yang tidak
   * disebut di `ikon`-nya tampil sebagai tile kecil.
   */
  layananUtama: {
    tombol: "Konsultasikan",
    digital: {
      ikon: ["website", "mobile"] as IkonLayanan[],
      judul: "Website & Aplikasi Mobile",
      deskripsi: "Company profile, toko online, katalog, dan landing page, serta aplikasi untuk Android dan iOS.",
      gambarWeb: { src: "/portfolio/fixinguru.jpg", alt: "Website FixinGuru" },
      gambarHp: { src: "/portfolio/smu-app-hp.jpg", alt: "Aplikasi SMU App" },
    },
  },

  portofolio: {
    nomor: "03",
    badge: "Portofolio",
    judul: "Hasil kerja kami",
    deskripsi: "Proyek website, aplikasi, sistem bisnis, dan perangkat IoT yang kami kerjakan.",
    labelSemua: "Semua",
    labelFilter: "Filter kategori proyek",
    labelSitus: "Kunjungi situs",
    labelKlien: "Klien:",
    labelSolusi: "Solusi yang kami kembangkan",
    proyek: [
      {
        nama: "SMR Konsultan",
        kategori: ["Website", "Web App & ERP"],
        label: "Website, Web App & ERP",
        deskripsi:
          "Website perusahaan plus sistem ERP dengan banyak modul dan hak akses berbeda untuk PIC, klien, finance, support, dan administrator.",
        gambar: "/portfolio/smr-konsultan.jpg",
        tampilan: "unggulan",
        solusi: [
          "Website perusahaan",
          "Sistem ERP dengan banyak modul",
          "Hak akses berbeda untuk PIC, klien, finance, support, dan administrator",
        ],
        situs: "https://www.smrkonsultan.com/",
      },
      {
        nama: "Daares Course",
        kategori: ["Web App & ERP"],
        label: "Web App · Platform E-Learning",
        deskripsi:
          "Platform belajar agama Islam online dengan materi bertahap, kuis berbatas waktu, ujian akhir, dan sertifikat PDF bernomor. Dilengkapi pembayaran QRIS serta dashboard terpisah untuk siswa, pengajar, dan admin.",
        gambar: "/portfolio/daares-course.png",
        tampilan: "besar",
        teknologi: ["Next.js", "Go", "PostgreSQL"],
      },
      {
        nama: "SMU App",
        kategori: ["Aplikasi Mobile"],
        label: "Aplikasi Mobile iOS & Android",
        deskripsi:
          "Aplikasi manajemen armada dan perjalanan untuk admin dan pengemudi SMUtrans. Dilengkapi pelacakan kendaraan langsung di peta, foto bukti muat dan antar, serta surat jalan PDF bertanda tangan digital.",
        gambar: "/portfolio/smu-app.jpg",
        tampilan: "besar",
        teknologi: ["Flutter", "Supabase", "PostgreSQL"],
      },
      {
        nama: "UMKMify",
        kategori: ["Web App & ERP"],
        label: "Web App · Website Builder",
        deskripsi:
          "Pembuat website untuk UMKM: pemilik usaha cukup memilih template, mengisi formulir, dan langsung punya website mobile-friendly dengan pemesanan WhatsApp, Google Maps, dan jam buka. Tersedia 24 template, editor dengan pratinjau langsung, pembayaran QRIS, dan panel admin.",
        gambar: "/portfolio/umkmify.png",
        teknologi: ["Next.js", "TypeScript", "Supabase"],
      },
      {
        nama: "Learning Management System Kampus",
        kategori: ["Web App & ERP"],
        label: "Web App · LMS Perguruan Tinggi",
        klien: "Perguruan tinggi swasta",
        deskripsi:
          "Sistem pembelajaran daring untuk perguruan tinggi: mahasiswa mengakses materi, tugas, kuis, nilai, dan jadwal kuliah di satu portal, sementara dosen mengelola kelas dan memantau progres mahasiswa.",
        gambar: "/portfolio/lms-kampus.png",
      },
      {
        nama: "FixinGuru",
        kategori: ["Website"],
        label: "Website · Klien Singapura",
        deskripsi:
          "Website penyedia jasa tukang dan kebersihan di Singapura, dari perbaikan pintu, pipa, dan listrik hingga pengecatan. Pengunjung bisa melihat daftar harga dan meminta penawaran.",
        gambar: "/portfolio/fixinguru.jpg",
        situs: "https://fixinguru.sg/",
      },
      {
        nama: "Heart Auscultation Simulator",
        kategori: ["IoT"],
        label: "IoT",
        deskripsi:
          "Simulator latihan mendengarkan bunyi jantung untuk pendidikan medis. Manekin dengan empat titik auskultasi, masing-masing dengan speaker dan lampu LED, dikendalikan lewat aplikasi desktop.",
        gambar: "/portfolio/heart-simulator.jpg",
      },
      {
        nama: "SMU Trans",
        kategori: ["Website"],
        label: "Website",
        deskripsi:
          "Website penyewaan Hiace Commuter dan Elf Long dengan driver di Bekasi. Menampilkan informasi armada, daftar harga per rute, cek ketersediaan, dan pemesanan lewat WhatsApp.",
        gambar: "/portfolio/smu-trans.jpg",
        situs: "https://smutrans.co.id/",
      },
      {
        nama: "BatasKotaNews",
        kategori: ["Website"],
        label: "Website · Portal Berita",
        deskripsi:
          "Portal berita lokal berbasis headless CMS (Sanity): redaksi menulis dan mengelola artikel dari dashboard, lalu tampil otomatis di kanal per kategori, lengkap dengan pencarian, daftar artikel terbaru, dan mode gelap.",
        gambar: "/portfolio/bataskota-news.png",
        teknologi: ["Next.js", "Sanity CMS"],
      },
      {
        nama: "Toko Arya",
        kategori: ["Kasir (POS)"],
        label: "Sistem Kasir (POS)",
        deskripsi:
          "Aplikasi kasir untuk toko ritel: transaksi cepat dengan pencarian dan scan barcode, stok berkurang otomatis dengan peringatan stok menipis, serta pembayaran tunai, QRIS, atau transfer.",
        gambar: "/portfolio/toko-arya.png",
      },
    ] as Proyek[],
  },

  teknologi: {
    nomor: "04",
    badge: "Teknologi kami",
    judul: "Ketahui apa yang kami gunakan",
    deskripsi:
      "Bahasa pemrograman, framework, pustaka, metode, alat, serta agen dan model AI yang kami pakai.",
    /** Logo dipetakan dari nama di components/ikonTeknologi.ts; tanpa logo = kotak inisial. */
    ai: {
      judul: "Agen & model AI",
      daftar: [
        { nama: "Claude", model: ["Fable 5.2", "Opus 5.5"] },
        { nama: "Gemini", model: ["4 Carbon", "4 Neon"] },
        { nama: "ChatGPT", model: ["6.2 Astra", "6.2 Sol"] },
        { nama: "GLM", model: ["5.2", "5.1"] },
        { nama: "Qwen", model: ["4-Max", "3.8-Max"] },
        { nama: "Ollama", model: ["LLM lokal"] },
      ],
    },
    /** Urutan baris pertama; baris kedua otomatis kebalikannya. */
    alat: {
      judul: "Bahasa, framework & alat",
      daftar: [
        "Flutter",
        "Android",
        "Kotlin",
        "Figma",
        "React",
        "Go",
        "Firebase",
        "Node.js",
        "Laravel",
        "Vue",
        "Next.js",
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "SQL Server",
      ],
    },
  },

  keunggulan: {
    nomor: "05",
    badge: "Keunggulan",
    judul: "Kenapa perusahaan memilih kami",
    deskripsi:
      "Kami membantu pemilik usaha beralih ke sistem digital tanpa istilah teknis yang membingungkan, dengan proses yang jelas dari awal hingga siap pakai.",
    /** `tonjolkan` = tampil di blok navy. */
    poin: [
      { teks: "Tim profesional dan berpengalaman" },
      { teks: "Perusahaan resmi berbadan hukum PT, memiliki NIB, dan terdaftar sebagai PKP (bisa menerbitkan faktur pajak)", tonjolkan: true },
      { teks: "Dibuat sesuai kebutuhan, bukan sekadar template" },
      { teks: "Harga transparan dan bisa disesuaikan dengan budget" },
      { teks: "Konsultasi gratis lewat chat atau WhatsApp" },
      { teks: "Progres proyek bisa dipantau selama pengerjaan" },
      { teks: "Dukungan setelah proyek selesai" },
    ] as { teks: string; tonjolkan?: boolean }[],
  },

  harga: {
    nomor: "07",
    badge: "Harga",
    judul: "Paket harga jelas, tanpa biaya tersembunyi",
    deskripsi:
      "Harga awal untuk paket website dan sistem. Harga akhir menyesuaikan fitur yang Anda pilih.",
    tombol: "Pilih paket ini",
    labelUnggulan: "Direkomendasikan",
    labelCocokUntuk: "Cocok untuk",
    labelMulai: "Mulai dari",
    paket: [
      {
        cocokUntuk: "Pemula / Usaha Baru",
        nama: "Mulai Usaha",
        harga: "Rp1.500.000",
        fitur: [
          "1 Halaman Landing Page Cepat",
          "Desain Responsif Mobile Penuh",
          "Tombol Chat WhatsApp Otomatis",
          "Termasuk Domain & Hosting 1 Tahun",
          "Garansi Perbaikan Teknis 30 Hari",
        ],
      },
      {
        cocokUntuk: "Perusahaan & Manufaktur",
        nama: "Profil Usaha",
        unggulan: true,
        harga: "Rp3.500.000",
        fitur: [
          "Hingga 5 Halaman Konten Lengkap",
          "Termasuk Domain & Hosting 1 Tahun",
          "Email Resmi (@namausaha.co.id)",
          "SEO Dasar & Integrasi Google Bisnis",
          "Formulir Penawaran Harga Online",
          "Garansi Pendampingan 60 Hari",
        ],
      },
      {
        cocokUntuk: "Retail, F&B, dan Grosir",
        nama: "Toko Online",
        harga: "Rp7.500.000",
        fitur: [
          "Katalog Produk Tanpa Batas",
          "Termasuk Domain & Hosting 1 Tahun",
          "Hitung Ongkir Otomatis (JNE, J&T, SiCepat)",
          "Pembayaran QRIS & Transfer Bank Otomatis",
          "Notifikasi Pesanan via WhatsApp Admin",
          "Panduan Video & Training Khusus Tim",
          "Garansi Maintenance Penuh 3 Bulan",
        ],
      },
      {
        cocokUntuk: "Berkembang & Multi-Cabang",
        nama: "Sistem Usaha (Custom)",
        harga: "Rp12.000.000",
        fitur: [
          "Sistem Kasir & Inventori Gudang Terpadu",
          "Laporan Neraca Laba Rugi Otomatis",
          "Manajemen Hak Akses Bertingkat",
          "Database Khusus & Backup Otomatis Harian",
          "Prioritas Dukungan & Garansi 6 Bulan",
        ],
      },
    ] satisfies Paket[],
    /** Baris lebar penuh di bawah kartu paket. */
    khusus: {
      judul: "Aplikasi Mobile, ERP & Software Custom — harga sesuai kebutuhan",
      teks: "Harganya menyesuaikan fitur yang dibutuhkan, jadi kami hitung setelah mendengar kebutuhan Anda. Konsultasinya gratis.",
      tombol: "Minta penawaran",
    },
    catatanPpn: "Harga belum termasuk PPN.",
    catatan:
      "Harga yang tercantum adalah harga awal. Fitur di luar paket dihitung terpisah dan dicantumkan dalam penawaran tertulis sebelum pengerjaan dimulai.",
  },

  proses: {
    nomor: "06",
    badge: "Proses Kerja",
    judul: "Dari obrolan pertama sampai sistem berjalan",
    /** Ditulis di atas tiap judul: "Tahap 1", "Tahap 2", … */
    labelTahap: "Tahap",
    langkah: [
      {
        judul: "Konsultasi",
        deskripsi: "Kami pelajari alur kerja dan kendala bisnis Anda, cukup lewat chat.",
      },
      {
        judul: "Rancangan & penawaran",
        deskripsi: "Ruang lingkup, desain tampilan, dan penawaran tertulis resmi.",
      },
      {
        judul: "Pengembangan & uji",
        deskripsi: "Progres bisa Anda pantau, lalu diuji bersama tim Anda.",
      },
      {
        judul: "Peluncuran & dukungan",
        deskripsi: "Sistem siap dipakai, tim dilatih, dan kami tetap mendampingi.",
      },
    ] satisfies Langkah[],
  },

  faq: {
    badge: "FAQ",
    judul: "Pertanyaan yang sering diajukan",
    deskripsi: "Belum menemukan jawaban yang Anda cari? Tanyakan langsung melalui WhatsApp.",
    tombol: "Tanya via WhatsApp",
    daftar: [
      {
        tanya: "Berapa lama proses pembuatan website?",
        jawab:
          "Website biasanya selesai 1–2 minggu. Aplikasi dan sistem bisnis 1–3 bulan, tergantung jumlah fitur. Jadwal pasti kami sampaikan di penawaran.",
      },
      {
        tanya: "Apakah bisa request desain khusus?",
        jawab:
          "Bisa. Setiap proyek melewati tahap Desain UI/UX, di mana rancangan tampilan dan alur disusun sesuai identitas usaha Anda dan disetujui bersama sebelum pengembangan dimulai.",
      },
      {
        tanya: "Apakah tersedia maintenance?",
        jawab:
          "Ada garansi perbaikan bug gratis selama 30 hari setelah peluncuran; beberapa paket memberi masa lebih panjang sesuai rincian paket. Setelah itu tersedia layanan maintenance bulanan yang bisa dipilih.",
      },
      {
        tanya: "Apakah harga sudah termasuk domain dan hosting?",
        jawab:
          "Paket website sudah termasuk domain dan hosting untuk 1 tahun pertama. Perpanjangan tahun berikutnya ditanggung klien.",
      },
      {
        tanya: "Bagaimana proses pembayaran?",
        jawab:
          "DP 50% sebelum pengerjaan dimulai dan pelunasan 50% setelah proyek selesai, sebelum serah terima. Pembayaran ke rekening perusahaan, faktur pajak tersedia.",
      },
    ] satisfies Faq[],
  },

  kontakSection: {
    nomor: "08",
    badge: "Kontak",
    judul: "Ceritakan kebutuhan bisnis Anda",
    poin: [
      "Konsultasi gratis, tanpa kewajiban",
      "Balasan maksimal 1x24 jam kerja",
      "Penawaran tertulis resmi sebelum pengerjaan dimulai",
    ],
    tombolWhatsapp: "Chat via WhatsApp",
    tombolEmail: "Kirim email",
    labelWhatsapp: "WhatsApp",
    labelEmail: "Email",
    labelKantor: "Kantor",
    labelPertemuan: "Opsi Pertemuan",
    formulir: {
      judul: "Kirim pesan lewat WhatsApp",
      deskripsi:
        "Isi data usaha Anda di bawah ini. Formulir akan membuka WhatsApp dengan pesan yang sudah terisi, tinggal tekan kirim.",
      labelNama: "Nama lengkap",
      labelEmail: "Email",
      labelWhatsapp: "Nomor WhatsApp",
      labelPerusahaan: "Nama perusahaan",
      opsional: "(opsional)",
      labelLayanan: "Jenis layanan",
      placeholderLayanan: "Pilih layanan",
      labelPesan: "Pesan",
      placeholderPesan:
        "Contoh: Kami butuh sistem kasir dan inventori yang bisa memantau 3 cabang toko kami secara bersamaan dari HP...",
      /** Kalimat pembuka pesan WhatsApp yang dibentuk dari isian formulir. */
      pembuka: "saya ingin berkonsultasi.",
      tombol: "Kirim Permintaan Konsultasi",
      catatanPrivasi: "Data Anda hanya dipakai untuk menghubungi Anda kembali.",
    },
  },

  footer: {
    deskripsi:
      "Software house di Bekasi yang membangun website, aplikasi, dan sistem bisnis sesuai kebutuhan operasional perusahaan Anda.",
    judulLayanan: "Layanan",
    /** Ringkasan layanan; semuanya menuju #layanan. Daftar lengkap ada di `layanan.daftar`. */
    layanan: ["Pembuatan Website", "Aplikasi Mobile", "Software Custom", "ERP & Sistem Bisnis"],
    judulNavigasi: "Perusahaan",
    navigasi: [
      { label: "Tentang Kami", href: "#tentang" },
      { label: "Portofolio", href: "#portofolio" },
      { label: "Proses Kerja", href: "#proses" },
      { label: "Kontak", href: "#kontak" },
    ],
    keAtas: "Kembali ke atas",
    judulKontak: "Kontak",
    /** Nomor sama dengan `kontak.whatsappNomor`, ditulis dalam format lokal. */
    whatsappTampil: "0813-1005-647",
    /** Baris legalitas: nama PT · NIB · status pajak. Jangan cantumkan nomor NPWP. */
    labelNib: "NIB",
    statusPajak: "Terdaftar sebagai PKP",
  },
};

/** Membuat tautan https://wa.me/<nomor>, opsional dengan pesan yang sudah terisi. */
export function waLink(pesan?: string) {
  const nomor = site.kontak.whatsappNomor.replace(/\D/g, "");
  const url = `https://wa.me/${nomor}`;
  return pesan ? `${url}?text=${encodeURIComponent(pesan)}` : url;
}
