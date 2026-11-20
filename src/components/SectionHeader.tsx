import type { ReactNode } from "react";
import { Reveal } from "./motion";

type Props = {
  badge: string;
  judul: string;
  deskripsi?: string;
  /** "gelap" untuk section berlatar navy. */
  tone?: "terang" | "gelap";
  /**
   * "tengah" (default), "kiri" untuk kolom sempit, atau "split":
   * judul di kiri & deskripsi di kanan pada desktop (bertumpuk di HP).
   * Variasi ini menjaga ritme halaman agar tidak monoton.
   */
  rata?: "tengah" | "kiri" | "split";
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
  const jarak = className || "mb-12 md:mb-16";

  const eyebrow = (
    <p className={`inline-flex items-center gap-2 text-label uppercase tracking-[0.12em] mb-4 ${gelap ? "text-aksen" : "text-tautan"}`}>
      <span aria-hidden className={`h-px w-6 ${gelap ? "bg-aksen" : "bg-tautan"}`} />
      {badge}
    </p>
  );
  const heading = (
    <h2 id={id} className={`text-h2 text-balance ${gelap ? "text-on-navy" : "text-teks"}`}>
      {judul}
    </h2>
  );
  const kelasDeskripsi = `text-lead text-pretty ${gelap ? "text-on-navy-2" : "text-teks-2"}`;

  if (rata === "split") {
    return (
      <Reveal className={`grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-4 lg:items-end ${jarak}`}>
        <div className="lg:col-span-7">
          {eyebrow}
          {heading}
        </div>
        {(deskripsi || children) && (
          <div className="lg:col-span-5 lg:pb-1">
            {deskripsi && <p className={kelasDeskripsi}>{deskripsi}</p>}
            {children}
          </div>
        )}
      </Reveal>
    );
  }

  const tengah = rata === "tengah";
  return (
    <Reveal
      className={`flex flex-col ${tengah ? "items-center text-center mx-auto max-w-2xl" : "items-start max-w-xl"} ${jarak}`}
    >
      {eyebrow}
      {heading}
      {deskripsi && <p className={`mt-4 ${kelasDeskripsi}`}>{deskripsi}</p>}
      {children}
    </Reveal>
  );
}
