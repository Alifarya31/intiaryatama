import Image from "next/image";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { site, waLink, type Proyek } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";
import { Reveal, Stagger, StaggerItem } from "./motion";

export default function Portofolio() {
  const { portofolio } = site;

  // Belum ada proyek asli → panel ajakan yang ringkas (bukan grid kosong)
  if (portofolio.proyek.length === 0) return <PortofolioKosong />;

  return (
    <section id="portofolio" aria-labelledby="judul-portofolio" className="seksi bg-permukaan">
      <div className="kontainer">
        <SectionHeader
          id="judul-portofolio"
          rata="split"
          badge={portofolio.badge}
          judul={portofolio.judul}
          deskripsi={portofolio.deskripsi}
        />
        <Stagger as="ul" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portofolio.proyek.map((proyek) => (
            <StaggerItem as="li" key={proyek.nama} className="flex">
              <KartuProyek proyek={proyek} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function KartuProyek({ proyek }: { proyek: Proyek }) {
  const { portofolio } = site;
  return (
    <article className="group flex flex-col w-full overflow-hidden rounded-kartu border border-garis bg-permukaan shadow-kartu transition-[border-color,box-shadow] duration-200 hover:border-garis-kuat hover:shadow-angkat">
      <div className="relative aspect-[16/10] overflow-hidden bg-permukaan-2 border-b border-garis">
        <Image
          src={proyek.gambar}
          alt={`Tampilan ${proyek.nama}`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col flex-1 p-6">
        <p className="text-label uppercase tracking-[0.1em] text-tautan">{proyek.kategori}</p>
        <h3 className="mt-2 text-h3 text-teks">{proyek.nama}</h3>
        <p className="mt-2 text-kecil text-teks-2">{proyek.deskripsi}</p>
        <p className="sr-only">{portofolio.labelTeknologi}:</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {proyek.teknologi.map((t) => (
            <li key={t} className="rounded-pil border border-garis bg-permukaan-2 px-2.5 py-1 text-xs font-medium text-teks-2">
              {t}
            </li>
          ))}
        </ul>
        {proyek.tautan && (
          <a
            href={proyek.tautan}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto pt-6 inline-flex items-center gap-1.5 self-start text-kecil font-semibold text-tautan hover:underline underline-offset-4"
          >
            {portofolio.labelLihat}
            <span className="sr-only">: {proyek.nama}</span>
            <ArrowUpRight size={16} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}

/** Ditampilkan selama belum ada proyek asli di data. Tidak memuat proyek fiktif. */
function PortofolioKosong() {
  const { badge, kosong } = site.portofolio;
  return (
    <section id="portofolio" aria-labelledby="judul-portofolio" className="bg-permukaan py-16 md:py-20">
      <div className="kontainer">
        <Reveal className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 rounded-kartu border border-garis bg-latar p-6 sm:p-8 lg:px-12 lg:py-10">
          <span className="hidden md:grid place-items-center size-14 shrink-0 rounded-kartu bg-navy text-white">
            <FolderOpen size={26} strokeWidth={1.75} aria-hidden />
          </span>
          <div className="flex-1">
            <p className="text-label uppercase tracking-[0.12em] text-tautan">{badge}</p>
            <h2 id="judul-portofolio" className="mt-2 text-h3 sm:text-[1.5rem] sm:leading-tight text-teks text-balance">
              {kosong.judul}
            </h2>
            <p className="mt-2 text-kecil sm:text-isi text-teks-2 max-w-2xl">{kosong.teks}</p>
          </div>
          <Tombol
            href={waLink(site.pesanWa.portofolio)}
            eksternal
            ikonKiri="wa"
            ukuran="lg"
            className="w-full md:w-auto shrink-0"
          >
            {kosong.tombol}
          </Tombol>
        </Reveal>
      </div>
    </section>
  );
}
