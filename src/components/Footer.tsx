import Image from "next/image";
import { site, waLink } from "@/data/site";
import TahunBerjalan from "./TahunBerjalan";
import Tombol from "./Tombol";

const kelasTautan = "text-kecil text-on-navy-2 hover:text-on-navy transition-colors duration-150";
const kelasJudul = "text-sm font-semibold text-on-navy mb-4";

export default function Footer() {
  const { footer, kontak } = site;
  const navigasi = [...site.navigasi, ...site.navigasiFooterTambahan];
  // Tautan "#" (halaman belum ada) tidak ditampilkan agar tidak jadi link mati
  const tautanLegal = footer.tautanLegal.filter((item) => item.href !== "#");

  return (
    <footer className="bg-navy-gelap text-on-navy-2">
      <div className="kontainer pt-16 pb-10 md:pt-20 grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 lg:gap-8">
        <div className="col-span-2 lg:col-span-5 lg:pr-10">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="" width={36} height={36} className="size-9 rounded-[7px] ring-1 ring-on-navy/20" />
            <p className="text-base font-bold tracking-tight text-on-navy">{site.namaPerusahaan}</p>
          </div>
          <p className="mt-5 text-kecil text-on-navy-2 max-w-md">{footer.deskripsi}</p>
          <Tombol href={waLink(site.pesanWa.umum)} eksternal varian="wa" ikonKiri="wa" className="mt-7">
            {site.tombolNavbar}
          </Tombol>
        </div>

        <nav aria-label="Navigasi footer" className="lg:col-span-2">
          <p className={kelasJudul}>{footer.judulNavigasi}</p>
          <ul className="flex flex-col gap-3">
            {navigasi.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={kelasTautan}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className={kelasJudul}>{footer.judulLayanan}</p>
          <ul className="flex flex-col gap-3">
            {site.layanan.daftar.map((l) => (
              <li key={l.judul}>
                <a href={l.detail ?? "#layanan"} className={kelasTautan}>
                  {l.judul}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <address className="col-span-2 lg:col-span-3 not-italic">
          <p className={kelasJudul}>{footer.judulKontak}</p>
          <ul className="flex flex-col gap-3">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={kelasTautan}>
                WhatsApp: {kontak.whatsappTampil}
              </a>
            </li>
            <li>
              <a href={`mailto:${kontak.email}`} className={`${kelasTautan} break-words`}>
                {/* Bila tidak muat, email patah sebelum "@", bukan di tengah kata */}
                {kontak.email.split("@")[0]}
                <wbr />@{kontak.email.split("@")[1]}
              </a>
            </li>
            <li className="text-kecil text-on-navy-2">{kontak.alamat}</li>
          </ul>
        </address>
      </div>

      <div className="kontainer">
        <div className="py-6 border-t border-on-navy/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-on-navy-3 text-center sm:text-left">
          <div className="flex flex-col gap-1.5">
            <p className="text-pretty">
              {site.namaPerusahaan} · {footer.labelNib} {kontak.nib} · {footer.statusPajak}
            </p>
            <p>
              © <TahunBerjalan /> {site.namaPerusahaan}. {footer.hakCipta}
            </p>
          </div>
          {tautanLegal.length > 0 && (
            <ul className="flex gap-5">
              {tautanLegal.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-on-navy transition-colors duration-150">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
