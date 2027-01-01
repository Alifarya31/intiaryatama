/**
 * Semua teks yang bisa berubah ada di file ini.
 * Edit nilai di sini tanpa perlu menyentuh komponen di src/components.
 *
 * Penanda [ISI ...] = data asli yang masih harus dilengkapi sebelum tayang.
 */

import type { NamaTeknologi } from "@/components/ikonTeknologi";

export type IkonLayanan = "website" | "mobile" | "software" | "kasir" | "booking" | "desain";

export type Layanan = {
  ikon: IkonLayanan;
  judul: string;
  /** Satu kalimat pendek. */
  deskripsi: string;
};

export type Paket = {
  /** Satu baris di bawah harga: untuk siapa paket ini. */
  cocokUntuk: string;
  nama: string;
  /** Tulis angka saja, contoh "Rp2.500.000". Kata "mulai dari" ditambahkan otomatis. */
  harga: string;
  fitur: string[];
  /** Paket yang diberi label "Direkomendasikan". Cukup satu. */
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
  /** Satu kalimat. */
  deskripsi: string;
  /** Path gambar di /public/portfolio (rasio 16:10). */
  gambar: string;
  /** Hanya untuk situs klien yang live dan boleh dibuka publik. */
  situs?: string;
};

export type Faq = { tanya: string; jawab: string };

