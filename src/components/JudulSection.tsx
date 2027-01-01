/** Judul section. `id` dipakai aria-labelledby pada <section>. */
export default function JudulSection({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="max-w-2xl text-h2 text-teks text-balance">
      {children}
    </h2>
  );
}
