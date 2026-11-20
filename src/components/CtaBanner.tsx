import { site, waLink } from "@/data/site";
import Tombol from "./Tombol";
import { Reveal } from "./motion";

/** Ajakan konsultasi di antara section (latar navy). */
export default function CtaBanner() {
  const { ctaBanner } = site;

  return (
    <section aria-labelledby="judul-cta" className="bg-permukaan pb-18 md:pb-24 lg:pb-28">
      <div className="kontainer">
        <Reveal className="relative isolate overflow-hidden rounded-kartu bg-navy px-6 py-12 sm:px-10 md:py-14 lg:px-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -z-10 -right-24 -top-24 size-80 rounded-pil border border-on-navy/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -z-10 -right-8 -top-8 size-48 rounded-pil border border-on-navy/10"
          />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 id="judul-cta" className="text-h2 text-on-navy text-balance">
                {ctaBanner.judul}
              </h2>
              <p className="mt-4 text-lead text-on-navy-2 text-pretty">{ctaBanner.deskripsi}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Tombol href={waLink(site.pesanWa.umum)} eksternal varian="wa" ukuran="lg" ikonKiri="wa">
                {ctaBanner.tombolUtama}
              </Tombol>
              <Tombol href="#kontak" varian="garis-terang" ukuran="lg">
                {ctaBanner.tombolKedua}
              </Tombol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
