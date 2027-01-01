import { site } from "@/data/site";
import JudulSection from "./JudulSection";
import { idIkon } from "./ikonTeknologi";

/** Satu baris logo abu-abu; nama teknologi dibacakan pembaca layar. */
export default function Teknologi() {
  const { teknologi } = site;

  return (
    <section id="teknologi" aria-labelledby="judul-teknologi" className="seksi bg-putih">
      <div className="kontainer">
        <JudulSection id="judul-teknologi">{teknologi.judul}</JudulSection>
        <ul data-muncul className="mt-10 grid grid-cols-4 md:grid-cols-6 lg:flex lg:justify-between gap-y-8 text-teks-2/70">
          {teknologi.daftar.map((nama) => (
            <li key={nama} className="max-lg:justify-self-center">
              <svg role="img" aria-label={nama} className="size-9 fill-current">
                <title>{nama}</title>
                <use href={`/ikon-teknologi.svg#${idIkon(nama)}`} />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
