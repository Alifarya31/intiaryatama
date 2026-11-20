import { BadgeCheck, Building2, MessageCircleMore, ReceiptText, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "./motion";

const ikon: Record<(typeof site.keunggulan)[number]["ikon"], LucideIcon> = {
  legal: Building2,
  harga: ReceiptText,
  garansi: BadgeCheck,
  respons: MessageCircleMore,
};

/** Trust indicators tepat di bawah hero. Hanya berisi fakta dari data perusahaan. */
export default function Keunggulan() {
  return (
    <section aria-label="Keunggulan kami" className="bg-permukaan border-y border-garis">
      <div className="kontainer">
        {/* gap-px di atas latar garis = garis pemisah antar-item di semua ukuran layar */}
        <Reveal as="ul" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-garis">
        {site.keunggulan.map((item) => {
          const Ikon = ikon[item.ikon];
          return (
            <li
              key={item.judul}
              className="flex items-start gap-4 bg-permukaan py-7 sm:px-6 lg:py-9"
            >
              <span className="grid place-items-center size-11 shrink-0 rounded-tombol bg-biru-lembut text-tautan">
                <Ikon size={22} strokeWidth={1.75} aria-hidden />
              </span>
              <div>
                <h3 className="text-base font-bold text-teks">{item.judul}</h3>
                <p className="mt-1 text-kecil text-teks-2">{item.teks}</p>
              </div>
            </li>
          );
        })}
        </Reveal>
      </div>
    </section>
  );
}
