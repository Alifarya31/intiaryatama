"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { site, waLink } from "@/data/site";
import Tombol from "./Tombol";

const BATAS_SCROLL = 24;

/** true setelah halaman digulir melewati BATAS_SCROLL. */
function useSudahScroll() {
  const [sudah, setSudah] = useState(false);

  useEffect(() => {
    const cek = () => setSudah(window.scrollY > BATAS_SCROLL);
    // Ditunda satu frame: membaca scrollY saat hidrasi memaksa browser menghitung layout
    const id = requestAnimationFrame(cek);
    window.addEventListener("scroll", cek, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", cek);
    };
  }, []);

  return sudah;
}

/** id section yang sedang melewati 40% tinggi layar (scroll spy). */
function useSectionAktif() {
  const [aktif, setAktif] = useState<string | null>(null);

  useEffect(() => {
    // Semua section diamati, jadi section tanpa tautan menu mematikan sorotan.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAktif(`#${e.target.id}`);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("main > section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return aktif;
}

/**
 * Di beranda tautannya "#section" (scroll di tempat); di halaman lain beri
 * `dasar="/"` sehingga menjadi "/#section".
 */
export default function Navbar({ dasar = "" }: { dasar?: "" | "/" }) {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const header = useRef<HTMLElement>(null);
  const sudahScroll = useSudahScroll();
  const aktif = useSectionAktif();
  const tutupMenu = () => setMenuTerbuka(false);

  useEffect(() => {
    if (!menuTerbuka) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuTerbuka(false);
    };
    const onKlik = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenuTerbuka(false);
    };
    // Menu mobile tidak relevan lagi bila layar melebar ke desktop
    const mq = window.matchMedia("(min-width: 64rem)");
    const onMq = () => mq.matches && setMenuTerbuka(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onKlik);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onKlik);
      mq.removeEventListener("change", onMq);
    };
  }, [menuTerbuka]);

  return (
    // Hanya kapsulnya yang menerima klik; sisi kiri-kanan header tembus ke halaman
    <header
      ref={header}
      className="pointer-events-none fixed inset-x-0 top-3 lg:top-4 z-50 px-3 md:px-8 [view-transition-name:navbar]"
    >
      <div className="relative mx-auto max-w-[75rem]">
        <div
          className={`kapsul pointer-events-auto flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 rounded-full border border-[#e5e7eb] pl-5 pr-2.5 ${
            sudahScroll ? "h-14 kapsul-tegas" : "h-16"
          }`}
        >
          <a href={`${dasar}#beranda`} className="flex items-center gap-3 justify-self-start" onClick={tutupMenu}>
            <Image
              src="/logo-inti-aryatama-icon.svg"
              alt={site.namaPerusahaan}
              width={44}
              height={32}
              className="h-8 w-11 shrink-0"
            />
            <span aria-hidden className="flex flex-col whitespace-nowrap text-teks">
              <span className="text-base leading-tight font-bold tracking-tight">{site.namaPendek}</span>
              <span className="text-xs leading-tight font-medium text-teks-2">{site.namaLanjutan}</span>
            </span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.navigasi.map((item) => {
                const isAktif = aktif === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={`${dasar}${item.href}`}
                      aria-current={isAktif ? "location" : undefined}
                      className={`inline-flex items-center h-10 rounded-full px-3.5 text-kecil font-medium transition-colors duration-250 hover:text-biru ${
                        isAktif ? "bg-[#eef0f4] text-biru" : "text-teks"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Tombol href={waLink(site.pesanWa.umum)} wa bentuk="pil" className="max-lg:hidden justify-self-end">
            {site.tombolKonsultasi}
          </Tombol>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center size-11 shrink-0 rounded-full text-teks hover:bg-abu transition-colors duration-150"
            aria-label={menuTerbuka ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuTerbuka}
            aria-controls="menu-mobile"
            onClick={() => setMenuTerbuka((v) => !v)}
          >
            {menuTerbuka ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>

        <nav
          id="menu-mobile"
          aria-label="Navigasi mobile"
          hidden={!menuTerbuka}
          className="menu-kartu pointer-events-auto lg:hidden absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-[#e5e7eb] bg-putih p-3"
        >
          <ul>
            {site.navigasi.map((item) => (
              <li key={item.href}>
                <a
                  href={`${dasar}${item.href}`}
                  onClick={tutupMenu}
                  aria-current={aktif === item.href ? "location" : undefined}
                  className={`flex items-center h-12 rounded-full px-4 font-medium ${
                    aktif === item.href ? "bg-[#eef0f4] text-biru" : "text-teks"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Tombol href={waLink(site.pesanWa.umum)} wa bentuk="pil" onClick={tutupMenu} className="mt-3 w-full">
            {site.tombolKonsultasi}
          </Tombol>
        </nav>
      </div>
    </header>
  );
}
