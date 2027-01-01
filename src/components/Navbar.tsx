"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import TombolTema from "./TombolTema";
import Tombol from "./Tombol";

const BATAS_SCROLL = 8;

function langgananScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

/** Menandai section yang sedang terlihat di tengah layar (scroll spy). */
function useSectionAktif() {
  const [aktif, setAktif] = useState<string | null>(null);

  useEffect(() => {
    // #kontak ikut diamati: tidak punya tautan di menu, jadi saat terlihat
    // tidak ada yang disorot (sebelumnya "FAQ" tetap menyala).
    const sections = [...site.navigasi.map((item) => item.href), "#kontak"]
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setAktif(`#${entry.target.id}`);
        }
      },
      // Garis deteksi tipis di sekitar 40% tinggi layar
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));

    // Di atas (hero) atau di section tanpa tautan navigasi → tidak ada yang aktif
    const cekAtas = () => {
      if (window.scrollY < 120) setAktif(null);
    };
    window.addEventListener("scroll", cekAtas, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", cekAtas);
    };
  }, []);

  return aktif;
}

export default function Navbar() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  // Hanya re-render saat melewati batas, bukan di setiap event scroll.
  const sudahScroll = useSyncExternalStore(
    langgananScroll,
    () => window.scrollY > BATAS_SCROLL,
    () => false,
  );
  const aktif = useSectionAktif();
  const tutupMenu = () => setMenuTerbuka(false);

  useEffect(() => {
    if (!menuTerbuka) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuTerbuka(false);
    };
    // Menu mobile tidak relevan lagi bila layar melebar ke desktop
    const mq = window.matchMedia("(min-width: 80rem)");
    const onMq = () => mq.matches && setMenuTerbuka(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuTerbuka]);

  const bergaris = sudahScroll || menuTerbuka;

  return (
    <header className="fixed inset-x-0 top-0 z-50 isolate">
      {/* Latar redup di belakang menu mobile; klik untuk menutup */}
      <div
        aria-hidden
        onClick={tutupMenu}
        className={`xl:hidden fixed inset-0 -z-10 bg-navy-gelap/30 transition-opacity duration-200 ${
          menuTerbuka ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      {/* Latar navbar di layer sendiri: backdrop-filter di <header> akan
          menjadikannya containing block bagi elemen fixed di atas. */}
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-navbar backdrop-blur-md border-b transition-[border-color,box-shadow] duration-200 ${
          bergaris ? "border-garis shadow-kartu" : "border-transparent"
        }`}
      />
      <div className="kontainer h-16 md:h-[4.5rem] flex items-center justify-between gap-4">
        <a href="#beranda" className="flex items-center gap-2.5 min-w-0" onClick={tutupMenu} aria-label={`${site.namaPerusahaan} — kembali ke atas`}>
          <Image
            src="/logo.svg"
            alt=""
            width={36}
            height={36}
            priority
            className="size-9 shrink-0 rounded-[7px]"
          />
          <span className="flex flex-col min-w-0 leading-tight">
            <span className="text-[0.875rem] sm:text-[0.9375rem] font-bold tracking-tight text-teks truncate">
              {site.namaPerusahaan}
            </span>
            <span className="hidden sm:block text-xs text-teks-3 truncate">{site.tagline}</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {site.navigasi.map((item) => {
              const isAktif = aktif === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isAktif ? "location" : undefined}
                    className={`relative inline-flex items-center h-10 px-2.5 whitespace-nowrap rounded-tombol text-[0.9375rem] font-medium transition-colors duration-150 ${
                      isAktif ? "text-teks" : "text-teks-2 hover:text-teks hover:bg-permukaan-2"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute left-2.5 right-2.5 -bottom-px h-0.5 rounded-pil bg-biru origin-center transition-transform duration-200 ${
                        isAktif ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <TombolTema className="hidden sm:inline-flex" />
          {/* Dibungkus: kelas "hidden" bertabrakan dengan display bawaan <Tombol> */}
          <div className="hidden sm:block ml-1.5">
            <Tombol href="#kontak" onClick={tutupMenu}>
              {site.tombolNavbar}
            </Tombol>
          </div>
          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center size-11 -mr-2 rounded-tombol text-teks hover:bg-permukaan-2 transition-colors duration-150"
            aria-label={menuTerbuka ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuTerbuka}
            aria-controls="menu-mobile"
            onClick={() => setMenuTerbuka((v) => !v)}
          >
            {menuTerbuka ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menu mobile: panel di bawah navbar, transisi opacity + transform */}
      <nav
        id="menu-mobile"
        aria-label="Navigasi mobile"
        inert={!menuTerbuka}
        className={`xl:hidden absolute inset-x-0 top-full border-b border-garis bg-permukaan shadow-angkat max-h-[calc(100dvh-4rem)] overflow-y-auto origin-top transition-[opacity,translate] duration-200 ease-out ${
          menuTerbuka ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="kontainer py-3 flex flex-col">
          <ul className="flex flex-col">
            {site.navigasi.map((item) => {
              const isAktif = aktif === item.href;
              return (
                <li key={item.href} className="border-b border-garis last:border-b-0">
                  <a
                    href={item.href}
                    onClick={tutupMenu}
                    aria-current={isAktif ? "location" : undefined}
                    className={`flex items-center h-13 text-base font-medium transition-colors duration-150 ${
                      isAktif ? "text-tautan" : "text-teks hover:text-tautan"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="sm:hidden flex items-center justify-between py-2 mt-1 border-t border-garis">
            <span className="text-kecil text-teks-2">{site.tema.labelTombol}</span>
            <TombolTema className="inline-flex" />
          </div>
          <Tombol href="#kontak" onClick={tutupMenu} ukuran="lg" className="sm:hidden w-full mt-2 mb-2">
            {site.tombolNavbar}
          </Tombol>
        </div>
      </nav>
    </header>
  );
}
