import { STATS } from "@/data/site";

/** Tiga fakta singkat. Isinya dari STATS di data/site.ts. */
export default function StripBukti() {
  return (
    <section aria-label="Ringkasan perusahaan" className="bg-putih">
      <div className="kontainer">
        <dl className="grid grid-cols-1 md:grid-cols-[1fr_1.7fr_1.1fr] border-t border-garis divide-y md:divide-y-0 md:divide-x divide-garis">
          {STATS.map((s) => (
            <div key={s.angka} className="flex flex-col-reverse justify-end gap-1.5 py-6 md:py-9 md:px-5 lg:px-8 md:first:pl-0 md:last:pr-0">
              <dt className="text-kecil text-teks-2">{s.label}</dt>
              <dd className="text-[1.375rem] md:text-[1.25rem] lg:text-[1.75rem] leading-tight font-bold tracking-tight text-teks">
                {s.angka}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
