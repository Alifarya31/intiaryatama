import { LifeBuoy, ListChecks, Target, type LucideIcon } from "lucide-react";

import { site, waLink } from "@/data/site";
import HeroShowcase from "./HeroShowcase";
import Tombol from "./Tombol";

const ikonNilai: Record<(typeof site.hero.nilai)[number]["ikon"], LucideIcon> = {
  target: Target,
  struktur: ListChecks,
  dukungan: LifeBuoy,
};

export default function Hero() {
  const { hero } = site;

  return (
    <section id="beranda" aria-labelledby="judul-hero" className="relative isolate overflow-hidden bg-latar pt-28 pb-14 md:pt-32 md:pb-20 lg:pb-20">
      {/* Grid tipis bernuansa blueprint (dekoratif, memudar ke bawah) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-garis)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-garis)_1px,transparent_1px)] bg-size-[56px_56px] opacity-60 mask-[radial-gradient(ellipse_80%_60%_at_70%_0%,black,transparent_75%)]"
      />

      <div className="kontainer grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 xl:gap-14 items-center">
        {/*
          Animasi masuk memakai CSS murni (bukan JS) agar hero sudah tampil
          sebelum hidrasi. H1 sengaja tidak dianimasikan: elemen LCP harus
          langsung terlihat.
        */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <p className="animasi-masuk inline-flex items-center gap-2 rounded-pil border border-garis bg-permukaan py-1.5 px-3 sm:pl-2 sm:pr-3.5 text-xs sm:text-label font-semibold text-teks-2 mb-6 shadow-kartu">
            <span aria-hidden className="hidden sm:grid place-items-center size-5 rounded-pil bg-biru-lembut">
              <span className="size-1.5 rounded-pil bg-biru" />
            </span>
            {hero.badge}
          </p>

          <h1 id="judul-hero" className="text-display text-teks text-balance">
            {hero.judul} <span className="text-biru">{hero.judulSorotan}</span>
          </h1>

          <p className="animasi-masuk [--tunda:80ms] mt-6 text-lead text-teks-2 max-w-xl text-pretty">
            {hero.deskripsi}
          </p>

          <div className="animasi-masuk [--tunda:160ms] mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Tombol href={waLink(site.pesanWa.umum)} eksternal ukuran="lg" ikonKiri="wa" className="w-full sm:w-auto">
              {hero.tombolUtama}
            </Tombol>
            <Tombol href="#portofolio" varian="sekunder" ukuran="lg" panah className="w-full sm:w-auto">
              {hero.tombolKedua}
            </Tombol>
          </div>

          {/* Value proposition: ikon + judul. HP & desktop bertumpuk (kolom teks sempit), tablet 3 kolom */}
          <ul className="animasi-masuk [--tunda:220ms] mt-9 pt-7 border-t border-garis w-full grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-6 lg:gap-3">
            {hero.nilai.map((n) => {
              const Ikon = ikonNilai[n.ikon];
              return (
                <li key={n.judul} className="flex items-center gap-3">
                  <span className="grid place-items-center size-9 shrink-0 rounded-tombol bg-biru-lembut text-tautan">
                    <Ikon size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="text-[0.9375rem] leading-snug font-semibold text-teks">{n.judul}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Visual: showcase multi-produk (dashboard, aplikasi mobile, kartu UI) */}
        <div className="animasi-masuk [--tunda:280ms] lg:col-span-6 relative">
          <HeroShowcase label={hero.altMockup} />
        </div>
      </div>
    </section>
  );
}
