/**
 * Semua teks yang bisa berubah ada di file ini.
 * Edit nilai di sini tanpa perlu menyentuh komponen di src/components.
 *
 * Penanda "PERLU KONFIRMASI" = teks yang disusun dari informasi yang tersedia,
 * tetapi sebaiknya dicek ulang oleh pemilik perusahaan sebelum tayang.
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
  /** Section detail layanan (dipakai tautan footer). Kosong = "#layanan". */
  detail?: string;
};

export type Paket = {
  /** Label jenis layanan di pojok kartu, contoh "Website". */
  jenis: string;
  /** Ditampilkan sebagai "Cocok untuk: ..." di bawah nama paket. */
  cocokUntuk: string;
  nama: string;
  /** Tulis angka saja, contoh "Rp 2.500.000". Kata "mulai" ditambahkan otomatis. */
  harga: string;
  keterangan: string;
  fitur: string[];
  tombol: string;
  /** Paket yang ditonjolkan (border biru & tombol utama). */
  unggulan?: boolean;
};

export type Langkah = {
  ikon: "konsultasi" | "analisis" | "desain" | "development" | "testing" | "deployment";
  judul: string;
  deskripsi: string;
};

export type ModulErp = {
  ikon: "stok" | "penjualan" | "pembelian" | "keuangan" | "sdm" | "dashboard";
  judul: string;
  deskripsi: string;
};

export type LangkahErp = {
  ikon: "konsultasi" | "analisis" | "development" | "pelatihan" | "pendampingan";
  judul: string;
};

export type Proyek = {
  nama: string;
  /** Contoh: "Website", "Aplikasi Mobile", "Sistem Bisnis". */
  kategori: string;
  deskripsi: string;
  /** Path gambar di folder /public, contoh "/portofolio/nama-proyek.webp" (rasio 16:10). */
  gambar: string;
  teknologi: string[];
  /** Tautan ke proyek live atau studi kasus. Kosongkan bila tidak bisa dibuka publik. */
  tautan?: string;
};

export type Faq = { tanya: string; jawab: string };

