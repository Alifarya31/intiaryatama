import { Plus } from "lucide-react";
import { site, waLink } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";

/** Harga awal yang ringkas; rincian paket dibuka lewat <details> (tanpa JavaScript). */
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

        <div data-muncul className="rounded-kartu border border-garis">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-7 p-6 md:p-10">
            <div>
              <p className="font-semibold text-teks">{harga.jenisUtama}</p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-teks">
                <span className="text-teks-2">{harga.labelMulai}</span>
                <span className="text-[2.25rem] md:text-[3rem] leading-tight font-bold tracking-tight whitespace-nowrap">
                  {harga.hargaUtama}
                </span>
              </p>
              <p className="mt-2 text-teks-2">{harga.keteranganUtama}</p>
            </div>
            <Tombol href={waLink(site.pesanWa.penawaran)} wa className="w-full md:w-auto">
              {harga.tombol}
            </Tombol>
          </div>

          <details className="faq-item group border-t border-garis">
            <summary className="flex items-center justify-between gap-6 list-none px-6 md:px-10 py-5 font-semibold text-teks hover:text-biru">
              {harga.labelRincian}
              <Plus size={20} strokeWidth={1.5} aria-hidden className="shrink-0 transition-[rotate] duration-200 group-open:rotate-45" />
            </summary>
            <div>
              <div className="px-6 md:px-10 pb-8">
                <ul className="border-t border-garis divide-y divide-garis">
                  {harga.paket.map((paket) => (
                    <li key={paket.nama} className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr_auto] gap-x-8 gap-y-4 py-6">
                      <div>
                        <p className="text-sm text-teks-3">{paket.jenis}</p>
                        <h3 className="mt-0.5 text-h3 text-teks">{paket.nama}</h3>
                        <p className="mt-1 text-kecil text-teks-2">
                          {harga.labelCocokUntuk}: {paket.cocokUntuk}
                        </p>
                      </div>
                      <ul className="list-disc pl-5 marker:text-teks-3 text-kecil text-teks-2 space-y-1">
                        {paket.fitur.map((fitur) => (
                          <li key={fitur}>{fitur}</li>
                        ))}
                      </ul>
                      <div className="md:w-40 md:text-right">
                        <p className="text-sm text-teks-3">{harga.labelMulai}</p>
                        <p className="mt-0.5 text-h3 text-teks whitespace-nowrap">{paket.harga}</p>
                        <p className="mt-1 text-sm text-teks-3">{paket.keterangan}</p>
                      </div>
                    </li>
                  ))}
                  <li className="py-6">
                    <h3 className="text-h3 text-teks">{harga.aplikasiMobile.judul}</h3>
                    <p className="mt-1 max-w-3xl text-kecil text-teks-2">{harga.aplikasiMobile.teks}</p>
                  </li>
                </ul>
                <div className="border-t border-garis pt-5">
                  <p className="max-w-3xl text-sm text-teks-3">{harga.catatan}</p>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
