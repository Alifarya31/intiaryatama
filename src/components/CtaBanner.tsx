import { site, waLink } from "@/data/site";
import Tombol from "./Tombol";

/** Ajakan penutup: satu kalimat dan satu tombol di blok navy. */
export default function CtaBanner() {
  const { ctaBanner } = site;

  return (
    <section aria-labelledby="judul-cta" className="relative isolate overflow-hidden bg-navy py-16 md:py-20">
      <div aria-hidden className="jeda-luar-layar absolute inset-0 -z-10 overflow-hidden">
        <div className="pola-grid absolute -inset-12" />
      </div>
      <div data-muncul className="kontainer flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <h2 id="judul-cta" className="max-w-2xl text-h2 text-on-navy text-balance">
          {ctaBanner.judul}
        </h2>
        <Tombol href={waLink(site.pesanWa.umum)} wa varian="terang" className="w-full sm:w-auto sm:self-start lg:self-center">
          {ctaBanner.tombol}
        </Tombol>
      </div>
    </section>
  );
}
