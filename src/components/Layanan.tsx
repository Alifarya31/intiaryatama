import Image from "next/image";
import {
  ArrowUpRight,
  Blocks,
  CalendarCheck,
  Code2,
  Globe,
  LayoutDashboard,
  PenTool,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { site, waLink, type IkonLayanan, type Layanan as DataLayanan } from "@/data/site";
import BingkaiBrowser from "./BingkaiBrowser";
import SectionHeader from "./SectionHeader";

const ikonLayanan: Record<IkonLayanan, LucideIcon> = {
  website: Globe,
  mobile: Smartphone,
  software: Code2,
  sistem: LayoutDashboard,
  erp: Blocks,
  booking: CalendarCheck,
  desain: PenTool,
  maintenance: Wrench,
};

const dasarTile = "group/tile relative overflow-hidden rounded-kartu border p-6 lg:p-8";
/** Latar tile kecil, bergantian supaya grid tidak seragam. */
const latarKecil = [
  "border-navy bg-navy text-on-navy",
  "border-abu bg-abu text-teks",
  "border-garis bg-putih text-teks",
  "border-abu bg-abu text-teks",
];

/** Bento: dua tile besar berseberangan, layanan lain mengisi kolom sempit di sampingnya. */
export default function Layanan() {
  const { layanan, layananUtama } = site;
  const digabung = [...layananUtama.sistem.ikon, ...layananUtama.digital.ikon];
  const kecil = layanan.daftar.filter((l) => !digabung.includes(l.ikon));

  return (
    <section id="layanan" aria-labelledby="judul-layanan" className="seksi bg-putih">
      <div className="kontainer">
        <SectionHeader
          id="judul-layanan"
          nomor={layanan.nomor}
          badge={layanan.badge}
          judul={layanan.judul}
          deskripsi={layanan.deskripsi}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 grid-flow-dense gap-4 lg:gap-6">
          <TileSistem />
          {kecil.slice(0, 3).map((l, i) => (
            <TileKecil key={l.judul} layanan={l} latar={latarKecil[i]} />
          ))}
          <TileDigital />
          {kecil.slice(3).map((l, i) => (
            <TileKecil key={l.judul} layanan={l} latar={latarKecil[(i + 3) % 4]} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function TautanKonsultasi({ layanan, gelap }: { layanan: string; gelap?: boolean }) {
  return (
    <a
      href={waLink(site.pesanWa.layanan.replace("{layanan}", layanan))}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 py-2 text-kecil font-semibold underline-offset-4 hover:underline ${
        gelap ? "text-on-navy" : "text-biru"
      }`}
    >
      {site.layananUtama.tombol}
      <span className="sr-only">
        {" "}
        {layanan} {site.labelTabBaru}
      </span>
      <ArrowUpRight
        size={16}
        strokeWidth={1.75}
        aria-hidden
        className="transition-transform duration-400 ease-halus group-hover/tile:translate-x-1"
      />
    </a>
  );
}

function TileKecil({ layanan, latar }: { layanan: DataLayanan; latar: string }) {
  const Ikon = ikonLayanan[layanan.ikon];
  const gelap = latar.includes("bg-navy");
  return (
    <li data-muncul="bergantian" className={`${dasarTile} ${latar} flex flex-col lg:col-span-4`}>
      <Ikon size={24} strokeWidth={1.5} aria-hidden className={gelap ? "text-tint" : "text-biru"} />
      <h3 className="mt-6 text-h3 text-balance">{layanan.judul}</h3>
      <p className={`mt-2 mb-4 text-kecil ${gelap ? "text-on-navy-2" : "text-teks-2"}`}>{layanan.deskripsi}</p>
      <div className="mt-auto">
        <TautanKonsultasi layanan={layanan.judul} gelap={gelap} />
      </div>
    </li>
  );
}

const kelasBesar = `${dasarTile} md:col-span-2 lg:col-span-8 lg:row-span-2 grid grid-cols-1 md:grid-cols-2 gap-8`;

function TileSistem() {
  const { sistem } = site.layananUtama;
  return (
    <li data-muncul="bergantian" className={`${kelasBesar} border-garis bg-putih`}>
      <div className="flex flex-col">
        <Blocks size={28} strokeWidth={1.5} aria-hidden className="text-biru" />
        <h3 className="mt-6 text-[2rem] leading-[1.15] font-bold tracking-[-0.02em] text-teks text-balance">{sistem.judul}</h3>
        <p className="mt-4 text-isi text-teks-2 text-pretty">{sistem.deskripsi}</p>
        <p className="mt-3 mb-6 text-kecil text-teks-2 text-pretty">{sistem.catatan}</p>
        <div className="mt-auto">
          <TautanKonsultasi layanan={sistem.judul} />
        </div>
      </div>

      {/* Diagram mini: lima modul terhubung ke satu dashboard */}
      <div role="group" aria-label={sistem.labelDiagram} className="grid grid-cols-[1fr_2.5rem_1fr] items-stretch">
        <ul className="grid grid-rows-5">
          {sistem.modul.map((m) => (
            <li key={m} className="flex py-1.5">
              <span className="flex min-h-12 w-full items-center rounded-kartu border border-garis bg-abu px-3 text-caption font-semibold text-teks">
                {m}
              </span>
            </li>
          ))}
        </ul>
        {/* Titik tengah lima baris = 10, 30, 50, 70, 90% */}
        <svg aria-hidden viewBox="0 0 40 100" preserveAspectRatio="none" className="h-full w-full fill-none stroke-biru">
          {[10, 30, 50, 70, 90].map((y) => (
            <path key={y} d={`M0 ${y}H20V50H40`} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="self-center rounded-kartu bg-navy p-4 text-on-navy">
          <LayoutDashboard size={24} strokeWidth={1.5} aria-hidden className="text-tint" />
          <p className="mt-4 text-kecil font-semibold">{sistem.pusat.judul}</p>
          <p className="mt-1 text-caption text-on-navy-2">{sistem.pusat.deskripsi}</p>
        </div>
      </div>
    </li>
  );
}

function TileDigital() {
  const { digital } = site.layananUtama;
  return (
    <li data-muncul="bergantian" className={`${kelasBesar} border-tint bg-tint`}>
      <div className="flex flex-col">
        <Globe size={28} strokeWidth={1.5} aria-hidden className="text-biru" />
        <h3 className="mt-6 text-[2rem] leading-[1.15] font-bold tracking-[-0.02em] text-teks text-balance">{digital.judul}</h3>
        <p className="mt-4 mb-6 text-isi text-teks-2 text-pretty">{digital.deskripsi}</p>
        <div className="mt-auto">
          <TautanKonsultasi layanan={digital.judul} />
        </div>
      </div>

      <div className="relative min-h-64">
        <div className="absolute left-0 top-4 w-[130%]">
          <BingkaiBrowser>
            <Image
              src={digital.gambarWeb.src}
              alt={digital.gambarWeb.alt}
              fill
              sizes="(min-width: 768px) 460px, 120vw"
              className="object-cover object-top"
            />
          </BingkaiBrowser>
        </div>
        <div className="absolute -bottom-16 left-6 w-32 lg:-left-6 lg:-bottom-24 lg:w-44 rounded-3xl bg-navy p-1.5">
          <div className="relative aspect-[402/802] overflow-hidden rounded-[1.1rem]">
            <Image src={digital.gambarHp.src} alt={digital.gambarHp.alt} fill sizes="176px" className="object-cover object-top" />
          </div>
        </div>
      </div>
    </li>
  );
}
