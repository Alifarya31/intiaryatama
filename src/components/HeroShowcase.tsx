import {
  BarChart3,
  Bell,
  CheckCircle2,
  Circle,
  FolderKanban,
  Globe,
  LayoutDashboard,
  Rocket,
  Settings,
  Smartphone,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";

/*
 * Visual hero: "multi-product software showcase".
 * Semua dibangun dengan HTML/CSS + SVG inline (tanpa file gambar), jadi tajam
 * di semua resolusi dan ringan. Isinya ilustrasi antarmuka, bukan data nyata;
 * seluruh elemen aria-hidden, makna dirangkum lewat aria-label pembungkus.
 *
 * Komposisi: dashboard (terbesar) → ponsel overlap di kiri bawah →
 * tiga kartu kecil mengambang (analitik, progres, notifikasi) di tepi.
 * HP (< 640px): hanya dashboard, versi ringkas.
 */

const kpi = [
  { label: "Proyek Aktif", nilai: "12", ikon: FolderKanban },
  { label: "Tugas Selesai", nilai: "86%", ikon: CheckCircle2 },
  { label: "Pengguna", nilai: "2,4 rb", ikon: Users },
];

/** Tiga jenis produk berbeda: menegaskan cakupan layanan, bukan satu aplikasi. */
const proyek = [
  { nama: "Website Perusahaan", ikon: Globe, progres: 82 },
  { nama: "Aplikasi Mobile", ikon: Smartphone, progres: 64 },
  { nama: "Sistem Operasional", ikon: Workflow, progres: 41 },
];

const tugas = [
  { nama: "Review desain UI", selesai: true },
  { nama: "Rapat progres klien", selesai: true },
  { nama: "Uji fitur laporan", selesai: false },
];

/* Kurva grafik area (viewBox 300×100) */
const garisGrafik = "M0 78 C 30 70, 45 52, 75 56 S 120 74, 150 50 S 200 22, 225 32 S 270 18, 300 10";
const areaGrafik = `${garisGrafik} L300 100 L0 100 Z`;

export default function HeroShowcase({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative mx-auto w-full max-w-[38rem] lg:max-w-none sm:pt-12 sm:pb-12 sm:pl-20 sm:pr-5 lg:-mr-4 xl:-mr-10"
    >
      {/* Cahaya biru lembut di belakang dashboard memberi kedalaman */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-1/4 bottom-1/4 -z-10 rounded-pil bg-biru/20 blur-3xl"
      />

      <Dashboard />

      {/* Ponsel: aplikasi manajemen aktivitas */}
      <div aria-hidden className="hidden sm:block absolute left-0 bottom-0 w-[8.5rem] xl:w-[9rem] animasi-mengambang">
        <Ponsel />
      </div>

      {/* Kartu mengambang — dibatasi tiga, ditempatkan di tepi agar tidak menumpuk */}
      <div aria-hidden className="hidden sm:flex absolute left-0 top-0 items-center gap-3 rounded-kartu border border-garis bg-permukaan px-3.5 py-3 shadow-angkat">
        <span className="grid place-items-center size-8 rounded-kecil bg-biru-lembut text-tautan">
          <TrendingUp size={16} />
        </span>
        <div>
          <p className="text-[10px] text-teks-3 leading-none">Kunjungan</p>
          <p className="mt-1 text-sm font-bold text-teks leading-none">
            +18% <span className="text-[10px] font-medium text-sukses">bulan ini</span>
          </p>
        </div>
      </div>

      <div aria-hidden className="hidden sm:block absolute right-0 top-2 w-[9.5rem] rounded-kartu border border-garis bg-permukaan p-3.5 shadow-angkat">
        <div className="flex items-center gap-3">
          <Cincin persen={72} />
          <div>
            <p className="text-[10px] text-teks-3 leading-tight">Progres Sprint</p>
            <p className="text-[11px] font-semibold text-teks leading-tight mt-0.5">Minggu ke-3</p>
          </div>
        </div>
      </div>

      <div aria-hidden className="hidden sm:flex absolute right-14 bottom-0 w-[13rem] items-start gap-2.5 rounded-kartu border border-garis bg-permukaan p-3 shadow-angkat">
        <span className="grid place-items-center size-8 shrink-0 rounded-kecil bg-wa/15 text-sukses">
          <Rocket size={15} />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-teks leading-tight">Deployment berhasil</p>
          <p className="text-[10px] text-teks-3 leading-tight mt-0.5">Versi 2.1 sudah live · baru saja</p>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div aria-hidden className="relative overflow-hidden rounded-kartu bg-ui-latar ring-1 ring-white/10 shadow-mockup text-ui-teks">
      {/* Bilah jendela */}
      <div className="flex items-center gap-3 h-9 px-3.5 border-b border-white/8">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-pil bg-white/15" />
          <span className="size-2.5 rounded-pil bg-white/15" />
          <span className="size-2.5 rounded-pil bg-white/15" />
        </div>
        <span className="mx-auto h-4 w-40 max-w-[45%] rounded-kecil bg-white/6" />
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden sm:flex flex-col items-center gap-2 w-12 py-3.5 border-r border-white/8">
          <span className="size-7 rounded-kecil bg-biru grid place-items-center text-[10px] font-extrabold text-white">IA</span>
          <span className="mt-2 size-7 rounded-kecil bg-white/10 text-white grid place-items-center">
            <LayoutDashboard size={14} />
          </span>
          {[FolderKanban, BarChart3, Users, Settings].map((Ikon, i) => (
            <span key={i} className="size-7 rounded-kecil text-ui-teks-2 grid place-items-center">
              <Ikon size={14} />
            </span>
          ))}
        </div>

        <div className="flex-1 min-w-0 p-3.5 sm:p-4 lg:max-[1100px]:px-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-ui-teks-2 leading-none">Ringkasan</p>
              <p className="mt-1 text-[13px] font-bold leading-none">Project Overview</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block text-[9px] font-medium text-ui-teks-2 rounded-pil bg-white/6 px-2 py-1">30 hari</span>
              <span className="size-7 rounded-kecil bg-white/6 grid place-items-center text-ui-teks-2">
                <Bell size={12} />
              </span>
            </div>
          </div>

          {/* Metrik. Kelas lg:max-[1100px]: ruang lebih rapat di 1024–1099px agar label tidak terpotong */}
          <div className="mt-3.5 grid grid-cols-3 gap-2 lg:max-[1100px]:gap-1.5">
            {kpi.map(({ label, nilai, ikon: Ikon }) => (
              <div key={label} className="rounded-kecil bg-ui-panel p-2 sm:p-2.5 lg:max-[1100px]:px-1.5 min-w-0">
                <div className="flex items-center gap-1.5 lg:max-[1100px]:gap-1 text-ui-teks-2">
                  <Ikon size={11} className="shrink-0" />
                  <span className="text-[9px] sm:text-[10px] lg:max-[1100px]:tracking-tight truncate">{label}</span>
                </div>
                <p className="mt-1.5 text-[13px] sm:text-[15px] font-bold leading-none">{nilai}</p>
              </div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 lg:max-[1100px]:gap-1.5">
            {/* Grafik analitik */}
            <div className="rounded-kecil bg-ui-panel p-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold">Aktivitas Pengguna</p>
                <span className="flex items-center gap-1 text-[9px] text-ui-teks-2">
                  <span className="size-1.5 rounded-pil bg-aksen" /> Minggu ini
                </span>
              </div>
              <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-2 h-20 sm:h-24 w-full">
                <defs>
                  <linearGradient id="isi-grafik" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[25, 50, 75].map((y) => (
                  <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity="0.06" strokeWidth="1" />
                ))}
                <path d={areaGrafik} fill="url(#isi-grafik)" />
                <path d={garisGrafik} fill="none" stroke="#38bdf8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>

            {/* Proyek berjalan: tiga jenis produk */}
            <div className="rounded-kecil bg-ui-panel p-2.5 lg:max-[1100px]:px-2">
              <p className="text-[10px] font-semibold">Proyek Berjalan</p>
              <ul className="mt-2.5 flex flex-col gap-2.5">
                {proyek.map(({ nama, ikon: Ikon, progres }) => (
                  <li key={nama}>
                    <div className="flex items-center gap-1.5 lg:max-[1100px]:gap-1">
                      <Ikon size={10} className="text-aksen shrink-0" />
                      <span className="text-[9px] lg:max-[1100px]:tracking-tight truncate flex-1">{nama}</span>
                      <span className="text-[9px] text-ui-teks-2 tabular-nums">{progres}%</span>
                    </div>
                    <div className="mt-1 h-1 rounded-pil bg-white/8">
                      <div className="h-1 rounded-pil bg-biru" style={{ width: `${progres}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Ponsel() {
  return (
    <div className="rounded-[1.6rem] border-[5px] border-[#0a1424] bg-ui-latar shadow-mockup overflow-hidden text-ui-teks ring-1 ring-white/10">
      <div className="flex justify-center pt-1.5">
        <span className="h-1 w-10 rounded-pil bg-white/15" />
      </div>
      <div className="px-2.5 pt-2 pb-3">
        <p className="text-[8px] text-ui-teks-2">Selamat pagi,</p>
        <p className="text-[11px] font-bold leading-tight">Tugas Hari Ini</p>

        <div className="mt-2 rounded-kecil bg-biru p-2">
          <p className="text-[8px] text-white/75">Progres harian</p>
          <div className="mt-1 flex items-end justify-between">
            <p className="text-[13px] font-bold leading-none text-white">2/3</p>
            <p className="text-[8px] text-white/75">tugas selesai</p>
          </div>
          <div className="mt-1.5 h-1 rounded-pil bg-white/25">
            <div className="h-1 w-2/3 rounded-pil bg-white" />
          </div>
        </div>

        <ul className="mt-2 flex flex-col gap-1.5">
          {tugas.map((t) => (
            <li key={t.nama} className="flex items-center gap-1.5 rounded-kecil bg-ui-panel px-1.5 py-1.5">
              {t.selesai ? (
                <CheckCircle2 size={10} className="text-aksen shrink-0" />
              ) : (
                <Circle size={10} className="text-ui-teks-2 shrink-0" />
              )}
              <span className={`text-[8px] truncate ${t.selesai ? "text-ui-teks-2 line-through" : ""}`}>{t.nama}</span>
            </li>
          ))}
        </ul>

        <div className="mt-2.5 flex justify-around border-t border-white/8 pt-2 text-ui-teks-2">
          <LayoutDashboard size={11} className="text-aksen" />
          <FolderKanban size={11} />
          <Users size={11} />
        </div>
      </div>
    </div>
  );
}

/** Indikator progres melingkar (SVG). */
function Cincin({ persen }: { persen: number }) {
  const r = 15;
  const keliling = 2 * Math.PI * r;
  return (
    <div className="relative size-10 shrink-0">
      <svg viewBox="0 0 36 36" className="size-10 -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" className="stroke-garis" strokeWidth="3.5" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          className="stroke-biru"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={keliling}
          strokeDashoffset={keliling * (1 - persen / 100)}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[10px] font-bold text-teks">{persen}%</span>
    </div>
  );
}
