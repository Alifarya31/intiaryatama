import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Video, type LucideIcon } from "lucide-react";
import { site, waLink } from "@/data/site";
import SectionHeader from "./SectionHeader";

// Dipisah ke berkas JS sendiri; HTML-nya tetap dirender di server
const FormulirKontak = dynamic(() => import("./FormulirKontak"));

const kelasTautan = "font-semibold text-teks underline-offset-4 hover:text-biru hover:underline";

function BarisInfo({ ikon: Ikon, label, children }: { ikon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 py-5">
      <Ikon size={20} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0 text-biru" />
      <div className="min-w-0">
        <p className="text-sm text-teks-3">{label}</p>
        <div className="mt-0.5 text-teks">{children}</div>
      </div>
    </li>
  );
}

export default function Kontak() {
  const { kontak, kontakSection } = site;
  const { formulir } = kontakSection;
  const [emailNama, emailDomain] = kontak.email.split("@");

  return (
    <section id="kontak" aria-labelledby="judul-kontak" className="seksi bg-putih">
      <div className="kontainer grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            id="judul-kontak"
            nomor={kontakSection.nomor}
            badge={kontakSection.badge}
            judul={kontakSection.judul}
            deskripsi={kontakSection.deskripsi}
            className=""
          />
          <p className="mt-8 flex items-center gap-3 font-semibold text-teks">
            <Clock size={20} strokeWidth={1.5} aria-hidden className="shrink-0 text-biru" />
            {kontak.janjiBalas}
          </p>
          <ul className="mt-6 border-y border-garis divide-y divide-garis">
            <BarisInfo ikon={Phone} label={kontakSection.labelWhatsapp}>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${kelasTautan} inline-flex items-center gap-1`}>
                {kontak.whatsappTampil}
                <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden />
                <span className="sr-only">{site.labelTabBaru}</span>
              </a>
            </BarisInfo>
            <BarisInfo ikon={Mail} label={kontakSection.labelEmail}>
              <a href={`mailto:${kontak.email}`} className={`${kelasTautan} break-words`}>
                {/* Bila tidak muat, email patah sebelum "@", bukan di tengah kata */}
                {emailNama}
                <wbr />@{emailDomain}
              </a>
            </BarisInfo>
            <BarisInfo ikon={MapPin} label={kontakSection.labelKantor}>
              {kontak.alamat}
            </BarisInfo>
            <BarisInfo ikon={Video} label={kontakSection.labelPertemuan}>
              <p className="text-kecil text-teks-2">{kontak.opsiPertemuan}</p>
            </BarisInfo>
          </ul>
        </div>

        <div data-muncul className="lg:col-span-7 min-w-0 rounded-kartu border border-garis p-5 sm:p-8 lg:p-10">
          <h3 className="text-[1.375rem] leading-snug font-bold tracking-tight text-teks">{formulir.judul}</h3>
          <p className="mt-2 text-teks-2">{formulir.deskripsi}</p>

          <FormulirKontak />
        </div>
      </div>
    </section>
  );
}
