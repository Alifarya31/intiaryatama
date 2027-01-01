import type { CSSProperties } from "react";
import {
  Code2,
  MessagesSquare,
  PenTool,
  Rocket,
  SearchCheck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { site, type Langkah } from "@/data/site";
import SectionHeader from "./SectionHeader";

const ikon: Record<Langkah["ikon"], LucideIcon> = {
  konsultasi: MessagesSquare,
  analisis: SearchCheck,
  desain: PenTool,
  development: Code2,
  testing: ShieldCheck,
  deployment: Rocket,
};

/** Timeline enam langkah: vertikal di HP/tablet, horizontal mulai 1024px. */
export default function Proses() {
  const { proses } = site;

  return (
    <section id="proses" aria-labelledby="judul-proses" className="seksi bg-putih">
      <div className="kontainer">
        <SectionHeader
          id="judul-proses"
          nomor={proses.nomor}
          badge={proses.badge}
          judul={proses.judul}
          deskripsi={proses.deskripsi}
        />
        <div data-muncul>
          <ol className="timeline grid grid-cols-1 lg:grid-cols-6">
            {proses.langkah.map((langkah, i) => {
              const Ikon = ikon[langkah.ikon];
              return (
                <li
                  key={langkah.judul}
                  style={{ "--i": i } as CSSProperties}
                  className="group relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0 lg:pr-5 lg:last:pr-0"
                >
                  {/* Garis penghubung ke langkah berikutnya */}
                  <span
                    aria-hidden
                    className="absolute bg-garis group-last:hidden left-[1.375rem] top-11 bottom-0 w-px lg:left-11 lg:right-0 lg:top-[1.375rem] lg:bottom-auto lg:w-auto lg:h-px"
                  >
                    <span className="timeline-garis absolute inset-0 bg-biru" />
                  </span>
                  <span className="relative grid place-items-center size-11 shrink-0 rounded-full border border-garis bg-putih text-biru">
                    <Ikon size={20} strokeWidth={1.5} aria-hidden />
                    {/* Salinan menyala: muncul saat garis sampai di langkah ini */}
                    <span aria-hidden className="timeline-titik absolute -inset-px grid place-items-center rounded-full bg-biru text-white">
                      <Ikon size={20} strokeWidth={1.5} />
                    </span>
                  </span>
                  <div className="lg:mt-6">
                    <h3 className="text-h3 lg:text-[1.0625rem] text-teks">
                      <span className="lg:block lg:text-sm lg:font-semibold lg:text-biru">{i + 1}.</span> {langkah.judul}
                    </h3>
                    <p className="mt-2 text-teks-2 lg:text-kecil">{langkah.deskripsi}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
