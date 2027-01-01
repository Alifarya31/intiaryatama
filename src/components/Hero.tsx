import { Fragment } from "react";
import Image from "next/image";
import { site, waLink } from "@/data/site";
import { SkripBaris } from "./GerakanMasuk";
import Tombol from "./Tombol";

export default function Hero() {
  const { hero } = site;

  return (
    <section
      id="beranda"
      aria-labelledby="judul-hero"
      className="overflow-x-clip bg-putih pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40"
    >
      <div className="kontainer grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 xl:gap-16">
        {/* Rata atas: teks tidak bergeser selama sisa halaman masih dimuat */}
        <div>
          <p className="hero-teks [--tunda:0ms] mb-4 text-sm font-semibold tracking-[0.16em] text-biru">{hero.label}</p>
          <h1 id="judul-hero" data-baris className="text-display md:max-lg:text-[2.5rem] text-teks text-balance">
            {/* Tiap kata di dalam mask; skrip mengelompokkannya per baris sesuai lebar layar */}
            {hero.judul.split(" ").map((kata, i) => (
              <Fragment key={i}>
                <span className="relative inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.04em] -mr-[0.04em]">
                  <span className="inline-block">{kata}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <SkripBaris />
          <p className="hero-teks mt-6 max-w-xl text-lead text-teks-2 text-pretty">{hero.deskripsi}</p>
          <div className="hero-teks [--tunda:480ms] mt-9 flex flex-col sm:flex-row gap-3">
            <Tombol href={waLink(site.pesanWa.umum)} wa>
              {site.tombolKonsultasi}
            </Tombol>
            <Tombol href="#portofolio" varian="sekunder">
              {hero.tombolKedua}
            </Tombol>
          </div>
        </div>
        <Mockup />
      </div>
    </section>
  );
}

/**
 * Screenshot asli proyek dalam frame laptop dan HP. Semua geraknya CSS (globals.css):
 * parallax di pembungkus luar, animasi masuk di pembungkus dalam.
 */
function Mockup() {
  const { laptop, hp } = site.hero.mockup;
  return (
    <div className="mockup relative self-center mx-auto w-full max-w-2xl pb-8 sm:pb-10">
      <div className="parallax">
        <div className="hero-mockup">
          <div className="rounded-t-xl bg-navy p-2 sm:p-2.5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-kecil bg-abu">
              <Image
                src={laptop.src}
                alt={laptop.alt}
                width={1440}
                height={1840}
                preload
                fetchPriority="high"
                sizes="(min-width: 1280px) 550px, (min-width: 1024px) 44vw, (min-width: 768px) 650px, calc(100vw - 56px)"
                className="layar-bergulir w-full h-auto"
              />
            </div>
          </div>
          <div aria-hidden className="-mx-2 sm:-mx-3 h-2.5 sm:h-3 rounded-b-xl bg-garis-kuat" />
        </div>
      </div>

      <div className="parallax [--jarak:24px] absolute bottom-0 right-3 sm:right-6 w-[25%]">
        <div className="hero-mockup [--tunda:220ms] rounded-2xl sm:rounded-3xl bg-navy p-1 sm:p-1.5 ring-2 ring-white">
          <div className="relative aspect-[402/802] overflow-hidden rounded-xl sm:rounded-[1.1rem] bg-abu">
            <Image src={hp.src} alt={hp.alt} fill sizes="160px" className="object-cover object-top" />
          </div>
        </div>
      </div>
    </div>
  );
}
