import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { KATEGORI_PROYEK, site, type Proyek } from "@/data/site";
import FilterPortofolio from "./FilterPortofolio";
import JudulSection from "./JudulSection";

export default function Portofolio() {
  const { portofolio } = site;

  return (
    <section id="portofolio" aria-labelledby="judul-portofolio" className="seksi bg-putih">
      <div className="kontainer">
        <JudulSection id="judul-portofolio">{portofolio.judul}</JudulSection>
        <FilterPortofolio
          kategori={KATEGORI_PROYEK}
          labelSemua={portofolio.labelSemua}
          labelFilter={portofolio.labelFilter}
          jumlahAwal={portofolio.jumlahAwal}
          tombolSemua={portofolio.tombolSemua}
          tombolRingkas={portofolio.tombolRingkas}
          kartu={portofolio.proyek.map((p) => ({
            id: p.nama,
            kategori: p.kategori,
            isi: <KartuProyek proyek={p} />,
          }))}
        />
      </div>
    </section>
  );
}

function KartuProyek({ proyek }: { proyek: Proyek }) {
  return (
    <article className="kartu flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] border-b border-garis bg-abu">
        <Image
          src={proyek.gambar}
          alt={`Tampilan ${proyek.nama}`}
          fill
          sizes="(min-width: 1280px) 588px, (min-width: 768px) 46vw, 92vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex grow flex-col items-start p-6">
        <p className="text-kecil text-teks-2">{proyek.label}</p>
        <h3 className="mt-1 text-h3 text-teks">{proyek.nama}</h3>
        <p className="mt-2 text-isi text-teks-2 text-pretty">{proyek.deskripsi}</p>
        {proyek.situs && (
          <a
            href={proyek.situs}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 py-1 text-isi font-semibold text-biru underline-offset-4 hover:underline"
          >
            {site.portofolio.labelSitus}
            <span className="sr-only">
              {" "}
              {proyek.nama} {site.labelTabBaru}
            </span>
            <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
