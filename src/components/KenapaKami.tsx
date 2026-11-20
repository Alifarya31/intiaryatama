import { Handshake, LifeBuoy, ListChecks, MousePointerClick, Target, type LucideIcon } from "lucide-react";
import { site, waLink } from "@/data/site";
import SectionHeader from "./SectionHeader";
import Tombol from "./Tombol";
import { Stagger, StaggerItem } from "./motion";

const ikon: Record<(typeof site.kenapaKami.poin)[number]["ikon"], LucideIcon> = {
  target: Target,
  pengguna: MousePointerClick,
  struktur: ListChecks,
  komunikasi: Handshake,
  dukungan: LifeBuoy,
};

export default function KenapaKami() {
  const { kenapaKami } = site;

  return (
    <section aria-labelledby="judul-kenapa" className="seksi relative isolate overflow-clip bg-navy">
      {/* Garis tipis bernuansa blueprint di sudut (dekoratif) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_60%_70%_at_0%_100%,black,transparent_70%)]"
      />

      <div className="kontainer grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              id="judul-kenapa"
              tone="gelap"
              rata="kiri"
              badge={kenapaKami.badge}
              judul={kenapaKami.judul}
              deskripsi={kenapaKami.deskripsi}
              className="mb-0"
            >
              <Tombol href={waLink(site.pesanWa.umum)} eksternal varian="terang" ikonKiri="wa" ukuran="lg" className="mt-9 w-full sm:w-auto">
                {kenapaKami.tombol}
              </Tombol>
            </SectionHeader>
          </div>
        </div>

        <Stagger as="ul" className="lg:col-span-7 flex flex-col">
          {kenapaKami.poin.map((p, i) => {
            const Ikon = ikon[p.ikon];
            return (
              <StaggerItem
                as="li"
                key={p.judul}
                className={`flex gap-5 py-7 ${i > 0 ? "border-t border-on-navy/12" : "pt-0 lg:pt-2"} last:pb-0`}
              >
                <span className="grid place-items-center size-12 shrink-0 rounded-tombol bg-on-navy/8 ring-1 ring-on-navy/12 text-aksen">
                  <Ikon size={22} strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="text-h3 text-on-navy">{p.judul}</h3>
                  <p className="mt-1.5 text-isi text-on-navy-2">{p.teks}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
