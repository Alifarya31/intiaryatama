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
import { Stagger, StaggerItem } from "./motion";

const ikon: Record<Langkah["ikon"], LucideIcon> = {
  konsultasi: MessagesSquare,
  analisis: SearchCheck,
  desain: PenTool,
  development: Code2,
  testing: ShieldCheck,
  deployment: Rocket,
};

/** Alur kerja 6 langkah: 1 kolom (HP), 2 kolom (tablet), 3 kolom (desktop). */
export default function Proses() {
  const { proses } = site;

  return (
    <section id="proses" aria-labelledby="judul-proses" className="seksi bg-permukaan">
      <div className="kontainer">
        <SectionHeader id="judul-proses" rata="split" badge={proses.badge} judul={proses.judul} deskripsi={proses.deskripsi} />

        <Stagger as="ol" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 lg:gap-y-14">
          {proses.langkah.map((langkah, i) => {
            const Ikon = ikon[langkah.ikon];
            const nomor = String(i + 1).padStart(2, "0");
            return (
              <StaggerItem as="li" key={langkah.judul} className="relative pt-7 border-t border-garis">
                {/* Penanda biru di atas garis */}
                <span aria-hidden className="absolute -top-px left-0 h-0.5 w-14 bg-biru" />
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center size-11 rounded-tombol bg-biru-lembut text-tautan">
                    <Ikon size={21} strokeWidth={1.75} aria-hidden />
                  </span>
                  <span aria-hidden className="text-[2rem] leading-none font-extrabold tracking-tight text-garis-kuat tabular-nums">
                    {nomor}
                  </span>
                </div>
                <h3 className="mt-5 text-h3 text-teks">
                  <span className="sr-only">Langkah {i + 1}: </span>
                  {langkah.judul}
                </h3>
                <p className="mt-2 text-kecil text-teks-2">{langkah.deskripsi}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
