import { site } from "@/data/site";
import JudulSection from "./JudulSection";

export default function Proses() {
  const { proses } = site;

  return (
    <section id="proses" aria-labelledby="judul-proses" className="seksi bg-abu">
      <div className="kontainer">
        <JudulSection id="judul-proses">{proses.judul}</JudulSection>
        <ol data-muncul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {proses.langkah.map((langkah, i) => (
            <li key={langkah.judul}>
              <p aria-hidden className="text-h3 text-biru">
                {i + 1}
              </p>
              <h3 className="mt-2 text-h3 text-teks">{langkah.judul}</h3>
              <p className="mt-2 max-w-md text-isi text-teks-2">{langkah.deskripsi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
