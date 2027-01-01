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
  | "erp"
  | "booking"
  | "desain"
  | "maintenance";

export type Layanan = {
  ikon: IkonLayanan;
  judul: string;
  /** Satu kalimat pendek. */
  deskripsi: string;
};

export type Paket = {
  /** Jenis layanan, contoh "Website". */
  jenis: string;
  /** Ditampilkan sebagai "Cocok untuk: ..." di bawah nama paket. */
  cocokUntuk: string;
  nama: string;
  /** Tulis angka saja, contoh "Rp2.500.000". Kata "mulai dari" ditambahkan otomatis. */
  harga: string;
  keterangan: string;
  fitur: string[];
};

export type Langkah = {
  ikon: "konsultasi" | "analisis" | "desain" | "development" | "testing" | "deployment";
  judul: string;
  deskripsi: string;
};

export type ModulErp = { judul: string; deskripsi: string };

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
  /** Hanya untuk situs klien yang live dan boleh dibuka publik. */
  situs?: string;
};

export type Faq = { tanya: string; jawab: string };

/** Strip bukti di bawah hero. Hanya isi dengan fakta yang bisa dibuktikan. */
export const STATS = [
  { angka: "2 Negara", label: "Klien di Indonesia dan Singapura" },
  { angka: "Web · Mobile · ERP · IoT", label: "Cakupan solusi yang sudah kami kerjakan" },
  { angka: "PT Resmi", label: "Berbadan hukum, memiliki NIB & terdaftar PKP" },
];

