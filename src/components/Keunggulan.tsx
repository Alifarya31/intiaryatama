import { Check } from "lucide-react";
import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";

/** Daftar poin dua kolom dengan ikon centang, tanpa kartu. */
export default function Keunggulan() {
  const { keunggulan } = site;

  return (
    <section id="keunggulan" aria-labelledby="judul-keunggulan" className="seksi bg-abu">
      <div className="kontainer">
        <SectionHeader
          id="judul-keunggulan"
          nomor={keunggulan.nomor}
          badge={keunggulan.badge}
          judul={keunggulan.judul}
          deskripsi={keunggulan.deskripsi}
        />
        <div data-muncul>
          <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
            {keunggulan.poin.map((poin) => (
              <li key={poin} className="flex gap-4 border-t border-garis py-5">
                <Check size={20} strokeWidth={1.75} aria-hidden className="mt-1 shrink-0 text-biru" />
                <p className="text-teks text-pretty">{poin}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
