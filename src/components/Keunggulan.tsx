import { site, waLink } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";

/** Judul menempel di kiri (desktop), tujuh alasan bernomor besar di kanan. */
export default function Keunggulan() {
  const { keunggulan } = site;

  return (
    <section id="keunggulan" aria-labelledby="judul-keunggulan" className="seksi bg-abu">
      <div className="kontainer grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              id="judul-keunggulan"
              nomor={keunggulan.nomor}
              badge={keunggulan.badge}
              judul={keunggulan.judul}
              deskripsi={keunggulan.deskripsi}
              className=""
            />
            <Tombol href={waLink(site.pesanWa.umum)} wa className="mt-8 w-full sm:w-auto">
              {site.tombolKonsultasi}
            </Tombol>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {keunggulan.poin.map((p, i) => (
            <li
              key={p.teks}
              data-muncul="bergantian"
              className={`flex items-baseline gap-6 py-6 ${
                p.tonjolkan
                  ? "potong-miring [--potong:4rem] rounded-kartu bg-navy px-6 lg:-mx-6 text-on-navy"
                  : // Garis hanya di antara poin biasa; blok navy sudah jadi pemisah sendiri
                    `text-teks ${i > 0 && !keunggulan.poin[i - 1].tonjolkan ? "border-t border-garis" : ""}`
              }`}
            >
              <span aria-hidden className={`w-14 shrink-0 text-angka ${p.tonjolkan ? "text-tint" : "text-biru/35"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className={`text-isi font-medium text-pretty ${p.tonjolkan ? "pr-6" : ""}`}>{p.teks}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
