import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site, waLink } from "@/data/site";
import TahunBerjalan from "./TahunBerjalan";

const kelasTautan = "inline-block py-1 text-kecil text-on-navy-2 hover:text-on-navy transition-colors duration-150";
const kelasJudul = "mb-3 font-semibold text-on-navy";

/** `dasar="/"` untuk halaman selain beranda, lihat Navbar. */
export default function Footer({ dasar = "" }: { dasar?: "" | "/" }) {
  const { footer, kontak } = site;
  const [emailNama, emailDomain] = kontak.email.split("@");

  return (
    <footer className="bg-navy text-on-navy-2">
      <div className="kontainer py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
        <div className="md:col-span-5">
          <Image
            src="/logo-inti-aryatama-putih.svg"
            alt={site.namaPerusahaan}
            width={144}
            height={140}
            className="h-35 w-36"
          />
          <p className="mt-5 max-w-md text-kecil">{footer.deskripsi}</p>
        </div>

        <nav aria-label="Navigasi footer" className="md:col-span-3 lg:col-start-7">
          <p className={kelasJudul}>{footer.judulNavigasi}</p>
          <ul className="grid grid-cols-2 md:max-lg:grid-cols-1 gap-x-6 gap-y-1">
            {[...site.navigasi, ...site.navigasiFooterTambahan].map((item) => (
              <li key={item.href}>
                <a href={`${dasar}${item.href}`} className={kelasTautan}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="md:col-span-4 lg:col-span-3 not-italic">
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
            {footer.mediaSosial.map((m) => (
              <li key={m.href}>
                <TautanLuar href={m.href}>{m.label}</TautanLuar>
              </li>
            ))}
          </ul>
        </address>
      </div>

      <div className="kontainer">
        <div className="py-7 border-t border-garis-navy flex flex-col lg:flex-row lg:justify-between gap-2 text-sm">
          <p>
            {site.namaPerusahaan} · {footer.labelNib} {kontak.nib} · {footer.statusPajak}
          </p>
          <p>
            © <TahunBerjalan /> {site.namaPerusahaan}. {footer.hakCipta}
          </p>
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
