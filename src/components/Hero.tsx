import { Fragment } from "react";
import Image from "next/image";
import { Award, PackageMinus } from "lucide-react";
import { site, waLink } from "@/data/site";
import { SkripBaris } from "./GerakanMasuk";
import SlantAccent from "./SlantAccent";
import Tombol from "./Tombol";

export default function Hero() {
  const { hero } = site;
  const kata = [
    ...hero.judul.split(" ").map((teks) => ({ teks, aksen: false })),
    ...hero.judulAksen.split(" ").map((teks) => ({ teks, aksen: true })),
  ];

  return (
    <section
      id="beranda"
      aria-labelledby="judul-hero"
      className="relative isolate overflow-x-clip bg-putih pt-32 pb-16 md:pt-36 md:pb-24 lg:pt-40"
    >
      <div aria-hidden className="grid-titik absolute inset-0 -z-20" />
      <div className="kontainer grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="hero-teks [--tunda:0ms] mb-6 text-caption font-semibold tracking-[0.16em] text-biru">{hero.label}</p>
          <h1 id="judul-hero" data-baris className="text-display text-teks text-balance">
            {/* Tiap kata di dalam mask; skrip mengelompokkannya per baris sesuai lebar layar */}
            {kata.map((k, i) => (
              <Fragment key={i}>
                <span className="relative inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em] pr-[0.04em] -mr-[0.04em]">
                  <span className={`inline-block ${k.aksen ? "text-biru" : ""}`}>{k.teks}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <SkripBaris />
          <p className="hero-teks mt-6 max-w-xl text-isi text-teks-2 text-pretty">{hero.deskripsi}</p>
          <div className="hero-teks [--tunda:480ms] mt-8 flex flex-col sm:flex-row gap-3">
            <Tombol href={waLink(site.pesanWa.umum)} wa>
              {site.tombolKonsultasi}
            </Tombol>
            <Tombol href="#portofolio" varian="sekunder">
              {hero.tombolKedua}
            </Tombol>
          </div>
          <p className="hero-teks [--tunda:560ms] mt-8 text-kecil text-teks-2">{hero.tepercaya.join(" · ")}</p>
        </div>
        <Mockup />
      </div>
    </section>
  );
}

const ikonFitur = { stok: PackageMinus, sertifikat: Award };

/**
 * Laptop + HP saling tumpang dengan dua kartu fitur. Semua geraknya CSS (globals.css):
 * parallax di pembungkus luar, animasi masuk di pembungkus dalam.
 */
function Mockup() {
  const { mockup, kartuFitur } = site.hero;
  const { laptop, hp } = mockup;
  return (
    <div className="mockup relative mx-auto w-full max-w-xl lg:max-w-none self-center pb-24 md:pb-36 lg:pb-32 lg:col-span-5 xl:-mr-8 xl:w-auto">
      <SlantAccent className="-z-10 -top-16 right-0 h-[118%] text-tint" />
      <div className="parallax">
        <div className="hero-mockup">
          <div className="rounded-t-xl bg-navy p-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-abu">
              <Image
                src={laptop.src}
                alt={laptop.alt}
                width={1440}
                height={1840}
                preload
                fetchPriority="high"
                sizes="(min-width: 1280px) 490px, (min-width: 1024px) 380px, (min-width: 640px) 560px, calc(100vw - 56px)"
                className="layar-bergulir w-full h-auto"
              />
            </div>
          </div>
          <div aria-hidden className="-mx-2 h-2.5 rounded-b-xl bg-garis-kuat" />
        </div>
      </div>

      <div className="parallax [--jarak:24px] absolute bottom-0 right-4 w-[31%]">
        <div className="hero-mockup [--tunda:220ms] rounded-3xl bg-navy p-1.5 ring-2 ring-white">
          <div className="relative aspect-[402/802] overflow-hidden rounded-[1.1rem] bg-abu">
            <Image src={hp.src} alt={hp.alt} fill sizes="180px" className="object-cover object-top" />
          </div>
        </div>
      </div>

      <ul className="absolute left-0 bottom-0 md:bottom-8 flex w-[62%] flex-col items-start gap-3">
        {kartuFitur.map((k, i) => {
          const Ikon = ikonFitur[k.ikon];
          return (
            <li
              key={k.judul}
              className={`hero-teks flex items-center gap-3 rounded-kartu border border-garis bg-putih p-3 pr-4 shadow-halus ${
                i === 0 ? "[--tunda:640ms] lg:-ml-4" : "[--tunda:740ms] ml-4 md:ml-8"
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-tint text-biru">
                <Ikon size={18} strokeWidth={1.75} aria-hidden />
              </span>
              <span className="text-caption leading-snug">
                <span className="block font-semibold text-teks">{k.judul}</span>
                <span className="block text-teks-2">{k.teks}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
