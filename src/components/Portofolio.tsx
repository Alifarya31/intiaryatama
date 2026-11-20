import Image from "next/image";
import { ArrowUpRight, Globe, LayoutDashboard, Smartphone } from "lucide-react";
import { site, waLink, type Proyek } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";
import { Reveal, Stagger, StaggerItem } from "./motion";

export default function Portofolio() {
  const { portofolio } = site;
  const ada = portofolio.proyek.length > 0;

  return (
    <section id="portofolio" aria-labelledby="judul-portofolio" className="seksi bg-permukaan">
      <div className="kontainer">
        <SectionHeader
          id="judul-portofolio"
          badge={portofolio.badge}
          judul={portofolio.judul}
          deskripsi={portofolio.deskripsi}
        />

        {ada ? (
          <Stagger as="ul" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portofolio.proyek.map((proyek) => (
              <StaggerItem as="li" key={proyek.nama} className="flex">
                <KartuProyek proyek={proyek} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <PortofolioKosong />
        )}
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

const ikonKategori = [Globe, Smartphone, LayoutDashboard];

/** Ditampilkan selama belum ada proyek asli di data. Tidak memuat proyek fiktif. */
function PortofolioKosong() {
  const { kosong } = site.portofolio;
  return (
    <Reveal className="rounded-kartu border border-garis bg-latar p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-2">
          <h3 className="text-h3 sm:text-[1.375rem] text-teks">{kosong.judul}</h3>
          <p className="mt-3 text-kecil sm:text-isi text-teks-2">{kosong.teks}</p>
          <Tombol
            href={waLink(site.pesanWa.portofolio)}
            eksternal
            ikonKiri="wa"
            varian="sekunder"
            className="mt-7 w-full sm:w-auto"
          >
            {kosong.tombol}
          </Tombol>
        </div>

        {/* Slot kartu proyek (kerangka, bukan proyek nyata) */}
        <ul className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {kosong.kategori.map((k, i) => {
            const Ikon = ikonKategori[i % ikonKategori.length];
            return (
              <li key={k} className="rounded-kartu border border-dashed border-garis-kuat bg-permukaan p-3">
                <div aria-hidden className="aspect-[16/10] rounded-kecil bg-permukaan-2 grid place-items-center text-teks-3">
                  <Ikon size={26} strokeWidth={1.5} />
                </div>
                <p className="mt-3 text-kecil font-semibold text-teks">{k}</p>
                <p className="text-xs text-teks-3">{kosong.labelSlot}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}
