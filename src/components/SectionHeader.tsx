type Props = {
  /** Nomor section, contoh "01". Kosong = label tanpa nomor. */
  nomor?: string;
  badge: string;
  judul: string;
  deskripsi?: string;
  /** id untuk aria-labelledby pada <section>. */
  id: string;
  className?: string;
  /** Judul di kiri dan deskripsi di kanan (mulai 1024px). */
  belah?: boolean;
};

/** Label "01 — Tentang Kami" dengan tanda dua batang miring dari logo. */
export function LabelSection({ nomor, children, terang }: { nomor?: string; children: string; terang?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-kecil font-semibold ${terang ? "text-tint" : "text-biru"}`}>
      <span aria-hidden data-muncul="garis" className="flex origin-left gap-1">
        <span className="h-4 w-1 -skew-x-[15deg] bg-current" />
        <span className="h-4 w-1 -skew-x-[15deg] bg-current opacity-40" />
      </span>
      {nomor ? `${nomor} — ${children}` : children}
    </p>
  );
}

export default function SectionHeader({
  nomor,
  badge,
  judul,
  deskripsi,
  id,
  className = "mb-12 md:mb-16",
  belah = false,
}: Props) {
  return (
    <div className={className}>
      <LabelSection nomor={nomor}>{badge}</LabelSection>
      <div data-muncul className={belah ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-8" : "max-w-3xl"}>
        <h2 id={id} className={`mt-4 text-h2 text-teks text-balance ${belah ? "lg:col-span-7" : ""}`}>
          {judul}
        </h2>
        {deskripsi && (
          <p className={`mt-4 max-w-2xl text-isi text-teks-2 text-pretty ${belah ? "lg:col-span-5 lg:pb-1" : ""}`}>
            {deskripsi}
          </p>
        )}
      </div>
    </div>
  );
}
