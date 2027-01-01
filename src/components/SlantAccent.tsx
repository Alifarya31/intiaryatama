/**
 * Motif identitas: batang miring 15° seperti bilah pada logo.
 * Murni hiasan; warna mengikuti `text-…`, ukuran & posisi lewat className.
 * Pakai paling banyak satu per section.
 */
export default function SlantAccent({ className = "", batang = 3 }: { className?: string; batang?: 2 | 3 }) {
  return (
    <svg aria-hidden viewBox="0 0 220 300" className={`pointer-events-none absolute fill-current ${className}`}>
      {/* Selisih x atas–bawah = 300 × tan 15° ≈ 80 */}
      <path d="M80 0h34L34 300H0z" />
      <path d="M136 40h34l-69 260H67z" />
      {batang === 3 && <path d="M186 96h34l-55 204h-34z" />}
    </svg>
  );
}
