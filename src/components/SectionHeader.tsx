type Props = {
  /** Nomor section, contoh "01". Kosong = label tanpa nomor. */
  nomor?: string;
  badge: string;
  judul: string;
  deskripsi?: string;
  /** id untuk aria-labelledby pada <section>. */
  id: string;
  className?: string;
};

/** Label bernomor ("01 — Tentang Kami") dengan garis pendek, judul h2, dan deskripsi. */
export default function SectionHeader({ nomor, badge, judul, deskripsi, id, className = "mb-10 md:mb-14" }: Props) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="flex items-center gap-3 text-sm font-semibold text-biru">
        <span aria-hidden data-muncul="garis" className="h-px w-8 origin-left bg-biru" />
        {nomor ? `${nomor} — ${badge}` : badge}
      </p>
      <div data-muncul>
        <h2 id={id} className="mt-4 text-h2 text-teks text-balance">
          {judul}
        </h2>
        {deskripsi && <p className="mt-4 max-w-2xl text-lead text-teks-2 text-pretty">{deskripsi}</p>}
      </div>
    </div>
  );
}
