import { Plus } from "lucide-react";
import { site, waLink } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";

/**
 * Accordion memakai <details name="faq">: bisa dipakai keyboard & pembaca layar
 * tanpa JavaScript, dan hanya satu jawaban terbuka sekaligus.
 * Animasi buka-tutup ada di globals.css (.faq-item), mati saat reduced-motion.
 */
export default function Faq() {
  const { faq } = site;

  return (
    <section id="faq" aria-labelledby="judul-faq" className="seksi bg-putih">
      <div className="kontainer grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeader id="judul-faq" badge={faq.badge} judul={faq.judul} deskripsi={faq.deskripsi} className="" />
          <Tombol href={waLink(site.pesanWa.umum)} wa varian="sekunder" className="mt-8 w-full sm:w-auto">
            {faq.tombol}
          </Tombol>
        </div>

        <div data-muncul className="lg:col-span-8 border-y border-garis divide-y divide-garis">
          {faq.daftar.map((item, i) => (
            <details key={item.tanya} name="faq" className="faq-item group" open={i === 0}>
              <summary className="flex items-center justify-between gap-6 list-none py-5 text-teks hover:text-biru">
                <h3 className="text-isi font-semibold">{item.tanya}</h3>
                <Plus size={20} strokeWidth={1.5} aria-hidden className="shrink-0 transition-[rotate] duration-200 group-open:rotate-45" />
              </summary>
              <div>
                <p className="pb-6 pr-10 text-isi max-w-2xl text-teks-2">{item.jawab}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
