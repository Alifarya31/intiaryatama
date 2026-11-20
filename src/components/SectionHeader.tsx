import type { ReactNode } from "react";
import { Reveal } from "./motion";

type Props = {
  badge: string;
  judul: string;
  deskripsi?: string;
  /** "gelap" untuk section berlatar navy. */
  tone?: "terang" | "gelap";
  /** "tengah" (default) atau "kiri" untuk tata letak dua kolom. */
  rata?: "tengah" | "kiri";
  /** id untuk aria-labelledby pada <section>. */
  id?: string;
  /** Elemen tambahan di bawah deskripsi (misal tombol). */
  children?: ReactNode;
  className?: string;
};

/** Judul section: eyebrow kecil, heading h2, dan deskripsi. */
export default function SectionHeader({
  badge,
  judul,
  deskripsi,
  tone = "terang",
  rata = "tengah",
  id,
  children,
  className = "",
}: Props) {
  const gelap = tone === "gelap";
  const tengah = rata === "tengah";

  return (
    <Reveal
      className={`flex flex-col ${tengah ? "items-center text-center mx-auto max-w-2xl" : "items-start max-w-xl"} ${
        className || "mb-12 md:mb-16"
      }`}
    >
      <p
        className={`inline-flex items-center gap-2 text-label uppercase tracking-[0.12em] mb-4 ${
          gelap ? "text-aksen" : "text-tautan"
        }`}
      >
        <span aria-hidden className={`h-px w-6 ${gelap ? "bg-aksen" : "bg-tautan"}`} />
        {badge}
      </p>
      <h2 id={id} className={`text-h2 text-balance ${gelap ? "text-on-navy" : "text-teks"}`}>
        {judul}
      </h2>
      {deskripsi && (
        <p className={`mt-4 text-lead text-pretty ${gelap ? "text-on-navy-2" : "text-teks-2"}`}>{deskripsi}</p>
      )}
      {children}
    </Reveal>
  );
}
