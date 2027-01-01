import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";

/** Empat tahap; garis atas tiap kolom tergambar dulu, lalu teksnya menyusul. */
export default function Proses() {
  const { proses } = site;

  return (
    <section id="proses" aria-labelledby="judul-proses" className="seksi bg-putih">
      <div className="kontainer">
        <SectionHeader id="judul-proses" nomor={proses.nomor} badge={proses.badge} judul={proses.judul} />
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {proses.langkah.map((langkah, i) => (
            <li key={langkah.judul}>
              <div aria-hidden data-muncul="garis-tahap" className="h-0.5 origin-left bg-teks" />
              <div data-muncul="isi-tahap" className="pt-6">
                <p className="font-mono text-caption font-semibold tracking-wider text-biru uppercase">
                  {proses.labelTahap} {i + 1}
                </p>
                <h3 className="mt-3 text-h3 font-semibold text-teks">{langkah.judul}</h3>
                <p className="mt-2 text-base text-teks-2 text-pretty">{langkah.deskripsi}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
