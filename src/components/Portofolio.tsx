import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { KATEGORI_PROYEK, site, type Proyek } from "@/data/site";
import BingkaiBrowser from "./BingkaiBrowser";
import FilterPortofolio from "./FilterPortofolio";
import SectionHeader from "./SectionHeader";

/** Editorial: satu proyek unggulan, proyek besar zig-zag, sisanya grid 3 kolom. */
export default function Portofolio() {
  const { portofolio } = site;
  const besar = portofolio.proyek.filter((p) => p.tampilan === "besar");

  return (
    <section id="portofolio" aria-labelledby="judul-portofolio" className="seksi bg-abu">
      <div className="kontainer">
        <SectionHeader
          id="judul-portofolio"
          nomor={portofolio.nomor}
          badge={portofolio.badge}
          judul={portofolio.judul}
          deskripsi={portofolio.deskripsi}
          className="mb-8"
          belah
        />
        <FilterPortofolio
          kategori={KATEGORI_PROYEK}
          labelSemua={portofolio.labelSemua}
          labelFilter={portofolio.labelFilter}
          kartu={portofolio.proyek.map((p) => ({
            id: p.nama.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            kategori: p.kategori,
            lebar: Boolean(p.tampilan),
            isi:
              p.tampilan === "unggulan" ? (
                <ProyekUnggulan proyek={p} />
              ) : p.tampilan === "besar" ? (
                <ProyekBesar proyek={p} balik={besar.indexOf(p) % 2 === 0} />
              ) : (
                <KartuProyek proyek={p} />
              ),
          }))}
        />
      </div>
    </section>
  );
}

const kelasGambar = "object-cover object-top transition-transform duration-600 ease-halus group-hover:scale-[1.03]";
const kelasJudul = "text-teks transition-colors duration-250 group-hover:text-biru";

function ProyekUnggulan({ proyek }: { proyek: Proyek }) {
  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-kartu border border-garis bg-putih">
      <div className="p-4 md:p-8 lg:col-span-8 lg:pr-4">
        <BingkaiBrowser>
          <Gambar proyek={proyek} sizes="(min-width: 1280px) 750px, (min-width: 1024px) 62vw, 92vw" />
        </BingkaiBrowser>
      </div>
      <div className="flex flex-col px-6 pb-8 md:px-8 lg:col-span-4 lg:py-8 lg:pl-4">
        <p className="text-caption font-semibold text-biru">{proyek.label}</p>
        <h3 className={`mt-3 text-h2 ${kelasJudul}`}>{proyek.nama}</h3>
        <p className="mt-6 text-kecil font-semibold text-teks">{site.portofolio.labelSolusi}</p>
        <ul className="mt-3 space-y-3">
          {proyek.solusi?.map((s) => (
            <li key={s} className="flex gap-3 text-kecil text-teks-2">
              <Check size={18} strokeWidth={2} aria-hidden className="mt-0.5 shrink-0 text-biru" />
              {s}
            </li>
          ))}
        </ul>
        <Chip daftar={proyek.teknologi} />
        <div className="mt-auto">
          <TautanSitus proyek={proyek} />
        </div>
      </div>
    </article>
  );
}

/** Gambar besar dan teks bersebelahan; `balik` = gambar di kanan. */
function ProyekBesar({ proyek, balik }: { proyek: Proyek; balik: boolean }) {
  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 py-8 lg:py-12">
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-kartu border border-garis lg:col-span-7 ${
          balik ? "lg:order-2" : ""
        }`}
      >
        <Gambar proyek={proyek} sizes="(min-width: 1280px) 690px, (min-width: 1024px) 57vw, 92vw" />
      </div>
      <div className={`lg:col-span-5 ${balik ? "lg:pr-8" : "lg:pl-8"}`}>
        <p className="text-caption font-semibold text-biru">{proyek.label}</p>
        <h3 className={`mt-3 text-h2 ${kelasJudul}`}>{proyek.nama}</h3>
        <p className="mt-4 text-isi text-teks-2 text-pretty">{proyek.deskripsi}</p>
        <Chip daftar={proyek.teknologi} />
        <TautanSitus proyek={proyek} />
      </div>
    </article>
  );
}

function KartuProyek({ proyek }: { proyek: Proyek }) {
  return (
    <article className="kartu-kecil group flex h-full flex-col overflow-hidden rounded-kartu border border-garis bg-putih">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Gambar proyek={proyek} sizes="auto, (min-width: 1280px) 384px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw" />
      </div>
      <div className="flex grow flex-col p-6">
        <p className="text-caption font-semibold text-biru">{proyek.label}</p>
        <h3 className={`mt-2 text-h3 ${kelasJudul}`}>{proyek.nama}</h3>
        {proyek.klien && (
          <p className="mt-1 text-caption text-teks-2">
            {site.portofolio.labelKlien} {proyek.klien}
          </p>
        )}
        <p className="mt-2 text-kecil text-teks-2">{proyek.deskripsi}</p>
        <div className="mt-auto">
          <Chip daftar={proyek.teknologi} />
          <TautanSitus proyek={proyek} />
        </div>
      </div>
    </article>
  );
}

function Gambar({ proyek, sizes }: { proyek: Proyek; sizes: string }) {
  return <Image src={proyek.gambar} alt={`Tampilan ${proyek.nama}`} fill sizes={sizes} className={kelasGambar} />;
}

function Chip({ daftar }: { daftar?: string[] }): ReactNode {
  if (!daftar?.length) return null;
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {daftar.map((t) => (
        <li key={t} className="rounded-full bg-tint px-3 py-1 text-caption font-medium text-teks">
          {t}
        </li>
      ))}
    </ul>
  );
}

function TautanSitus({ proyek }: { proyek: Proyek }) {
  if (!proyek.situs) return null;
  return (
    <a
      href={proyek.situs}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-1.5 py-2 text-kecil font-semibold text-biru underline-offset-4 hover:underline"
    >
      {site.portofolio.labelSitus}
      <span className="sr-only">
        {" "}
        {proyek.nama} {site.labelTabBaru}
      </span>
      <ArrowUpRight
        size={16}
        strokeWidth={1.75}
        aria-hidden
        className="transition-transform duration-400 ease-halus group-hover:translate-x-1"
      />
    </a>
  );
}