export const site = {
  namaPerusahaan: "PT Inti Aryatama Mandiri",
  namaPendek: "Inti Aryatama",
  /** Ditulis kecil di bawah namaPendek pada logo navbar. */
  namaLanjutan: "Mandiri",
  tagline: "Pengembangan Software & Solusi Digital Bisnis",
  url: "https://intiaryatama.vercel.app",

  seo: {
    // Judul ≤ 65 karakter & deskripsi ≤ 160 karakter agar tidak terpotong di hasil Google.
    title: "Software House Bekasi: Website, Aplikasi & ERP | Inti Aryatama",
    description:
      "PT Inti Aryatama Mandiri, software house Bekasi untuk website, aplikasi mobile, ERP, dan sistem kasir bagi perusahaan dan UMKM. Konsultasi gratis via WhatsApp.",
    keywords: [
      "software house Bekasi",
      "jasa pembuatan website",
      "jasa pembuatan aplikasi",
      "aplikasi mobile",
      "software custom",
      "ERP custom",
      "sistem ERP untuk UMKM",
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
    email: "intiaryatama.mandiri@gmail.com",
    // Alamat yang ditampilkan di halaman: cukup kota & provinsi, tanpa nama jalan.
    alamat: "Bekasi, Jawa Barat",
    // Dipakai di data terstruktur untuk Google (layout.tsx).
    kota: "Bekasi",
    provinsi: "Jawa Barat",
    nib: "1309240065393",
    janjiBalas: "Kami balas maksimal 1x24 jam kerja",
    opsiPertemuan:
      "Tersedia pertemuan tatap muka di kantor Anda (area Jabodetabek) atau konsultasi virtual via Google Meet / Zoom.",
  },

  /** Pesan awal yang terisi otomatis saat tombol WhatsApp diklik. */
  pesanWa: {
    umum: "Halo PT Inti Aryatama Mandiri, saya ingin konsultasi gratis tentang kebutuhan digital usaha saya.",
    erp: "Halo PT Inti Aryatama Mandiri, saya ingin konsultasi tentang ERP Custom untuk usaha saya.",
    penawaran: "Halo PT Inti Aryatama Mandiri, saya ingin meminta penawaran harga untuk kebutuhan usaha saya.",
  },

  navigasi: [
    { label: "Tentang", href: "#tentang" },
    { label: "Layanan", href: "#layanan" },
    { label: "Portofolio", href: "#portofolio" },
    { label: "Proses", href: "#proses" },
    { label: "Kontak", href: "#kontak" },
  ],
  /** Tautan tambahan yang hanya muncul di footer. */
  navigasiFooterTambahan: [
    { label: "Keunggulan", href: "#keunggulan" },
    { label: "Harga", href: "#harga" },
    { label: "FAQ", href: "#faq" },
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
    judul: "Website, aplikasi, dan sistem bisnis yang dibangun sesuai cara kerja perusahaan Anda.",
    deskripsi:
      "Dari UMKM hingga perusahaan, kami merancang website, aplikasi mobile, ERP, dan sistem kasir yang siap dipakai tim Anda sehari-hari.",
    tombolKedua: "Lihat Portofolio",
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
    judul: "Visi & Misi",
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
        ikon: "erp",
        judul: "ERP Custom",
        deskripsi: "Stok, penjualan, pembelian, keuangan, SDM, dan dashboard pemilik.",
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
  },

  /** Blok ringkas ERP Custom di bawah kartu layanan. */
  erp: {
    judul: "ERP Custom sesuai alur bisnis Anda",
    deskripsi:
      "Tidak perlu menyesuaikan bisnis dengan software. Kami membangun sistem yang mengikuti cara kerja tim Anda.",
    biaya: "Biaya menyesuaikan jumlah modul dan kebutuhan. Bisa dimulai dari modul yang paling penting dulu.",
    tombol: "Konsultasi ERP",
    judulModul: "Modul yang tersedia",
    modul: [
      { judul: "Stok & Gudang", deskripsi: "Stok real-time, mutasi barang, stok minimum" },
      { judul: "Penjualan & Kasir", deskripsi: "Order, invoice, POS, retur" },
      { judul: "Pembelian", deskripsi: "PO ke supplier, penerimaan barang, hutang" },
      { judul: "Keuangan", deskripsi: "Kas & bank, piutang, laporan laba rugi sederhana" },
      { judul: "SDM", deskripsi: "Data karyawan, absensi, penggajian" },
      { judul: "Dashboard Pemilik", deskripsi: "Omzet, stok, dan performa dalam satu layar" },
    ] satisfies ModulErp[],
  },

  portofolio: {
    nomor: "03",
    badge: "Portofolio",
    judul: "Hasil kerja kami",
    deskripsi: "Proyek website, aplikasi, sistem bisnis, dan perangkat IoT yang kami kerjakan.",
    labelSemua: "Semua",
    labelFilter: "Filter kategori proyek",
    labelSitus: "Kunjungi situs",
    proyek: [
      {
        nama: "SMR Konsultan",
        kategori: ["Website", "Web App & ERP"],
        label: "Website, Web App & ERP",
        deskripsi:
          "Website perusahaan plus sistem ERP dengan banyak modul dan hak akses berbeda untuk PIC, klien, finance, support, dan administrator.",
        gambar: "/portfolio/smr-konsultan.jpg",
        situs: "https://www.smrkonsultan.com/",
      },
      {
        nama: "SMU App",
        kategori: ["Aplikasi Mobile"],
        label: "Aplikasi Mobile iOS & Android",
        deskripsi:
          "Aplikasi manajemen armada dan perjalanan untuk admin dan pengemudi SMUtrans. Dilengkapi pelacakan kendaraan langsung di peta, foto bukti muat dan antar, serta surat jalan PDF bertanda tangan digital.",
        gambar: "/portfolio/smu-app.jpg",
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
          "Website pemesanan perjalanan untuk penyewaan Hiace dan Elf di Bekasi. Menampilkan peta rute Jawa, paket destinasi, daftar armada, dan pemesanan lewat WhatsApp.",
        gambar: "/portfolio/smu-trans.jpg",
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
    badge: "Teknologi Kami",
    judul: "Ketahui apa yang kami gunakan",
    deskripsi:
      "Bahasa pemrograman, framework, pustaka, metode, alat, serta agen dan model AI yang kami pakai.",
    labelTab: "Pilih kelompok teknologi",
    /** Logo dipetakan dari `nama` di components/ikonTeknologi.ts; tanpa logo = inisial. */
    ai: {
      judul: "Agen & Model AI",
      daftar: [
        { nama: "Claude", model: ["Fable 5.2", "Opus 5.5"] },
        { nama: "Gemini", model: ["4 Carbon", "4 Neon"] },
        { nama: "ChatGPT", model: ["6.2 Astra", "6.2 Sol"] },
        { nama: "GLM", model: ["5.2", "5.1"] },
        { nama: "Qwen", model: ["4-Max", "3.8-Max"] },
        { nama: "Ollama", model: ["LLM lokal"] },
      ],
    },
    alat: {
      judul: "Bahasa, Framework & Alat",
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
    judul: "Mitra pengembangan yang memahami bisnis, bukan hanya teknologi",
    deskripsi:
      "Kami membantu pemilik usaha beralih ke sistem digital tanpa istilah teknis yang membingungkan, dengan proses yang jelas dari awal hingga siap pakai.",
    poin: [
      "Tim profesional dan berpengalaman, termasuk menangani klien dari Singapura",
      "Perusahaan resmi berbadan hukum PT, memiliki NIB, dan terdaftar sebagai PKP (bisa menerbitkan faktur pajak)",
      "Dibuat sesuai kebutuhan, bukan sekadar template",
      "Harga transparan dan bisa disesuaikan dengan budget",
      "Konsultasi gratis lewat chat atau WhatsApp",
      "Progres proyek bisa dipantau selama pengerjaan",
      "Dukungan setelah proyek selesai",
    ],
  },

  harga: {
    nomor: "07",
    badge: "Harga",
    judul: "Paket harga jelas, tanpa biaya tersembunyi",
    deskripsi:
      "Harga awal untuk paket website dan sistem. Harga akhir menyesuaikan fitur yang Anda pilih.",
    jenisUtama: "Website",
    hargaUtama: "Rp1.500.000",
    keteranganUtama: "Harga lain disesuaikan kebutuhan, belum termasuk PPN.",
    tombol: "Minta Penawaran",
    labelRincian: "Lihat rincian paket",
    labelCocokUntuk: "Cocok untuk",
    labelMulai: "Mulai dari",
    paket: [
      {
        jenis: "Website",
        cocokUntuk: "Pemula / Usaha Baru",
        nama: "Mulai Usaha",
        harga: "Rp1.500.000",
        keterangan: "Biaya pengerjaan awal",
        fitur: [
          "1 Halaman Landing Page Cepat",
          "Desain Responsif Mobile Penuh",
          "Tombol Chat WhatsApp Otomatis",
          "Termasuk Domain & Hosting 1 Tahun",
          "Garansi Perbaikan Teknis 30 Hari",
        ],
      },
      {
        jenis: "Website",
        cocokUntuk: "Perusahaan & Manufaktur",
        nama: "Profil Usaha",
        harga: "Rp3.500.000",
        keterangan: "Situs korporat lengkap",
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
        jenis: "Website",
        cocokUntuk: "Retail, F&B, dan Grosir",
        nama: "Toko Online",
        harga: "Rp7.500.000",
        keterangan: "Solusi transaksi mandiri",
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
        jenis: "Software Custom",
        cocokUntuk: "Berkembang & Multi-Cabang",
        nama: "Sistem Usaha (Custom)",
        harga: "Rp12.000.000",
        keterangan: "Sesuai SOP bisnis Anda",
        fitur: [
          "Sistem Kasir & Inventori Gudang Terpadu",
          "Laporan Neraca Laba Rugi Otomatis",
          "Manajemen Hak Akses Bertingkat",
          "Database Khusus & Backup Otomatis Harian",
          "Prioritas Dukungan & Garansi 6 Bulan",
        ],
      },
    ] satisfies Paket[],
    /** Baris terakhir rincian: aplikasi mobile tidak punya paket tetap. */
    aplikasiMobile: {
      judul: "Aplikasi Mobile (Android & iOS)",
      teks: "Harga aplikasi mobile menyesuaikan fitur yang dibutuhkan, jadi kami hitung setelah mendengar kebutuhan Anda. Konsultasinya gratis.",
    },
    catatan:
      "Harga yang tercantum adalah harga awal. Fitur di luar paket dihitung terpisah dan dicantumkan dalam penawaran tertulis sebelum pengerjaan dimulai.",
  },

  proses: {
    nomor: "06",
    badge: "Proses Kerja",
    judul: "Alur pengerjaan yang jelas dari awal hingga siap pakai",
    deskripsi:
      "Anda tahu apa yang sedang dikerjakan di setiap tahap, tanpa istilah teknologi yang rumit.",
    langkah: [
      {
        ikon: "konsultasi",
        judul: "Konsultasi",
        deskripsi:
          "Diskusi santai mengenai alur kerja bisnis Anda saat ini dan kendala yang ingin diselesaikan, tanpa biaya.",
      },
      {
        ikon: "analisis",
        judul: "Analisis Kebutuhan",
        deskripsi:
          "Kami petakan fitur, ruang lingkup, dan prioritas, lalu menyusun penawaran tertulis untuk disepakati.",
      },
      {
        ikon: "desain",
        judul: "Desain UI/UX",
        deskripsi:
          "Rancangan tampilan dan alur aplikasi disajikan dalam bahasa sederhana untuk disetujui sebelum koding.",
      },
      {
        ikon: "development",
        judul: "Pengembangan",
        deskripsi:
          "Sistem dibangun secara teliti mengikuti rancangan yang telah disetujui, dengan memperhatikan keamanan data.",
      },
      {
        ikon: "testing",
        judul: "Pengujian",
        deskripsi:
          "Sistem diuji bersama Anda dan staf untuk memastikan semua fungsi berjalan sesuai kebutuhan nyata.",
      },
      {
        ikon: "deployment",
        judul: "Peluncuran",
        deskripsi:
          "Sistem dipasang dan siap dipakai, disertai pelatihan penggunaan dan serah terima akses penuh.",
      },
    ] satisfies Langkah[],
  },

  ctaBanner: {
    judul: "Siap membawa bisnis Anda ke tahap berikutnya?",
    tombol: "Chat via WhatsApp",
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
    judul: "Konsultasikan rencana digital usaha Anda",
    deskripsi:
      "Ceritakan kebutuhan usaha Anda. Konsultasinya gratis dan tanpa kewajiban.",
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
      "Pengembangan software untuk UMKM dan perusahaan di Indonesia: website, aplikasi mobile, software custom, dan sistem manajemen bisnis yang dirancang sesuai cara kerja usaha Anda.",
    judulNavigasi: "Menu",
    judulKontak: "Kontak",
    /** Contoh: { label: "Instagram", href: "https://instagram.com/..." }. Kosong = tidak ditampilkan. */
    mediaSosial: [] as { label: string; href: string }[],
    /** Baris legalitas: nama PT · NIB · status pajak. Jangan cantumkan nomor NPWP. */
    labelNib: "NIB",
    statusPajak: "Terdaftar sebagai Pengusaha Kena Pajak (PKP)",
    hakCipta: "Hak cipta dilindungi undang-undang.",
  },
};

/** Membuat tautan https://wa.me/<nomor>, opsional dengan pesan yang sudah terisi. */
export function waLink(pesan?: string) {
  const nomor = site.kontak.whatsappNomor.replace(/\D/g, "");
  const url = `https://wa.me/${nomor}`;
  return pesan ? `${url}?text=${encodeURIComponent(pesan)}` : url;
}
