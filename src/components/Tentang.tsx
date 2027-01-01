import { site } from "@/data/site";
import SectionHeader from "./SectionHeader";
import { Reveal, Stagger, StaggerItem } from "./motion";

/** Tentang Kami: visi di kiri, misi bernomor di kanan (bertumpuk di HP). */
export default function Tentang() {
  const { tentang } = site;

  return (
    <section id="tentang" aria-labelledby="judul-tentang" className="seksi bg-permukaan">
      <div className="kontainer">
        <SectionHeader id="judul-tentang" rata="kiri" badge={tentang.badge} judul={tentang.judul} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h3 className="text-h3 text-tautan">{tentang.labelVisi}</h3>
            <p className="mt-4 text-[1.1875rem] sm:text-[1.375rem] leading-relaxed font-semibold tracking-tight text-teks text-pretty">
              {tentang.visi}
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <h3 className="text-h3 text-tautan">{tentang.labelMisi}</h3>
            <Stagger as="ol" className="mt-4 flex flex-col">
              {tentang.misi.map((misi, i) => (
                <StaggerItem
                  as="li"
                  key={misi}
                  className="flex items-start gap-4 py-5 border-t border-garis first:border-t-0 first:pt-0 last:pb-0"
                >
                  <span
                    aria-hidden
                    className="grid place-items-center size-9 shrink-0 rounded-tombol bg-biru-lembut text-kecil font-bold text-tautan tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <p className="pt-1 text-isi text-teks-2 text-pretty">{misi}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
