import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site, waLink } from "@/data/site";
import TahunBerjalan from "./TahunBerjalan";

const kelasTautan = "inline-block py-1 text-kecil text-on-navy-2 hover:text-on-navy transition-colors duration-150";
const kelasJudul = "mb-4 text-kecil font-semibold text-on-navy";

/** `dasar="/"` untuk halaman selain beranda, lihat Navbar. */
export default function Footer({ dasar = "" }: { dasar?: "" | "/" }) {
  const { footer, kontak, layanan, socials } = site;
  const [emailNama, emailDomain] = kontak.email.split("@");

  return (
    <footer className="bg-navy text-on-navy-2">
      <div className="kontainer pt-16 pb-12 lg:pt-24 lg:pb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1.3fr_1fr_1.2fr] gap-x-8 gap-y-12">
        <div>
          <Image
            src="/logo-inti-aryatama-putih.svg"
            alt={site.namaPerusahaan}
            width={144}
            height={140}
            className="h-35 w-36"
          />
          <p className="mt-6 max-w-sm text-kecil">{footer.deskripsi}</p>
          {socials.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5">
              {socials.map((m) => (
                <li key={m.href}>
                  <TautanLuar href={m.href}>{m.label}</TautanLuar>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label={footer.judulLayanan}>
          <p className={kelasJudul}>{footer.judulLayanan}</p>
          <ul className="flex flex-col gap-1">
            {layanan.daftar.map((l) => (
              <li key={l.judul}>
                <a href={`${dasar}#layanan`} className={kelasTautan}>
                  {l.judul}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={footer.judulNavigasi}>
          <p className={kelasJudul}>{footer.judulNavigasi}</p>
          <ul className="flex flex-col gap-1">
            {[...site.navigasi, ...site.navigasiFooterTambahan].map((item) => (
              <li key={item.href}>
                <a href={`${dasar}${item.href}`} className={kelasTautan}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <p className={kelasJudul}>{footer.judulKontak}</p>
          <ul className="flex flex-col gap-1">
            <li>
              <TautanLuar href={waLink()}>
                WhatsApp: <span className="whitespace-nowrap">{kontak.whatsappTampil}</span>
              </TautanLuar>
            </li>
            <li>
              <a href={`mailto:${kontak.email}`} className={`${kelasTautan} max-w-full break-words`}>
                {emailNama}
                <wbr />@{emailDomain}
              </a>
            </li>
            <li className="py-1 text-kecil">{kontak.alamat}</li>
          </ul>
        </address>
      </div>

      <div className="kontainer">
        <div className="flex flex-col lg:flex-row lg:items-center gap-x-8 gap-y-3 border-t border-garis-navy py-6 text-caption">
          <p className="lg:mr-auto">
            {site.namaPerusahaan} · {footer.labelNib} {kontak.nib} · {footer.statusPajak}
          </p>
          <p>
            © <TahunBerjalan /> {site.namaPerusahaan}. {footer.hakCipta}
          </p>
          <a
            href={`${dasar}#beranda`}
            className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-garis-navy px-4 font-semibold text-on-navy transition-colors duration-250 hover:bg-white hover:text-navy"
          >
            {footer.keAtas}
            <ArrowUp size={15} strokeWidth={1.75} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Tautan yang membuka tab baru, ditandai ikon ↗. */
function TautanLuar({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={kelasTautan}>
      {children}
      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden className="ml-1 inline align-[-2px]" />
      <span className="sr-only">{site.labelTabBaru}</span>
    </a>
  );
}