export const site = {
  namaPerusahaan: "PT Inti Aryatama Mandiri",
  namaPendek: "Inti Aryatama",
  /** Akun media sosial: { label, href }. Kosong = tidak ada yang tampil di footer. */
  socials: [] as { label: string; href: string }[],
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
  },

  /** Pesan awal yang terisi otomatis saat tombol WhatsApp diklik. */
  pesanWa: {
    umum: "Halo PT Inti Aryatama Mandiri, saya ingin konsultasi gratis tentang kebutuhan digital usaha saya.",
    /** {paket} diganti otomatis dengan nama paket yang diklik. */
    paket: "Halo PT Inti Aryatama Mandiri, saya tertarik dengan paket {paket}. Mohon info lebih lanjut.",
    penawaran: "Halo PT Inti Aryatama Mandiri, saya ingin meminta penawaran harga untuk kebutuhan usaha saya.",
  },

  navigasi: [
    { label: "Layanan", href: "#layanan" },
    { label: "Portofolio", href: "#portofolio" },
    { label: "Proses", href: "#proses" },
    { label: "Tentang", href: "#tentang" },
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
    label: "Software house · Bekasi",
    judul: "Website, aplikasi, dan sistem bisnis yang dibangun sesuai cara kerja perusahaan Anda.",
    deskripsi:
      "Dari UMKM hingga perusahaan, kami merancang website, aplikasi mobile, ERP, dan sistem kasir yang siap dipakai tim Anda sehari-hari.",
    tombolKedua: "Lihat Portofolio",
    gambar: { src: "/portfolio/smu-trans.jpg", alt: "Website SMU Trans, sewa Hiace dan Elf di Bekasi" },
  },

  layanan: {
    judul: "Layanan kami",
    /** Juga dipakai di pilihan formulir, data Google, dan gambar pratinjau tautan. */
    daftar: [
      {
        ikon: "website",
        judul: "Pembuatan Website",
        deskripsi: "Company profile, toko online, katalog, dan landing page.",
      },
      {
        ikon: "mobile",
        judul: "Aplikasi Mobile",
        deskripsi: "Aplikasi Android dan iOS untuk pelanggan atau tim Anda.",
      },
      {
        ikon: "software",
        judul: "Software Custom & ERP",
        deskripsi: "Sistem yang mengikuti alur kerja bisnis Anda, dari stok hingga keuangan.",
      },
      {
        ikon: "kasir",
        judul: "Sistem Kasir (POS)",
        deskripsi: "Penjualan, stok, dan laporan dalam satu sistem.",
      },
      {
        ikon: "booking",
        judul: "Sistem Booking & Reservasi",
        deskripsi: "Untuk lapangan, klinik, salon, dan jasa lainnya.",
      },
      {
        ikon: "desain",
        judul: "UI/UX & Maintenance",
        deskripsi: "Desain yang mudah dipakai, serta perawatan setelah sistem berjalan.",
      },
    ] satisfies Layanan[],
  },

  portofolio: {
    judul: "Hasil kerja kami",
    labelSemua: "Semua",
    labelFilter: "Filter kategori proyek",
    labelSitus: "Kunjungi situs",
    /** Jumlah proyek yang tampil sebelum tombol "Lihat semua proyek" diklik. */
    jumlahAwal: 6,
    tombolSemua: "Lihat semua proyek",
    tombolRingkas: "Tampilkan lebih sedikit",
    proyek: [
      {
        nama: "SMR Konsultan",
        kategori: ["Website", "Web App & ERP"],
        label: "Website, Web App & ERP",
        deskripsi: "Website perusahaan dan sistem ERP dengan hak akses berbeda untuk tiap peran.",
        gambar: "/portfolio/smr-konsultan.jpg",
        situs: "https://www.smrkonsultan.com/",
      },
      {
        nama: "Daares Course",
        kategori: ["Web App & ERP"],
        label: "Web App · Platform E-Learning",
        deskripsi: "Platform belajar agama Islam online dengan kuis, ujian akhir, sertifikat PDF, dan pembayaran QRIS.",
        gambar: "/portfolio/daares-course.png",
      },
      {
        nama: "SMU App",
        kategori: ["Aplikasi Mobile"],
        label: "Aplikasi Mobile iOS & Android",
        deskripsi: "Aplikasi armada dengan pelacakan kendaraan di peta dan surat jalan PDF bertanda tangan digital.",
        gambar: "/portfolio/smu-app.jpg",
      },
      {
        nama: "UMKMify",
        kategori: ["Web App & ERP"],
        label: "Web App · Website Builder",
        deskripsi: "Pembuat website untuk UMKM: pilih template, isi formulir, dan website siap menerima pesanan WhatsApp.",
        gambar: "/portfolio/umkmify.png",
      },
      {
        nama: "Learning Management System Kampus",
        kategori: ["Web App & ERP"],
        label: "Web App · LMS Perguruan Tinggi",
        deskripsi: "Portal kuliah perguruan tinggi swasta untuk materi, tugas, kuis, nilai, dan jadwal.",
        gambar: "/portfolio/lms-kampus.png",
      },
      {
        nama: "FixinGuru",
        kategori: ["Website"],
        label: "Website · Klien Singapura",
        deskripsi: "Website jasa tukang dan kebersihan di Singapura dengan daftar harga dan permintaan penawaran.",
        gambar: "/portfolio/fixinguru.jpg",
        situs: "https://fixinguru.sg/",
      },
      {
        nama: "Heart Auscultation Simulator",
        kategori: ["IoT"],
        label: "IoT",
        deskripsi: "Manekin latihan mendengarkan bunyi jantung untuk pendidikan medis, dikendalikan lewat aplikasi desktop.",
        gambar: "/portfolio/heart-simulator.jpg",
      },
      {
        nama: "SMU Trans",
        kategori: ["Website"],
        label: "Website",
        deskripsi: "Website sewa Hiace dan Elf dengan driver di Bekasi, lengkap dengan harga per rute.",
        gambar: "/portfolio/smu-trans.jpg",
        situs: "https://smutrans.co.id/",
      },
      {
        nama: "BatasKotaNews",
        kategori: ["Website"],
        label: "Website · Portal Berita",
        deskripsi: "Portal berita lokal dengan dashboard redaksi, kanal per kategori, dan pencarian artikel.",
        gambar: "/portfolio/bataskota-news.png",
      },
      {
        nama: "Toko Arya",
        kategori: ["Kasir (POS)"],
        label: "Sistem Kasir (POS)",
        deskripsi: "Aplikasi kasir toko ritel dengan scan barcode, peringatan stok menipis, dan pembayaran QRIS.",
        gambar: "/portfolio/toko-arya.png",
      },
    ] as Proyek[],
  },

  proses: {
    judul: "Cara kerja kami",
    langkah: [
      {
        judul: "Konsultasi",
        deskripsi: "Kita bahas alur kerja dan kendala bisnis Anda, tanpa biaya.",
      },
      {
        judul: "Rancangan & Penawaran",
        deskripsi: "Anda menyetujui rancangan dan penawaran tertulis sebelum kami mulai.",
      },
      {
        judul: "Pengembangan & Uji",
        deskripsi: "Sistem dibangun sesuai rancangan, lalu diuji bersama tim Anda.",
      },
      {
        judul: "Peluncuran & Dukungan",
        deskripsi: "Sistem dipasang, tim Anda dilatih, dan kami tetap membantu setelahnya.",
      },
    ] satisfies Langkah[],
  },

  harga: {
    judul: "Harga paket",
    tombol: "Pilih paket ini",
    labelUnggulan: "Direkomendasikan",
    labelMulai: "Mulai dari",
    paket: [
      {
        cocokUntuk: "Untuk pemula dan usaha baru",
        nama: "Mulai Usaha",
        harga: "Rp1.500.000",
        fitur: [
          "1 halaman landing page",
          "Tampilan rapi di HP",
          "Tombol chat WhatsApp",
          "Domain & hosting 1 tahun",
          "Garansi perbaikan 30 hari",
        ],
      },
      {
        cocokUntuk: "Untuk perusahaan dan manufaktur",
        nama: "Profil Usaha",
        unggulan: true,
        harga: "Rp3.500.000",
        fitur: [
          "Hingga 5 halaman",
          "Domain, hosting 1 tahun & email resmi",
          "SEO dasar & Google Bisnis",
          "Formulir penawaran harga",
          "Garansi pendampingan 60 hari",
        ],
      },
      {
        cocokUntuk: "Untuk retail, F&B, dan grosir",
        nama: "Toko Online",
        harga: "Rp7.500.000",
        fitur: [
          "Katalog produk tanpa batas",
          "Ongkir, QRIS & transfer otomatis",
          "Notifikasi pesanan via WhatsApp",
          "Domain, hosting 1 tahun & training tim",
          "Garansi maintenance 3 bulan",
        ],
      },
    ] satisfies Paket[],
    /** Baris di bawah kartu paket. */
    khusus: { judul: "Aplikasi, ERP & software custom: harga sesuai kebutuhan", tombol: "Minta penawaran" },
    catatan: "Harga belum termasuk PPN. Fitur di luar paket dicantumkan dalam penawaran tertulis.",
  },

  tentang: {
    judul: "Tentang kami",
    paragraf:
      "PT Inti Aryatama Mandiri adalah software house di Bekasi untuk UMKM dan perusahaan. Kami berbadan hukum resmi, memiliki NIB, dan terdaftar sebagai PKP sehingga bisa menerbitkan faktur pajak. Klien kami ada di Indonesia dan Singapura.",
    labelVisi: "Visi",
    visi: "Menjadi perusahaan teknologi informasi yang terkemuka dan terpercaya di Indonesia dalam menyediakan solusi digital untuk UMKM dan perusahaan.",
    judulNilai: "Nilai kami: INTI",
    nilai: [
      { nama: "Integritas", deskripsi: "Jujur soal biaya, waktu, dan kemampuan, tanpa janji berlebihan." },
      { nama: "Nyata", deskripsi: "Solusi yang benar-benar dipakai dan terasa manfaatnya untuk bisnis Anda." },
      { nama: "Tuntas", deskripsi: "Mengerjakan sampai selesai, termasuk dukungan setelah peluncuran." },
      { nama: "Inovatif", deskripsi: "Terus belajar teknologi baru supaya solusi Anda tidak cepat usang." },
    ],
  },

  teknologi: {
    judul: "Teknologi yang kami pakai",
    /** Logo dipetakan dari nama di components/ikonTeknologi.ts. */
    daftar: [
      "Next.js",
      "React",
      "Laravel",
      "Go",
      "Node.js",
      "Flutter",
      "Kotlin",
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "Firebase",
      "Figma",
    ] satisfies NamaTeknologi[],
  },

  faq: {
    judul: "Pertanyaan yang sering diajukan",
    daftar: [
      {
        tanya: "Berapa lama proses pembuatan website?",
        jawab:
          "Website biasanya selesai 1–2 minggu. Aplikasi dan sistem bisnis 1–3 bulan, tergantung jumlah fitur. Jadwal pasti kami sampaikan di penawaran.",
      },
      {
        tanya: "Apakah bisa request desain khusus?",
        jawab: "Bisa. Rancangan tampilan disusun sesuai identitas usaha Anda dan Anda setujui sebelum pengembangan dimulai.",
      },
      {
        tanya: "Apakah tersedia maintenance?",
        jawab:
          "Ada garansi perbaikan bug gratis selama 30 hari setelah peluncuran, dan lebih panjang di beberapa paket. Setelah itu tersedia layanan maintenance bulanan.",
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
    judul: "Ceritakan kebutuhan bisnis Anda",
    deskripsi: "Konsultasinya gratis, dan kami balas maksimal 1x24 jam kerja.",
    tombolWhatsapp: "Chat via WhatsApp",
    tombolEmail: "Kirim email",
    formulir: {
      judul: "Atau isi formulir ini",
      labelNama: "Nama",
      labelWhatsapp: "Nomor WhatsApp",
      labelLayanan: "Layanan",
      placeholderLayanan: "Pilih layanan",
      labelPesan: "Pesan",
      placeholderPesan: "Contoh: Kami butuh sistem kasir untuk 3 cabang toko.",
      /** Kalimat pembuka pesan WhatsApp yang dibentuk dari isian formulir. */
      pembuka: "saya ingin berkonsultasi.",
      tombol: "Kirim lewat WhatsApp",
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
