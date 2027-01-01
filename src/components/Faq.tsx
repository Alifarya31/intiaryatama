import { Plus } from "lucide-react";
import { site } from "@/data/site";
import JudulSection from "./JudulSection";

/**
 * Accordion <details name="faq">: bisa dipakai tanpa JavaScript, dan hanya
 * satu jawaban terbuka sekaligus. Animasinya di globals.css (.faq-item).
 */
export default function Faq() {
  const { faq } = site;

  return (
    <section id="faq" aria-labelledby="judul-faq" className="seksi bg-abu">
      <div className="kontainer grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16">
        <JudulSection id="judul-faq">{faq.judul}</JudulSection>
        <div data-muncul className="border-y border-garis divide-y divide-garis">
          {faq.daftar.map((item) => (
            <details key={item.tanya} name="faq" className="faq-item group">
              <summary className="flex items-center justify-between gap-6 list-none py-5 text-teks hover:text-biru">
                <h3 className="text-isi font-semibold">{item.tanya}</h3>
                <Plus size={20} strokeWidth={1.75} aria-hidden className="shrink-0 transition-[rotate] duration-200 group-open:rotate-45" />
              </summary>
              <div>
                <p className="max-w-xl pb-6 text-isi text-teks-2">{item.jawab}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
