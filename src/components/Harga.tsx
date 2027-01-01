import { ArrowRight, Check, Info, Smartphone } from "lucide-react";
import { site, waLink } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";
import { Reveal, Stagger, StaggerItem } from "./motion";

export default function Harga() {
  const { harga } = site;
  const { aplikasiMobile } = harga;

  return (
    <section id="harga" aria-labelledby="judul-harga" className="seksi bg-latar">
      <div className="kontainer">
        <SectionHeader id="judul-harga" badge={harga.badge} judul={harga.judul} deskripsi={harga.deskripsi} />

        <p className="md:hidden -mt-6 mb-2 flex items-center justify-center gap-1.5 text-sm text-teks-3">
          {harga.petunjukGeser}
          <ArrowRight size={14} aria-hidden />
        </p>
        {/* HP: baris geser (scroll-snap) agar paket bisa dibandingkan; tablet+: grid */}
        <Stagger
          as="ul"
          className="flex md:grid md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5 items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 -mx-5 px-5 md:mx-0 md:px-0 pt-5 pb-3 md:pt-0 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {harga.paket.map((paket) => {
            const unggulan = paket.unggulan === true;
            return (
              <StaggerItem
                as="li"
                key={paket.nama}
                className={`relative flex flex-col w-[84%] max-w-80 shrink-0 snap-start md:w-auto md:max-w-none rounded-kartu p-6 sm:p-7 transition-[border-color,box-shadow] duration-200 ${
                  unggulan
                    ? "bg-permukaan border-2 border-biru shadow-angkat"
                    : "bg-permukaan border border-garis shadow-kartu hover:border-garis-kuat"
                }`}
              >
                {unggulan && (
                  <p className="absolute -top-3.5 left-6 sm:left-7 rounded-pil bg-biru px-3 py-1 text-xs font-semibold text-on-biru">
                    {harga.labelUnggulan}
                  </p>
                )}

                <span className="self-start rounded-pil bg-permukaan-2 px-2.5 py-1 text-xs font-medium text-teks-2">
                  {paket.jenis}
                </span>
                <h3 className="mt-4 text-h3 text-teks">{paket.nama}</h3>
                <p className="mt-1.5 text-sm text-teks-3 xl:min-h-10">
                  {harga.labelCocokUntuk}: <span className="font-medium text-teks-2">{paket.cocokUntuk}</span>
                </p>

                <div className="mt-6">
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-teks-3">{harga.labelMulai}</p>
                  <p className="mt-1 text-[1.75rem] xl:text-[1.625rem] leading-tight font-extrabold tracking-tight text-teks whitespace-nowrap">
                    {paket.harga}
                  </p>
                  <p className="mt-1 text-xs text-teks-3">{harga.catatanPpn}</p>
                  <p className="mt-2 text-sm text-teks-3">{paket.keterangan}</p>
                </div>

                <ul className="mt-6 pt-6 border-t border-garis flex flex-col gap-3 text-kecil text-teks">
                  {paket.fitur.map((fitur) => (
                    <li key={fitur} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid place-items-center size-5 shrink-0 rounded-pil bg-biru-lembut text-tautan">
                        <Check size={12} strokeWidth={3} aria-hidden />
                      </span>
                      <span>{fitur}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Tombol
                    href={waLink(site.pesanWa.paket.replace("{paket}", paket.nama))}
                    eksternal
                    varian={unggulan ? "utama" : "sekunder"}
                    className="w-full"
                    aria-label={`${paket.tombol}: ${paket.nama} (WhatsApp)`}
                  >
                    {paket.tombol}
                  </Tombol>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Aplikasi mobile tidak punya paket tetap: dihitung setelah konsultasi */}
        <Reveal className="mt-5 flex flex-col md:flex-row md:items-center gap-5 md:gap-6 rounded-kartu border border-garis bg-permukaan p-6 sm:p-7 shadow-kartu">
          <span className="grid place-items-center size-12 shrink-0 rounded-tombol bg-navy text-white">
            <Smartphone size={22} strokeWidth={1.75} aria-hidden />
          </span>
          <div className="flex-1">
            <h3 className="text-h3 text-teks">{aplikasiMobile.judul}</h3>
            <p className="mt-1 text-kecil text-teks-2 max-w-3xl">{aplikasiMobile.teks}</p>
          </div>
          <Tombol href={aplikasiMobile.tombol.href} varian="sekunder" panah className="shrink-0 w-full md:w-auto">
            {aplikasiMobile.tombol.label}
          </Tombol>
        </Reveal>

        <Reveal as="p" className="mt-6 flex items-start justify-center gap-2 text-sm text-teks-3 text-center max-w-3xl mx-auto">
          <Info size={16} aria-hidden className="mt-0.5 shrink-0" />
          <span>{harga.catatan}</span>
        </Reveal>
      </div>
    </section>
  );
}
