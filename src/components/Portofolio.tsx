import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { KATEGORI_PROYEK, site, type Proyek } from "@/data/site";
import FilterPortofolio from "./FilterPortofolio";
import SectionHeader from "./SectionHeader";

export default function Portofolio() {
  const { portofolio } = site;

  return (
    <section id="portofolio" aria-labelledby="judul-portofolio" className="seksi bg-abu">
      <div className="kontainer">
        <SectionHeader
          id="judul-portofolio"
          nomor={portofolio.nomor}
          badge={portofolio.badge}
          judul={portofolio.judul}
          deskripsi={portofolio.deskripsi}
        />
        <FilterPortofolio
          kategori={KATEGORI_PROYEK}
          labelSemua={portofolio.labelSemua}
          labelFilter={portofolio.labelFilter}
          kartu={portofolio.proyek.map((p) => ({
            id: p.nama.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-kartu border border-garis bg-putih">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-garis">
        <Image
          src={proyek.gambar}
          alt={`Tampilan ${proyek.nama}`}
          fill
          sizes="(min-width: 1024px) 390px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-600 ease-halus group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex-1 p-6">
        <p className="text-sm font-medium text-teks-3">{proyek.label}</p>
        <h3 className="mt-2 text-[1.375rem] leading-snug font-bold tracking-tight text-teks">{proyek.nama}</h3>
        <p className="mt-2 text-teks-2">{proyek.deskripsi}</p>
      </div>
      {proyek.situs && (
        // Label ada di atas gambar (muncul saat hover/fokus; selalu tampil di layar sentuh)
        <div className="absolute inset-x-0 top-0 aspect-[16/10] pointer-events-none">
          <a
            href={proyek.situs}
            target="_blank"
            rel="noopener noreferrer"
            className="label-situs pointer-events-auto absolute left-4 bottom-4 inline-flex items-center gap-1.5 h-10 px-4 rounded-kecil bg-navy text-kecil font-semibold text-white"
          >
            {site.portofolio.labelSitus}
            <span className="sr-only">
              {" "}
              {proyek.nama} {site.labelTabBaru}
            </span>
            <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden />
          </a>
        </div>
      )}
    </article>
  );
}
