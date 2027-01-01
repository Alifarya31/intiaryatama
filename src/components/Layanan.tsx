import Image from "next/image";
import {
  ArrowUpRight,
  CalendarCheck,
  Code2,
  Globe,
  IdCard,
  Layers,
  LayoutTemplate,
  PenTool,
  ReceiptText,
  Smartphone,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { site, waLink, type IkonLayanan, type Layanan as DataLayanan, type SistemBisnis } from "@/data/site";
import BingkaiBrowser from "./BingkaiBrowser";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";

const ikonLayanan: Record<IkonLayanan, LucideIcon> = {
  website: Globe,
  mobile: Smartphone,
  software: Code2,
  booking: CalendarCheck,
  desain: PenTool,
  maintenance: Wrench,
};

const ikonSistem: Record<SistemBisnis["singkatan"], LucideIcon> = {
  ERP: Layers,
  CRM: Users,
  HRM: IdCard,
  SCM: Truck,
  POS: ReceiptText,
  CMS: LayoutTemplate,
};

const dasarTile = "group/tile relative overflow-hidden rounded-kartu border p-6 lg:p-8";
const kelasJudulBesar = "text-[2rem] leading-[1.15] font-bold tracking-[-0.02em] text-teks text-balance";
/** Latar tile kecil, bergantian supaya grid tidak seragam. */
const latarKecil = [
  "border-navy bg-navy text-on-navy",
  "border-garis bg-putih text-teks",
  "border-abu bg-abu text-teks",
];

/** Enam kartu sistem bisnis, lalu bento: tile digital dengan layanan lain di sekitarnya. */
export default function Layanan() {
  const { layanan, layananUtama } = site;
  const kecil = layanan.daftar.filter((l) => !layananUtama.digital.ikon.includes(l.ikon));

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

        <SistemEnterprise />

        <ul className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 grid-flow-dense gap-4 lg:gap-6">
          {/* Desktop: dua tile bertumpuk di samping tile digital, sisanya dua tile setengah lebar */}
          {kecil.slice(0, 1).map((l) => (
            <TileKecil key={l.judul} layanan={l} latar={latarKecil[0]} lebar="lg:col-span-4" />
          ))}
          <TileDigital />
          {kecil.slice(1).map((l, i) => (
            <TileKecil
              key={l.judul}
              layanan={l}
              latar={latarKecil[(i + 1) % latarKecil.length]}
              lebar={i === 0 ? "lg:col-span-4" : "lg:col-span-6"}
            />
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

function TileKecil({ layanan, latar, lebar }: { layanan: DataLayanan; latar: string; lebar: string }) {
  const Ikon = ikonLayanan[layanan.ikon];
  const gelap = latar.includes("bg-navy");
  return (
    <li data-muncul="bergantian" className={`${dasarTile} ${latar} ${lebar} flex flex-col`}>
      <Ikon size={24} strokeWidth={1.5} aria-hidden className={gelap ? "text-tint" : "text-biru"} />
      <h3 className="mt-6 text-h3 text-balance">{layanan.judul}</h3>
      <p className={`mt-2 mb-4 text-kecil ${gelap ? "text-on-navy-2" : "text-teks-2"}`}>{layanan.deskripsi}</p>
      <div className="mt-auto">
        <TautanKonsultasi layanan={layanan.judul} gelap={gelap} />
      </div>
    </li>
  );
}

/** Kelompok layanan setara: judul, enam kartu, lalu satu ajakan konsultasi. */
function SistemEnterprise() {
  const { enterprise } = site.layanan;
  return (
    <div>
      <div data-muncul className="max-w-3xl">
        <h3 className={kelasJudulBesar}>{enterprise.judul}</h3>
        <p className="mt-4 max-w-2xl text-isi text-teks-2 text-pretty">{enterprise.deskripsi}</p>
      </div>

      <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {enterprise.daftar.map((s) => {
          const Ikon = ikonSistem[s.singkatan];
          return (
            <li key={s.singkatan} data-muncul="bergantian" className={`${dasarTile} border-garis bg-putih`}>
              <Ikon size={24} strokeWidth={1.5} aria-hidden className="text-biru" />
              <h4 className="mt-6">
                <span className="block text-h3 text-teks">{s.singkatan}</span>{" "}
                <span className="mt-1 block text-kecil font-semibold text-biru">{s.nama}</span>
              </h4>
              <p className="mt-3 text-kecil text-teks-2 text-pretty">{s.deskripsi}</p>
            </li>
          );
        })}
      </ul>

      <div data-muncul className="mt-8">
        <Tombol
          href={waLink(site.pesanWa.layanan.replace("{layanan}", enterprise.judul))}
          wa
          className="w-full sm:w-auto max-sm:h-auto max-sm:py-3 max-sm:text-center max-sm:text-balance max-sm:whitespace-normal"
        >
          {enterprise.tombol}
        </Tombol>
      </div>
    </div>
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
