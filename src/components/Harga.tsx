import { Check } from "lucide-react";
import { site, waLink, type Paket } from "@/data/site";
import JudulSection from "./JudulSection";
import Tombol from "./Tombol";

export default function Harga() {
  const { harga } = site;

  return (
    <section id="harga" aria-labelledby="judul-harga" className="seksi bg-putih">
      <div className="kontainer">
        <JudulSection id="judul-harga">{harga.judul}</JudulSection>
        <ul data-muncul className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {harga.paket.map((p) => (
            <KartuPaket key={p.nama} paket={p} />
          ))}
        </ul>

        <div className="kartu mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 p-6 lg:px-8">
          <h3 className="text-h3 text-teks text-balance">{harga.khusus.judul}</h3>
          <Tombol href={waLink(site.pesanWa.penawaran)} wa varian="sekunder">
            {harga.khusus.tombol}
          </Tombol>
        </div>
        <p className="mt-6 text-isi text-teks-2">{harga.catatan}</p>
      </div>
    </section>
  );
}

function KartuPaket({ paket }: { paket: Paket }) {
  const { harga } = site;

  return (
    <li className="kartu flex flex-col p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <h3 className="text-h3 text-teks">{paket.nama}</h3>
        {paket.unggulan && <p className="text-kecil font-semibold text-biru">{harga.labelUnggulan}</p>}
      </div>
      <p className="mt-1 text-kecil text-teks-2">{paket.cocokUntuk}</p>
      <p className="mt-6 text-kecil text-teks-2">{harga.labelMulai}</p>
      <p className="text-h2 whitespace-nowrap text-teks">{paket.harga}</p>
      <ul className="mt-6 mb-8 space-y-3 text-isi leading-normal text-teks-2">
        {paket.fitur.map((f) => (
          <li key={f} className="flex gap-3">
            <Check size={18} strokeWidth={2} aria-hidden className="mt-1 shrink-0 text-biru" />
            {f}
          </li>
        ))}
      </ul>
      <Tombol
        href={waLink(site.pesanWa.paket.replace("{paket}", paket.nama))}
        wa
        varian={paket.unggulan ? "utama" : "sekunder"}
        className="mt-auto w-full"
      >
        {harga.tombol}
        <span className="sr-only"> {paket.nama}</span>
      </Tombol>
    </li>
  );
}
