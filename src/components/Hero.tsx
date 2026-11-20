import {
  BarChart3,
  Bell,
  Check,
  Home,
  LayoutDashboard,
  Package,
  Search,
  ShoppingBag,
  Users,
} from "lucide-react";

import { site, waLink } from "@/data/site";
import { Stagger, StaggerGroup, StaggerItem } from "./motion";
import Tombol from "./Tombol";

export default function Hero() {
  const { hero } = site;

  return (
    <section aria-labelledby="judul-hero" className="relative isolate overflow-hidden bg-latar pt-28 pb-16 md:pt-36 md:pb-24 lg:pb-28">
      {/* Grid tipis bernuansa blueprint (dekoratif, memudar ke bawah) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-garis)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-garis)_1px,transparent_1px)] bg-size-[56px_56px] opacity-60 mask-[radial-gradient(ellipse_80%_60%_at_70%_0%,black,transparent_75%)]"
      />

      <div className="kontainer">
        <Stagger pemicu="load" className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 xl:gap-14 items-center">
          {/* Teks */}
          <StaggerGroup className="lg:col-span-6 flex flex-col items-start">
            <StaggerItem className="inline-flex items-center gap-2 rounded-pil border border-garis bg-permukaan py-1.5 pl-2 pr-3.5 text-xs sm:text-label font-semibold text-teks-2 mb-6 shadow-kartu">
              <span className="grid place-items-center size-5 rounded-pil bg-biru-lembut">
                <span className="size-1.5 rounded-pil bg-biru" />
              </span>
              {hero.badge}
            </StaggerItem>

            <StaggerItem as="h1" className="text-display text-teks text-balance">
              <span id="judul-hero">
                {hero.judul} <span className="text-biru">{hero.judulSorotan}</span>
              </span>
            </StaggerItem>

            <StaggerItem as="p" className="mt-6 text-lead text-teks-2 max-w-xl text-pretty">
              {hero.deskripsi}
            </StaggerItem>

            <StaggerItem className="mt-9 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Tombol href={waLink(site.pesanWa.umum)} eksternal ukuran="lg" ikonKiri="wa" className="w-full sm:w-auto">
                {hero.tombolUtama}
              </Tombol>
              <Tombol href="#portofolio" varian="sekunder" ukuran="lg" panah className="w-full sm:w-auto">
                {hero.tombolKedua}
              </Tombol>
            </StaggerItem>

            <StaggerItem as="ul" className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {hero.poin.map((teks) => (
                <li key={teks} className="flex items-center gap-2 text-kecil font-medium text-teks-2">
                  <span className="grid place-items-center size-5 rounded-pil bg-biru-lembut text-tautan">
                    <Check size={13} strokeWidth={3} aria-hidden />
                  </span>
                  {teks}
                </li>
              ))}
            </StaggerItem>
          </StaggerGroup>

          {/* Visual: mockup dashboard + aplikasi mobile */}
          <StaggerItem className="lg:col-span-6 relative">
            <MockupProduk label={hero.altMockup} />
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

/* ── Mockup (ilustrasi, bukan data nyata) ───────────────────────────────── */

const batang = [38, 52, 44, 66, 58, 80, 72];
const hari = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const kpi = [
  { label: "Penjualan", nilai: "Rp 24,8 jt", ikon: BarChart3 },
  { label: "Pesanan", nilai: "186", ikon: ShoppingBag },
  { label: "Produk", nilai: "1.240", ikon: Package },
];

const pesanan = [
  { kode: "INV-1042", nama: "Toko Makmur", status: "Lunas" },
  { kode: "INV-1041", nama: "CV Sinar Jaya", status: "Proses" },
  { kode: "INV-1040", nama: "Kopi Senja", status: "Lunas" },
];

function MockupProduk({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="relative mx-auto max-w-[36rem] lg:max-w-none sm:pb-28 sm:pl-14">
      {/* Jendela browser: dashboard */}
      <div aria-hidden className="relative rounded-kartu border border-garis bg-permukaan shadow-mockup overflow-hidden">
        <div className="flex items-center gap-3 h-9 px-3.5 border-b border-garis bg-permukaan-2">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-pil bg-garis-kuat" />
            <span className="size-2.5 rounded-pil bg-garis-kuat" />
            <span className="size-2.5 rounded-pil bg-garis-kuat" />
          </div>
          <div className="flex-1 max-w-56 mx-auto h-5 rounded-kecil bg-permukaan border border-garis flex items-center gap-1.5 px-2">
            <Search size={10} className="text-teks-3" />
            <span className="h-1 w-20 rounded-pil bg-garis-kuat" />
          </div>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <div className="hidden sm:flex flex-col items-center gap-2 w-12 py-3 border-r border-garis bg-permukaan">
            <span className="size-7 rounded-kecil bg-navy grid place-items-center text-[10px] font-extrabold text-white">IA</span>
            <span className="mt-2 size-7 rounded-kecil bg-biru-lembut text-tautan grid place-items-center">
              <LayoutDashboard size={14} />
            </span>
            {[ShoppingBag, Package, Users, BarChart3].map((Ikon, i) => (
              <span key={i} className="size-7 rounded-kecil text-teks-3 grid place-items-center">
                <Ikon size={14} />
              </span>
            ))}
          </div>

          {/* Konten dashboard */}
          <div className="flex-1 min-w-0 p-3.5 sm:p-4">
            <div className="flex items-center justify-between mb-3.5">
              <div>
                <p className="text-[11px] text-teks-3 leading-none">Selamat pagi,</p>
                <p className="text-[13px] font-bold text-teks mt-1 leading-none">Ringkasan Bisnis</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-7 rounded-kecil border border-garis grid place-items-center text-teks-3">
                  <Bell size={13} />
                </span>
                <span className="size-7 rounded-pil bg-aksen/30" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              {kpi.map(({ label: l, nilai, ikon: Ikon }) => (
                <div key={l} className="rounded-kecil border border-garis p-2 sm:p-2.5 min-w-0">
                  <div className="flex items-center gap-1.5 text-teks-3">
                    <Ikon size={11} className="shrink-0" />
                    <span className="text-[9px] sm:text-[10px] truncate">{l}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] sm:text-[13px] font-bold text-teks truncate">{nilai}</p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {/* Grafik batang */}
              <div className="sm:col-span-3 rounded-kecil border border-garis p-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold text-teks">Penjualan Mingguan</p>
                  <span className="text-[9px] font-semibold text-tautan bg-biru-lembut rounded-pil px-1.5 py-0.5">7 hari</span>
                </div>
                <div className="mt-2.5 flex items-end gap-1.5 h-20 sm:h-24">
                  {batang.map((t, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className={`w-full rounded-t-[3px] ${i === 5 ? "bg-biru" : "bg-biru/20"}`}
                        style={{ height: `${t}%` }}
                      />
                      <span className="text-[8px] text-teks-3 leading-none">{hari[i]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pesanan terbaru */}
              <div className="hidden sm:block sm:col-span-2 rounded-kecil border border-garis p-2.5">
                <p className="text-[10px] font-semibold text-teks">Pesanan Terbaru</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {pesanan.map((p) => (
                    <li key={p.kode} className="flex items-center justify-between gap-1.5">
                      <div className="min-w-0">
                        <p className="text-[9px] font-semibold text-teks truncate">{p.nama}</p>
                        <p className="text-[8px] text-teks-3">{p.kode}</p>
                      </div>
                      <span
                        className={`text-[8px] font-semibold rounded-pil px-1.5 py-0.5 ${
                          p.status === "Lunas" ? "bg-wa/15 text-sukses" : "bg-aksen/20 text-tautan"
                        }`}
                      >
                        {p.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aplikasi mobile */}
      <div
        aria-hidden
        className="hidden sm:block absolute left-0 bottom-0 w-[9rem] lg:w-[9.5rem] animasi-mengambang"
      >
        <div className="rounded-[1.6rem] border-[5px] border-navy bg-permukaan shadow-mockup overflow-hidden">
          <div className="flex justify-center pt-1.5">
            <span className="h-1 w-10 rounded-pil bg-garis-kuat" />
          </div>
          <div className="px-2.5 pt-2 pb-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-teks">Pesanan Saya</p>
              <Bell size={10} className="text-teks-3" />
            </div>
            <div className="mt-2 rounded-kecil bg-navy p-2 text-white">
              <p className="text-[8px] text-on-navy-2">Status pesanan</p>
              <p className="text-[10px] font-bold mt-0.5">Sedang dikirim</p>
              <div className="mt-1.5 h-1 rounded-pil bg-white/20">
                <div className="h-1 w-2/3 rounded-pil bg-aksen" />
              </div>
            </div>
            <div className="mt-2 flex flex-col gap-1.5">
              {["Paket Hemat", "Menu Spesial"].map((n, i) => (
                <div key={n} className="flex items-center gap-1.5 rounded-kecil border border-garis p-1.5">
                  <span className={`size-6 rounded-[5px] ${i === 0 ? "bg-biru-lembut" : "bg-aksen/25"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[8px] font-semibold text-teks truncate">{n}</p>
                    <span className="block mt-1 h-1 w-8 rounded-pil bg-garis-kuat" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex justify-around text-teks-3 border-t border-garis pt-2">
              <Home size={11} className="text-tautan" />
              <ShoppingBag size={11} />
              <Users size={11} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