export const site = {
  namaPerusahaan: "PT Inti Aryatama Mandiri",
  namaPendek: "Inti Aryatama",
  tagline: "Software Development & Solusi Digital Bisnis",
  url: "https://intiaryatama.vercel.app",

  seo: {
    // Judul ≤ 65 karakter & deskripsi ≤ 160 karakter agar tidak terpotong di hasil Google.
    title: "PT Inti Aryatama Mandiri — Website, Aplikasi & ERP Custom",
    description:
      "Jasa pembuatan website, aplikasi mobile, software, dan ERP custom. Tersedia sistem ERP untuk UMKM dan perusahaan di Indonesia. Konsultasi gratis via WhatsApp.",
    keywords: [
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
    // Jam layanan, ditampilkan apa adanya di kartu WhatsApp (tanpa awalan).
    jamLayanan: "Pesan dibalas di hari yang sama, Senin – Sabtu",
    opsiPertemuan:
      "Tersedia pertemuan tatap muka di kantor Anda (area Jabodetabek) atau konsultasi virtual via Google Meet / Zoom.",
  },

  /** Pesan awal yang terisi otomatis saat tombol WhatsApp diklik. */
  pesanWa: {
    umum: "Halo PT Inti Aryatama Mandiri, saya ingin konsultasi gratis tentang kebutuhan digital usaha saya.",
    portofolio: "Halo PT Inti Aryatama Mandiri, boleh saya melihat contoh hasil pekerjaan yang relevan dengan usaha saya?",
    erp: "Halo PT Inti Aryatama Mandiri, saya ingin konsultasi tentang ERP Custom untuk usaha saya.",
    /** {paket} diganti nama paket. */
    paket: "Halo PT Inti Aryatama Mandiri, saya tertarik dengan paket {paket}. Boleh saya konsultasikan kebutuhannya?",
  },

  navigasi: [
    // Urutan mengikuti urutan section di halaman.
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Layanan", href: "#layanan" },
    { label: "Portofolio", href: "#portofolio" },
    { label: "Keunggulan", href: "#keunggulan" },
    { label: "Harga", href: "#harga" },
    { label: "Proses", href: "#proses" },
    { label: "FAQ", href: "#faq" },
  ],
  /** Tautan tambahan yang hanya muncul di footer. */
  navigasiFooterTambahan: [{ label: "Kontak", href: "#kontak" }],
  tombolNavbar: "Konsultasi Gratis",

  /** Label tombol tema di navbar (sistem → terang → gelap). */
  tema: {
    labelTombol: "Tema",
    gantiKe: "Klik untuk ganti ke",
    nama: { sistem: "Ikuti sistem", terang: "Terang", gelap: "Gelap" },
  },

  hero: {
    badge: "Software Development untuk UMKM & Perusahaan",
    judul: "Solusi Digital untuk Membantu Bisnis",
    judulSorotan: "Tumbuh Lebih Cepat.",
    deskripsi:
      "Kami membangun website, aplikasi, dan sistem bisnis yang dirancang sesuai kebutuhan operasional perusahaan Anda.",
    tombolUtama: "Konsultasi Gratis",
    tombolKedua: "Lihat Portofolio",
    /**
     * Tiga value proposition di bawah CTA. Bersumber dari section Proses &
     * Kenapa Kami (bukan klaim baru). Harga & garansi sengaja ada di trust strip.
     */
    nilai: [
      { ikon: "target", judul: "Solusi Sesuai Kebutuhan Bisnis" },
      { ikon: "struktur", judul: "Pengembangan Terstruktur" },
      { ikon: "dukungan", judul: "Dukungan Teknis" },
    ] as const,
    /** Keterangan untuk pembaca layar: mockup di kanan hero adalah ilustrasi. */
    altMockup:
      "Ilustrasi produk digital yang dapat kami bangun: dashboard manajemen proyek dan analitik, aplikasi mobile, serta notifikasi sistem.",
  },

  /** Trust indicators: hanya fakta yang sudah tercantum di data lain halaman ini. */
  keunggulan: [
    {
      ikon: "legal",
      judul: "Badan Usaha Resmi",
      teks: "Perusahaan berbadan hukum Perseroan Terbatas (PT).",
    },
    {
      ikon: "harga",
      judul: "Harga Transparan",
      teks: "Biaya disepakati tertulis sebelum pengerjaan.",
    },
    {
      ikon: "garansi",
      judul: "Garansi Purnajual",
      teks: "30 hari hingga 6 bulan, sesuai paket.",
    },
    {
      ikon: "komunikasi",
      judul: "Komunikasi Responsif",
      teks: "Pesan dibalas di hari yang sama, Senin – Sabtu.",
    },
  ] as const,

  tentang: {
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
  },

  layanan: {
    badge: "Jasa & Layanan",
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
        detail: "#erp",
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

  /** Section detail layanan ERP Custom (#erp). */
  erp: {
    badge: "ERP Custom",
    judul: "ERP Custom sesuai alur bisnis Anda",
    deskripsi:
      "Tidak perlu menyesuaikan bisnis dengan software. Kami membangun sistem yang mengikuti cara kerja tim Anda.",
    judulModul: "Modul yang tersedia",
    modul: [
      { ikon: "stok", judul: "Stok & Gudang", deskripsi: "Stok real-time, mutasi barang, stok minimum" },
      { ikon: "penjualan", judul: "Penjualan & Kasir", deskripsi: "Order, invoice, POS, retur" },
      { ikon: "pembelian", judul: "Pembelian", deskripsi: "PO ke supplier, penerimaan barang, hutang" },
      { ikon: "keuangan", judul: "Keuangan", deskripsi: "Kas & bank, piutang, laporan laba rugi sederhana" },
      { ikon: "sdm", judul: "SDM", deskripsi: "Data karyawan, absensi, penggajian" },
      { ikon: "dashboard", judul: "Dashboard Pemilik", deskripsi: "Omzet, stok, dan performa dalam satu layar" },
    ] satisfies ModulErp[],
    judulKeunggulan: "Keunggulan",
    keunggulan: [
      "Bisa diakses dari HP & laptop",
      "Hak akses per jabatan",
      "Multi-cabang",
      "Data tersimpan aman di cloud",
      "Dikembangkan bertahap per modul",
    ],
    judulAlur: "Alur kerja",
    alur: [
      { ikon: "konsultasi", judul: "Konsultasi kebutuhan" },
      { ikon: "analisis", judul: "Analisis alur bisnis" },
      { ikon: "development", judul: "Pengembangan per modul" },
      { ikon: "pelatihan", judul: "Pelatihan tim" },
      { ikon: "pendampingan", judul: "Pendampingan" },
    ] satisfies LangkahErp[],
    harga: {
      judul: "Biaya ERP Custom",
      teks: "Biaya menyesuaikan jumlah modul dan kebutuhan. Bisa dimulai dari modul yang paling penting dulu.",
      tombol: "Konsultasi ERP",
    },
  },

  portofolio: {
    badge: "Portofolio",
    judul: "Hasil kerja kami",
    deskripsi:
      "Kumpulan proyek website, aplikasi, dan sistem bisnis yang telah kami kerjakan.",
    labelTeknologi: "Teknologi",
    labelLihat: "Lihat proyek",
    /**
     * Isi dengan proyek asli. Selama daftar ini kosong, section menampilkan
     * keterangan "studi kasus sedang disiapkan" (tanpa proyek fiktif).
     */
    proyek: [] as Proyek[],
    /** Tampilan selama `proyek` masih kosong: panel ringkas, tanpa proyek fiktif. */
    kosong: {
      judul: "Ingin melihat contoh hasil kerja kami?",
      teks: "Studi kasus proyek sedang kami siapkan untuk ditampilkan di halaman ini. Sementara itu, tanyakan contoh yang relevan dengan jenis usaha Anda melalui WhatsApp.",
      tombol: "Minta contoh hasil kerja",
    },
  },

  kenapaKami: {
    badge: "Keunggulan Kami",
    judul: "Mitra pengembangan yang memahami bisnis, bukan hanya teknologi",
    deskripsi:
      "Kami membantu pemilik usaha beralih ke sistem digital tanpa istilah teknis yang membingungkan, dengan proses yang jelas dari awal hingga siap pakai.",
    tombol: "Diskusikan kebutuhan Anda",
    poin: [
      "Tim profesional dan berpengalaman, termasuk menangani klien dari Malaysia dan Singapura",
      "Perusahaan resmi berbadan hukum PT, memiliki NIB, dan terdaftar sebagai PKP (bisa menerbitkan faktur pajak)",
      "Dibuat sesuai kebutuhan, bukan sekadar template",
      "Harga transparan dan bisa disesuaikan dengan budget",
      "Konsultasi gratis lewat chat atau WhatsApp",
      "Progres proyek bisa dipantau selama pengerjaan",
      "Dukungan setelah proyek selesai",
    ],
  },

  harga: {
    badge: "Harga",
    judul: "Paket harga jelas, tanpa biaya tersembunyi",
    deskripsi:
      "Harga awal untuk paket website dan sistem. Harga akhir menyesuaikan fitur yang Anda pilih.",
    labelCocokUntuk: "Cocok untuk",
    labelMulai: "Mulai dari",
    /** Keterangan kecil di bawah harga setiap paket. */
    catatanPpn: "Harga belum termasuk PPN.",
    labelUnggulan: "Paket Unggulan",
    petunjukGeser: "Geser untuk membandingkan paket",
    paket: [
      {
        jenis: "Website",
        cocokUntuk: "Pemula / Usaha Baru",
        nama: "Mulai Usaha",
        harga: "Rp 1.500.000",
        keterangan: "Biaya pengerjaan awal",
        fitur: [
          "1 Halaman Landing Page Cepat",
          "Desain Responsif Mobile Penuh",
          "Tombol Chat WhatsApp Otomatis",
          "Termasuk Domain & Hosting 1 Tahun",
          "Garansi Perbaikan Teknis 30 Hari",
        ],
        tombol: "Pilih Paket",
      },
      {
        jenis: "Website",
        cocokUntuk: "Perusahaan & Manufaktur",
        nama: "Profil Usaha",
        harga: "Rp 3.500.000",
        keterangan: "Situs korporat lengkap",
        fitur: [
          "Hingga 5 Halaman Konten Lengkap",
          "Email Resmi (@namausaha.co.id)",
          "SEO Dasar & Integrasi Google Bisnis",
          "Formulir Penawaran Harga Online",
          "Garansi Pendampingan 60 Hari",
        ],
        tombol: "Pilih Paket",
      },
      {
        jenis: "Website",
        cocokUntuk: "Retail, F&B, dan Grosir",
        nama: "Toko Online",
        harga: "Rp 7.500.000",
        keterangan: "Solusi transaksi mandiri",
        fitur: [
          "Katalog Produk Tanpa Batas",
          "Hitung Ongkir Otomatis (JNE, J&T, SiCepat)",
          "Pembayaran QRIS & Transfer Bank Otomatis",
          "Notifikasi Pesanan via WhatsApp Admin",
          "Panduan Video & Training Khusus Tim",
          "Garansi Maintenance Penuh 3 Bulan",
        ],
        tombol: "Konsultasikan Paket Ini",
        unggulan: true,
      },
      {
        jenis: "Software Custom",
        cocokUntuk: "Berkembang & Multi-Cabang",
        nama: "Sistem Usaha (Custom)",
        harga: "Rp 12.000.000",
        keterangan: "Sesuai SOP bisnis Anda",
        fitur: [
          "Sistem Kasir & Inventori Gudang Terpadu",
          "Laporan Neraca Laba Rugi Otomatis",
          "Manajemen Hak Akses Bertingkat",
          "Database Khusus & Backup Otomatis Harian",
          "Prioritas Dukungan & Garansi 6 Bulan",
        ],
        tombol: "Diskusi Kebutuhan",
      },
    ] satisfies Paket[],
    /** Baris lebar di bawah kartu harga: aplikasi mobile tidak punya paket tetap. */
    aplikasiMobile: {
      judul: "Aplikasi Mobile (Android & iOS)",
      teks: "Harga aplikasi mobile menyesuaikan fitur yang dibutuhkan, jadi kami hitung setelah mendengar kebutuhan Anda. Konsultasinya gratis.",
      tombol: { label: "Konsultasi aplikasi", href: "#kontak" },
    },
    catatan:
      "Harga yang tercantum adalah harga awal. Fitur di luar paket dihitung terpisah dan dicantumkan dalam penawaran tertulis sebelum pengerjaan dimulai.",
  },

  proses: {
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
        judul: "UI/UX Design",
        deskripsi:
          "Rancangan tampilan dan alur aplikasi disajikan dalam bahasa sederhana untuk disetujui sebelum koding.",
      },
      {
        ikon: "development",
        judul: "Development",
        deskripsi:
          "Sistem dibangun secara teliti mengikuti rancangan yang telah disetujui, dengan memperhatikan keamanan data.",
      },
      {
        ikon: "testing",
        judul: "Testing",
        deskripsi:
          "Sistem diuji bersama Anda dan staf untuk memastikan semua fungsi berjalan sesuai kebutuhan nyata.",
      },
      {
        ikon: "deployment",
        judul: "Deployment",
        deskripsi:
          "Sistem dipasang dan siap dipakai, disertai pelatihan penggunaan dan serah terima akses penuh.",
      },
    ] satisfies Langkah[],
  },

  ctaBanner: {
    judul: "Siap membawa bisnis Anda ke tahap berikutnya?",
    deskripsi:
      "Ceritakan kebutuhan Anda. Konsultasi gratis, tanpa kewajiban, dan kami bantu memetakan solusi yang paling masuk akal untuk usaha Anda.",
    tombolUtama: "Chat via WhatsApp",
    tombolKedua: "Isi formulir konsultasi",
  },

  faq: {
    badge: "FAQ",
    judul: "Pertanyaan yang sering diajukan",
    deskripsi: "Belum menemukan jawaban yang Anda cari? Tanyakan langsung melalui WhatsApp.",
    tombol: "Tanya via WhatsApp",
    daftar: [
      {
        tanya: "Berapa lama proses pembuatan website?",
        // PERLU KONFIRMASI: tambahkan estimasi durasi per paket bila sudah ada standar.
        jawab:
          "Durasi pengerjaan bergantung pada jumlah halaman dan fitur yang dibutuhkan. Ceritakan kebutuhan Anda melalui WhatsApp untuk mendiskusikan perkiraan waktunya.",
      },
      {
        tanya: "Apakah bisa request desain khusus?",
        jawab:
          "Bisa. Setiap proyek melewati tahap UI/UX Design, di mana rancangan tampilan dan alur disusun sesuai identitas usaha Anda dan disetujui bersama sebelum pengembangan dimulai.",
      },
      {
        tanya: "Apakah tersedia maintenance?",
        // PERLU KONFIRMASI: ketentuan maintenance setelah masa garansi berakhir.
        jawab:
          "Setiap paket sudah termasuk masa garansi atau pendampingan: 30 hari (Mulai Usaha), 60 hari (Profil Usaha), 3 bulan (Toko Online), dan 6 bulan (Sistem Usaha). Untuk kebutuhan setelah masa tersebut, silakan konsultasikan melalui WhatsApp.",
      },
      {
        tanya: "Apakah harga sudah termasuk domain dan hosting?",
        // PERLU KONFIRMASI: rincian domain & hosting untuk paket selain Mulai Usaha.
        jawab:
          "Paket Mulai Usaha sudah termasuk domain dan hosting untuk 1 tahun. Untuk paket lainnya, rincian domain dan hosting dapat ditanyakan saat konsultasi.",
      },
      {
        tanya: "Bagaimana proses pembayaran?",
        // PERLU KONFIRMASI: termin pembayaran (misal DP & pelunasan) dan metode yang diterima.
        jawab:
          "Harga akhir disepakati secara tertulis sebelum pengerjaan dimulai. Untuk skema dan metode pembayaran, silakan konsultasikan langsung melalui WhatsApp.",
      },
    ] satisfies Faq[],
  },

  kontakSection: {
    badge: "Kontak",
    judul: "Konsultasikan rencana digital usaha Anda",
    deskripsi:
      "Ceritakan kebutuhan usaha Anda. Konsultasinya gratis dan tanpa kewajiban.",
    kartuWhatsapp: {
      judul: "Chat langsung di WhatsApp",
      teks: "Jalur tercepat untuk konsultasi. Ceritakan kebutuhan Anda, kami bantu petakan solusinya.",
      tombol: "Chat WhatsApp sekarang",
    },
    labelWhatsapp: "WhatsApp",
    labelEmail: "Email",
    labelKantor: "Kantor Operasional",
    labelPertemuan: "Opsi Pertemuan",
    formulir: {
      judul: "Kirim pesan lewat WhatsApp",
      deskripsi:
        "Isi data usaha Anda di bawah ini. Formulir akan membuka WhatsApp dengan pesan yang sudah terisi, tinggal tekan kirim.",
      labelNama: "Nama Lengkap *",
      placeholderNama: "Contoh: Hendra Gunawan",
      labelJenisUsaha: "Jenis Usaha / Industri *",
      placeholderJenisUsaha: "Pilih kategori...",
      jenisUsaha: [
        "Retail / Toko Fisik",
        "Kuliner / Kafe / F&B",
        "Jasa & Konsultan",
        "Manufaktur / Pabrik",
        "Lainnya",
      ],
      labelLayanan: "Layanan yang Dibutuhkan *",
      placeholderLayanan: "Pilih layanan...",
      labelCerita: "Ceritakan Singkat Kebutuhan Anda *",
      placeholderCerita:
        "Contoh: Kami butuh sistem kasir dan inventori yang bisa memantau 3 cabang toko kami secara bersamaan dari HP...",
      /** Susunan pesan WhatsApp yang dibentuk dari isian formulir. */
      pesan: {
        pembuka: "saya ingin berkonsultasi.",
        nama: "Nama",
        jenisUsaha: "Jenis Usaha",
        layanan: "Layanan",
        cerita: "Cerita kebutuhan",
      },
      /** Pilihan terakhir; pilihan lain diambil otomatis dari `layanan.daftar`. */
      layananBelumTahu: "Masih Bingung / Ingin Konsultasi",
      tombol: "Kirim Permintaan Konsultasi",
      catatanPrivasi: "Data Anda hanya dipakai untuk menghubungi Anda kembali.",
    },
  },

  footer: {
    deskripsi:
      "Software development untuk UMKM dan perusahaan di Indonesia: website, aplikasi mobile, software custom, dan sistem manajemen bisnis yang dirancang sesuai cara kerja usaha Anda.",
    judulNavigasi: "Navigasi",
    judulLayanan: "Layanan",
    judulKontak: "Kontak",
    /** Baris legalitas: nama PT · NIB · status pajak. Jangan cantumkan nomor NPWP. */
    labelNib: "NIB",
    statusPajak: "Terdaftar sebagai Pengusaha Kena Pajak (PKP)",
    hakCipta: "Hak cipta dilindungi undang-undang.",
    tautanLegal: [
      // TODO: ganti "#" dengan halaman Syarat Layanan & Kebijakan Privasi bila sudah ada.
      { label: "Syarat Layanan", href: "#" },
      { label: "Kebijakan Privasi", href: "#" },
    ],
  },
};

/** Membuat tautan https://wa.me/<nomor>, opsional dengan pesan yang sudah terisi. */
export function waLink(pesan?: string) {
  const nomor = site.kontak.whatsappNomor.replace(/\D/g, "");
  const url = `https://wa.me/${nomor}`;
  return pesan ? `${url}?text=${encodeURIComponent(pesan)}` : url;
}
