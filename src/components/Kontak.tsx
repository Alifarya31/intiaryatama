import dynamic from "next/dynamic";
import { Check, Mail } from "lucide-react";
import { site, waLink } from "@/data/site";
import { LabelSection } from "./SectionHeader";
import SlantAccent from "./SlantAccent";
import Tombol from "./Tombol";

// Dipisah ke berkas JS sendiri; HTML-nya tetap dirender di server
const FormulirKontak = dynamic(() => import("./FormulirKontak"));

const kelasTautan = "font-semibold text-on-navy underline-offset-4 hover:underline";

/** Blok navy penutup: ajakan dan kontak langsung di kiri, formulir di kartu putih di kanan. */
export default function Kontak() {
  const { kontak, kontakSection } = site;
  const { formulir } = kontakSection;
  const [emailNama, emailDomain] = kontak.email.split("@");

  return (
    <section id="kontak" aria-labelledby="judul-kontak" className="seksi bg-abu">
      <div className="kontainer max-md:px-0">
        <div className="potong-miring relative isolate grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 overflow-hidden md:rounded-kartu bg-navy px-5 py-16 md:p-12 lg:p-16 text-on-navy">
          <SlantAccent batang={2} className="-z-10 -left-10 -bottom-24 h-96 text-white/5" />
          <div data-muncul className="lg:col-span-6 lg:pr-8">
            <LabelSection nomor={kontakSection.nomor} terang>
              {kontakSection.badge}
            </LabelSection>
            <h2 id="judul-kontak" className="mt-4 text-h2 text-balance">
              {kontakSection.judul}
            </h2>
            <ul className="mt-8 space-y-4">
              {kontakSection.poin.map((p) => (
                <li key={p} className="flex gap-3 text-isi">
                  <Check size={20} strokeWidth={2} aria-hidden className="mt-1 shrink-0 text-tint" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row lg:max-xl:flex-col lg:max-xl:items-start gap-3">
              <Tombol href={waLink(site.pesanWa.umum)} wa varian="terang">
                {kontakSection.tombolWhatsapp}
              </Tombol>
              <Tombol href={`mailto:${kontak.email}`} varian="garis" ikon={<Mail size={18} strokeWidth={1.75} aria-hidden />}>
                {kontakSection.tombolEmail}
              </Tombol>
            </div>
            <dl className="mt-10 grid gap-4 border-t border-garis-navy pt-8 text-kecil sm:grid-cols-[9rem_1fr]">
              <Info label={kontakSection.labelWhatsapp}>{kontak.whatsappTampil}</Info>
              <Info label={kontakSection.labelEmail}>
                <a href={`mailto:${kontak.email}`} className={kelasTautan}>
                  {emailNama}
                  <wbr />@{emailDomain}
                </a>
              </Info>
              <Info label={kontakSection.labelKantor}>{kontak.alamat}</Info>
              <Info label={kontakSection.labelPertemuan}>{kontak.opsiPertemuan}</Info>
            </dl>
          </div>

          <div data-muncul className="lg:col-span-6 min-w-0 self-start rounded-kartu bg-putih p-5 md:p-8 text-teks">
            <h3 className="text-h3">{formulir.judul}</h3>
            <p className="mt-2 text-kecil text-teks-2">{formulir.deskripsi}</p>
            <FormulirKontak />
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="contents">
      <dt className="text-on-navy-2 max-sm:-mb-3">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}
