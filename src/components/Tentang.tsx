import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";

/** Visi di kiri, misi bernomor di kanan (bertumpuk di HP), lalu nilai perusahaan. */
export default function Tentang() {
  const { tentang } = site;

  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="seksi bg-abu">
      <div className="kontainer">
        <SectionHeader id="judul-tentang" nomor={tentang.nomor} badge={tentang.badge} judul={tentang.judul} />

        <div data-muncul className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h3 className="text-h3 text-teks">{tentang.labelVisi}</h3>
            <p className="mt-4 text-[1.25rem] md:text-[1.5rem] leading-normal font-medium tracking-tight text-teks text-pretty">
              {tentang.visi}
            </p>
          </div>

          <div>
            <h3 className="text-h3 text-teks">{tentang.labelMisi}</h3>
            <ol className="mt-4 border-t border-garis divide-y divide-garis">
              {tentang.misi.map((misi, i) => (
                <li key={misi} className="flex gap-5 py-5">
                  <span aria-hidden className="w-4 shrink-0 font-semibold text-biru tabular-nums">
                    {i + 1}
                  </span>
                  <p className="text-teks-2 text-pretty">{misi}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <NilaiKami />
      </div>
    </section>
  );
}

/**
 * Empat pilar miring yang bersama-sama membentuk puncak, meniru bilah pada logo.
 * Bentuk, warna, dan gerak hover ada di globals.css (.pilar).
 */
function NilaiKami() {
  const { judulNilai, nilai } = site.tentang;

  return (
    <div className="relative isolate mt-16 md:mt-20 overflow-hidden rounded-2xl bg-navy px-4 pt-10 md:px-10 md:pt-14 lg:px-14">
      <div aria-hidden className="parallax [--jarak:24px] absolute -right-16 -top-10 -z-10 w-[34rem] max-w-none">
        <div className="lambang-logo" />
      </div>

      <h3
        data-muncul
        className="text-[1.875rem] md:text-[2.5rem] lg:text-[3rem] leading-tight font-bold tracking-tight text-on-navy"
      >
        {judulNilai} <span className="text-biru-muda">{nilai.map((n) => n.huruf).join("")}</span>
      </h3>

      <ul className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3">
        {nilai.map((n) => (
          <li key={n.nama} data-muncul="pilar" className="pilar">
            <div data-pilar aria-hidden className="pilar-latar" />
            <div aria-hidden className="pilar-sapuan" />
            <p data-huruf aria-hidden className="pilar-huruf">
              {n.huruf}
            </p>
            <div data-teks>
              <h4 className="text-[1.375rem] leading-snug font-bold tracking-tight">{n.nama}</h4>
              <p className="mt-1.5 text-pretty">{n.deskripsi}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
