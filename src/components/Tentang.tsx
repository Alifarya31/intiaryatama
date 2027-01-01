import { site } from "@/data/site";
import JudulSection from "./JudulSection";

export default function Tentang() {
  const { tentang } = site;

  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="seksi bg-abu">
      <div data-muncul className="kontainer grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        <div className="max-w-xl">
          <JudulSection id="judul-tentang">{tentang.judul}</JudulSection>
          <p className="mt-6 text-isi text-teks-2 text-pretty">{tentang.paragraf}</p>
          <h3 className="mt-8 text-h3 text-teks">{tentang.labelVisi}</h3>
          <p className="mt-2 text-isi text-teks-2 text-pretty">{tentang.visi}</p>
        </div>
        <div className="max-w-xl">
          <h3 className="text-h3 text-teks lg:mt-2">{tentang.judulNilai}</h3>
          <dl className="mt-6 space-y-5">
            {tentang.nilai.map((n) => (
              <div key={n.nama}>
                <dt className="text-isi font-semibold text-teks">{n.nama}</dt>
                <dd className="text-isi text-teks-2 text-pretty">{n.deskripsi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
