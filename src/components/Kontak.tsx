import dynamic from "next/dynamic";
import { site, waLink } from "@/data/site";
import JudulSection from "./JudulSection";
import Tombol from "./Tombol";

// Dipisah ke berkas JS sendiri; HTML-nya tetap dirender di server
const FormulirKontak = dynamic(() => import("./FormulirKontak"));

export default function Kontak() {
  const { kontak, kontakSection } = site;

  return (
    <section id="kontak" aria-labelledby="judul-kontak" className="seksi bg-putih">
      <div className="kontainer grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        <div>
          <JudulSection id="judul-kontak">{kontakSection.judul}</JudulSection>
          <p className="mt-4 max-w-xl text-isi text-teks-2">{kontakSection.deskripsi}</p>
          <div className="mt-8 flex flex-col items-start gap-4 max-sm:items-stretch">
            <Tombol href={waLink(site.pesanWa.umum)} wa className="h-14 px-8">
              {kontakSection.tombolWhatsapp}
            </Tombol>
            <Tombol href={`mailto:${kontak.email}`} varian="sekunder" className="h-14 px-8">
              {kontakSection.tombolEmail}
            </Tombol>
          </div>
        </div>
        <div className="kartu p-6 lg:p-8">
          <h3 className="text-h3 text-teks">{kontakSection.formulir.judul}</h3>
          <FormulirKontak />
        </div>
      </div>
    </section>
  );
}
