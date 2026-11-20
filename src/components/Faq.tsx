import { Plus } from "lucide-react";
import { site, waLink } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";
import { Reveal } from "./motion";

/**
 * Accordion memakai <details name="faq">: bisa dipakai keyboard & pembaca layar
 * tanpa JavaScript, dan hanya satu jawaban terbuka sekaligus.
 * Animasi buka-tutup ada di globals.css (.faq-item), mati saat reduced-motion.
 */
export default function Faq() {
  const { faq } = site;

  return (
    <section id="faq" aria-labelledby="judul-faq" className="seksi bg-latar">
      <div className="kontainer grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeader id="judul-faq" rata="kiri" badge={faq.badge} judul={faq.judul} deskripsi={faq.deskripsi} className="mb-0">
            <Tombol href={waLink(site.pesanWa.umum)} eksternal varian="sekunder" ikonKiri="wa" className="mt-8 w-full sm:w-auto">
              {faq.tombol}
            </Tombol>
          </SectionHeader>
        </div>

        <Reveal className="lg:col-span-8 rounded-kartu border border-garis bg-permukaan shadow-kartu divide-y divide-garis">
          {faq.daftar.map((item, i) => (
            <details key={item.tanya} name="faq" className="faq-item group" open={i === 0}>
              <summary className="flex items-center justify-between gap-6 list-none px-5 sm:px-7 py-5 sm:py-6 text-left rounded-kartu">
                <h3 className="text-base sm:text-[1.0625rem] font-semibold text-teks">{item.tanya}</h3>
                <span className="grid place-items-center size-8 shrink-0 rounded-pil border border-garis text-teks-2 transition-[rotate,background-color,color,border-color] duration-200 group-open:rotate-45 group-open:bg-biru group-open:border-biru group-open:text-on-biru">
                  <Plus size={16} strokeWidth={2.25} aria-hidden />
                </span>
              </summary>
              <div className="px-5 sm:px-7 pb-6 -mt-1 pr-14 sm:pr-20">
                <p className="text-kecil sm:text-isi text-teks-2">{item.jawab}</p>
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
