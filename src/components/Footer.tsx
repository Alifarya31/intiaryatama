import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, type LucideIcon } from "lucide-react";
import { site, waLink } from "@/data/site";
import TahunBerjalan from "./TahunBerjalan";

const kelasTautan =
  "inline-block py-1 text-kecil decoration-white/40 underline-offset-4 transition-colors duration-150 hover:text-on-navy hover:underline";
const kelasJudul = "mb-2 text-caption font-semibold uppercase tracking-[0.08em] text-on-navy";

/** `dasar="/"` untuk halaman selain beranda, lihat Navbar. */
export default function Footer({ dasar = "" }: { dasar?: "" | "/" }) {
  const { footer, kontak, socials } = site;

  return (
    <footer className="bg-navy text-on-navy-2">
      <div className="kontainer grid grid-cols-2 gap-x-8 gap-y-8 pt-12 pb-8 lg:grid-cols-[1fr_max-content_max-content_max-content] lg:gap-x-10 lg:pt-16 lg:pb-12 xl:grid-cols-[1.4fr_1fr_1fr_1.2fr] xl:gap-x-8">
        <div className="max-md:col-span-2">
          <Image
            src="/logo-inti-aryatama-putih.svg"
            alt={site.namaPerusahaan}
            width={124}
            height={121}
            className="h-auto w-31"
          />
          <p className="mt-4 max-w-sm text-kecil text-pretty">{footer.deskripsi}</p>
          {socials.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-5">
              {socials.map((m) => (
                <li key={m.href}>
                  <TautanLuar href={m.href}>{m.label}</TautanLuar>
                </li>
              ))}
            </ul>
          )}
        </div>

        <KolomTautan
          judul={footer.judulLayanan}
          tautan={footer.layanan.map((label) => ({ label, href: `${dasar}#layanan` }))}
        />
        <KolomTautan
          judul={footer.judulNavigasi}
          tautan={footer.navigasi.map((n) => ({ label: n.label, href: `${dasar}${n.href}` }))}
        />

        <address className="not-italic max-md:col-span-2">
          <p className={kelasJudul}>{footer.judulKontak}</p>
          <ul>
            <BarisKontak ikon={MessageCircle}>
              <TautanLuar href={waLink()}>
                <span className="sr-only">WhatsApp </span>
                {footer.whatsappTampil}
              </TautanLuar>
            </BarisKontak>
            <BarisKontak ikon={Mail}>
              <a href={`mailto:${kontak.email}`} className={kelasTautan}>
                {kontak.email}
              </a>
            </BarisKontak>
            <BarisKontak ikon={MapPin}>
              <span className="inline-block py-1 text-kecil">{kontak.alamat}</span>
            </BarisKontak>
          </ul>
        </address>
      </div>

      <div className="kontainer">
        <div className="flex flex-col items-start gap-3 border-t border-garis-navy py-5 text-caption lg:flex-row lg:items-center lg:justify-between">
          <p>
            {site.namaPerusahaan} · {footer.labelNib} {kontak.nib} · {footer.statusPajak}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p>
              © <TahunBerjalan /> {site.namaPerusahaan}
            </p>
            <a
              href={`${dasar}#beranda`}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-garis-navy px-4 font-semibold text-on-navy transition-colors duration-250 hover:bg-white hover:text-navy"
            >
              {footer.keAtas}
              <ArrowUp size={14} strokeWidth={1.75} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function KolomTautan({ judul, tautan }: { judul: string; tautan: { label: string; href: string }[] }) {
  return (
    <nav aria-label={judul}>
      <p className={kelasJudul}>{judul}</p>
      <ul>
        {tautan.map((t) => (
          <li key={t.label}>
            <a href={t.href} className={kelasTautan}>
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function BarisKontak({ ikon: Ikon, children }: { ikon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2.5">
      <Ikon size={16} strokeWidth={1.75} aria-hidden className="shrink-0" />
      {children}
    </li>
  );
}

/** Tautan yang membuka tab baru, ditandai ikon ↗. */
function TautanLuar({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={kelasTautan}>
      {children}
      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden className="ml-1 inline align-[-2px]" />
      <span className="sr-only">{site.labelTabBaru}</span>
    </a>
  );
}
