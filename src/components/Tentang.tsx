import { STATS, site } from "@/data/site";
import { LabelSection } from "./SectionHeader";

const nomorUrut = (i: number) => String(i + 1).padStart(2, "0");

/** Ringkasan & fakta di kiri, visi sebagai kutipan besar di kanan, lalu misi dan pita nilai INTI. */
export default function Tentang() {
  const { tentang } = site;

  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="bg-abu pt-18 lg:pt-28">
      <div className="kontainer">
        <LabelSection nomor={tentang.nomor}>{tentang.badge}</LabelSection>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div data-muncul className="lg:col-span-4">
            <h2 id="judul-tentang" className="text-h3 text-teks text-balance">
              {tentang.judul}
            </h2>
            <p className="mt-4 text-isi text-teks-2 text-pretty">{tentang.paragraf}</p>
            <dl className="mt-8 grid grid-cols-[2fr_3fr] gap-5 border-t border-garis pt-6">
              {STATS.map((s) => (
                <div key={s.angka} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-kecil text-teks-2">{s.label}</dt>
                  <dd className="text-h3 text-teks text-balance">{s.angka.replaceAll(" ·", "\u00a0·")}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure data-muncul className="lg:col-span-7 lg:col-start-6">
            <figcaption className="text-kecil font-semibold text-biru">{tentang.labelVisi}</figcaption>
            <blockquote className="mt-4 text-h2 text-teks text-pretty">{tentang.visi}</blockquote>
          </figure>
        </div>

        <div className="mt-16 lg:mt-24 pb-18 lg:pb-28">
          <h3 className="text-kecil font-semibold text-biru">{tentang.labelMisi}</h3>
          <ol className="mt-4 grid grid-cols-1 md:grid-cols-2 md:gap-x-8">
            {tentang.misi.map((misi, i) => (
              <li key={misi} data-muncul="bergantian" className="flex gap-6 border-t border-garis py-6">
                <span aria-hidden className="w-14 shrink-0 text-angka text-biru/35">
                  {nomorUrut(i)}
                </span>
                <p className="pt-1 text-isi text-teks-2 text-pretty">{misi}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <NilaiKami />
    </section>
  );
}

/** Pita navy penuh: huruf INTI garis luar, terisi saat kolomnya di-hover. */
function NilaiKami() {
  const { judulNilai, nilai } = site.tentang;

  return (
    <div className="bg-putih">
      <div className="potong-miring bg-navy py-16 lg:py-24 text-on-navy">
        <div className="kontainer">
          <h3 data-muncul className="text-h2">
            {judulNilai} {nilai.map((n) => n.huruf).join("")}
          </h3>
          <ul className="mt-8 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
            {nilai.map((n) => (
              <li key={n.nama} className="huruf-nilai">
                <p aria-hidden data-muncul="huruf" className="text-[7.5rem] lg:text-[12.5rem] leading-[0.85] font-extrabold">
                  {n.huruf}
                </p>
                <h4 className="mt-6 text-h3">{n.nama}</h4>
                <p className="mt-2 text-kecil text-on-navy-2 text-pretty">{n.deskripsi}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
