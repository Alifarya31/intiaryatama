import Image from "next/image";
import { site, waLink } from "@/data/site";
import BingkaiBrowser from "./BingkaiBrowser";
import Tombol from "./Tombol";

export default function Hero() {
  const { hero } = site;

  return (
    <section id="beranda" aria-labelledby="judul-hero" className="bg-putih pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="kontainer grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] xl:grid-cols-2 items-center gap-12">
        <div>
          <p className="text-kecil font-semibold text-biru">{hero.label}</p>
          <h1 id="judul-hero" className="mt-4 text-display text-teks text-balance">
            {hero.judul}
          </h1>
          <p className="mt-6 max-w-xl text-isi text-teks-2 text-pretty">{hero.deskripsi}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Tombol href={waLink(site.pesanWa.umum)} wa>
              {site.tombolKonsultasi}
            </Tombol>
            <Tombol href="#portofolio" varian="sekunder">
              {hero.tombolKedua}
            </Tombol>
          </div>
        </div>
        <BingkaiBrowser>
          <Image
            src={hero.gambar.src}
            alt={hero.gambar.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1280px) 576px, (min-width: 1024px) 44vw, 92vw"
            className="object-cover object-top"
          />
        </BingkaiBrowser>
      </div>
    </section>
  );
}
