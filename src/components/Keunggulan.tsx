import { BadgeCheck, Building2, MessagesSquare, ReceiptText, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "./motion";

const ikon: Record<(typeof site.keunggulan)[number]["ikon"], LucideIcon> = {
  legal: Building2,
  harga: ReceiptText,
  garansi: BadgeCheck,
  komunikasi: MessagesSquare,
};

/**
 * Padding horizontal per posisi: item di tepi kiri/kanan grid tidak diberi
 * padding agar sejajar dengan tepi kontainer (dan headline section lain).
 * sm: 2 kolom, lg: 4 kolom.
 */
const padding = [
  "sm:pr-6",
  "sm:pl-6 lg:pr-6",
  "sm:pr-6 lg:pl-6",
  "sm:pl-6",
];

/** Trust indicators tepat di bawah hero. Hanya berisi fakta dari data perusahaan. */
export default function Keunggulan() {
  return (
    <section aria-labelledby="judul-keunggulan" className="bg-permukaan border-y border-garis">
      <div className="kontainer">
        <h2 id="judul-keunggulan" className="sr-only">
          Sekilas tentang layanan kami
        </h2>
        {/* gap-px di atas latar garis = garis pemisah antar-item di semua ukuran layar */}
        <Reveal as="ul" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-garis">
        {site.keunggulan.map((item, i) => {
          const Ikon = ikon[item.ikon];
          return (
            <li
              key={item.judul}
              className={`flex items-start gap-4 bg-permukaan py-5 sm:py-7 lg:py-8 ${padding[i]}`}
            >
              <span className="grid place-items-center size-11 shrink-0 rounded-tombol bg-navy text-white">
                <Ikon size={20} strokeWidth={1.75} aria-hidden />
              </span>
              <div>
                <h3 className="text-[0.9375rem] font-bold text-teks">{item.judul}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-teks-2">{item.teks}</p>
              </div>
            </li>
          );
        })}
        </Reveal>
      </div>
    </section>
  );
}
