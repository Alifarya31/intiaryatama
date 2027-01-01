import { Check } from "lucide-react";
import { site, waLink, type Paket } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";

/** Empat kartu paket berdampingan, satu ditonjolkan, lalu baris penuh untuk pekerjaan khusus. */
export default function Harga() {
  const { harga } = site;

  return (
    <section id="harga" aria-labelledby="judul-harga" className="seksi bg-abu">
      <div className="kontainer">
        <SectionHeader
          id="judul-harga"
          nomor={harga.nomor}
          badge={harga.badge}
          judul={harga.judul}
          deskripsi={harga.deskripsi}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-5">
          {harga.paket.map((p) => (
            <KartuPaket key={p.nama} paket={p} />
          ))}
        </ul>

        <div
          data-muncul
          className="mt-4 xl:mt-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 rounded-kartu border border-garis bg-putih p-6 md:p-8"
        >
          <div className="max-w-2xl">
            <h3 className="text-h3 text-teks text-balance">{harga.khusus.judul}</h3>
            <p className="mt-2 text-kecil text-teks-2">{harga.khusus.teks}</p>
          </div>
          <Tombol href={waLink(site.pesanWa.penawaran)} wa className="w-full sm:w-auto sm:self-start lg:self-center">
            {harga.khusus.tombol}
          </Tombol>
        </div>

        <p className="mt-6 max-w-3xl text-kecil text-teks-2">
          <strong className="font-semibold text-teks">{harga.catatanPpn}</strong> {harga.catatan}
        </p>
      </div>
    </section>
  );
}

function KartuPaket({ paket }: { paket: Paket }) {
  const { harga } = site;
  const u = paket.unggulan;
  const halus = u ? "text-on-navy-2" : "text-teks-2";

  return (
    <li
      data-muncul="bergantian"
      className={`relative flex flex-col rounded-kartu border p-6 ${
        u ? "border-navy bg-navy text-on-navy shadow-halus xl:-my-5 xl:py-11" : "border-garis bg-putih text-teks"
      }`}
    >
      {u && (
        <p className="absolute right-4 top-4 rounded-full bg-tint px-3 py-1 text-caption font-semibold text-teks">
          {harga.labelUnggulan}
        </p>
      )}
      <h3 className={`text-caption font-semibold uppercase tracking-[0.08em] ${u ? "pr-28 text-tint" : "text-biru"}`}>
        {paket.nama}
      </h3>
      <p className={`mt-6 text-kecil ${halus}`}>{harga.labelMulai}</p>
      <p className="text-[2rem] leading-[1.15] font-bold tracking-[-0.02em] whitespace-nowrap">{paket.harga}</p>
      <p className={`mt-2 text-kecil ${halus}`}>
        {harga.labelCocokUntuk}: {paket.cocokUntuk}
      </p>
      <ul className={`mt-6 mb-8 space-y-3 border-t pt-6 text-kecil ${u ? "border-garis-navy" : "border-garis"}`}>
        {paket.fitur.map((f) => (
          <li key={f} className="flex gap-3">
            <Check size={18} strokeWidth={2} aria-hidden className={`mt-0.5 shrink-0 ${u ? "text-tint" : "text-biru"}`} />
            {f}
          </li>
        ))}
      </ul>
      <Tombol
        href={waLink(site.pesanWa.paket.replace("{paket}", paket.nama))}
        wa
        bentuk="kecil"
        varian={u ? "terang" : "sekunder"}
        className="mt-auto w-full"
      >
        {harga.tombol}
        <span className="sr-only"> {paket.nama}</span>
      </Tombol>
    </li>
  );
}
