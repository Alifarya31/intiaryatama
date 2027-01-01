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
const kelasJudulBesar = "text-[2rem] leading-[1.15] font-bold tracking-[-0.02em] text-teks text-balance";
/** Latar tile kecil, bergantian supaya grid tidak seragam. */
const latarKecil = [
  "border-navy bg-navy text-on-navy",
  "border-abu bg-abu text-teks",
  "border-garis bg-putih text-teks",
  "border-abu bg-abu text-teks",
];

/** Bento: sistem bisnis selebar grid, lalu tile digital dengan layanan lain di sekitarnya. */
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
          {kecil.slice(0, 1).map((l) => (
            <TileKecil key={l.judul} layanan={l} latar={latarKecil[0]} />
          ))}
          <TileDigital />
          {kecil.slice(1).map((l, i) => (
            <TileKecil key={l.judul} layanan={l} latar={latarKecil[(i + 1) % 4]} />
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
    <li data-muncul="bergantian" className={`${dasarTile} ${latar} flex flex-col md:last:odd:col-span-2 lg:col-span-4 lg:last:odd:col-span-4`}>
      <Ikon size={24} strokeWidth={1.5} aria-hidden className={gelap ? "text-tint" : "text-biru"} />
      <h3 className="mt-6 text-h3 text-balance">{layanan.judul}</h3>
      <p className={`mt-2 mb-4 text-kecil ${gelap ? "text-on-navy-2" : "text-teks-2"}`}>{layanan.deskripsi}</p>
      <div className="mt-auto">
        <TautanKonsultasi layanan={layanan.judul} gelap={gelap} />
      </div>
    </li>
  );
}

/** Selebar grid: judul & ajakan di atas, daftar modul di bawahnya. */
function TileSistem() {
  const { sistem } = site.layananUtama;
  const utama = site.layanan.daftar.find((l) => sistem.ikon.includes(l.ikon))!;
  return (
    <li data-muncul="bergantian" className={`${dasarTile} md:col-span-2 lg:col-span-12 border-garis bg-putih`}>
      <Blocks size={28} strokeWidth={1.5} aria-hidden className="text-biru" />
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-4 lg:items-end">
        <div className="lg:col-span-8">
          <h3 className={kelasJudulBesar}>{utama.judul}</h3>
          <p className="mt-4 text-isi text-teks-2 text-pretty">{utama.deskripsi}</p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p className="text-kecil text-teks-2 text-pretty">{sistem.catatan}</p>
          <TautanKonsultasi layanan={utama.judul} />
        </div>
      </div>

      <ul aria-label={sistem.labelModul} className="mt-6 lg:mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
        {sistem.modul.map((m) => (
          <li key={m.singkatan} className="rounded-kartu border border-garis bg-abu p-4">
            <p className="flex flex-wrap items-baseline gap-x-2.5">
              <strong className="text-isi font-bold text-biru">{m.singkatan}</strong>
              <span className="text-caption font-medium text-teks">{m.nama}</span>
            </p>
            <p className="mt-1 text-caption text-teks-2 text-pretty">{m.deskripsi}</p>
          </li>
        ))}
      </ul>
    </li>
  );
}

function TileDigital() {
  const { digital } = site.layananUtama;
  return (
    <li data-muncul="bergantian" className={`${dasarTile} md:col-span-2 lg:col-span-8 lg:row-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 border-tint bg-tint`}>
      <div className="flex flex-col">
        <Globe size={28} strokeWidth={1.5} aria-hidden className="text-biru" />
        <h3 className={`mt-6 ${kelasJudulBesar}`}>{digital.judul}</h3>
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
