"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { site, waLink } from "@/data/site";
import IkonWhatsApp from "./IkonWhatsApp";

function langgananScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

/**
 * Tombol WhatsApp mengambang, khusus HP (< 640px), karena di HP tombol CTA
 * navbar tersembunyi di dalam menu. Muncul setelah melewati hero dan
 * disembunyikan saat section Kontak / footer terlihat agar tidak menutupi formulir.
 */
export default function WaMengambang() {
  const lewatHero = useSyncExternalStore(
    langgananScroll,
    () => window.scrollY > window.innerHeight * 0.8,
    () => false,
  );
  const [areaKontak, setAreaKontak] = useState(false);

  useEffect(() => {
    const terlihat = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) terlihat.add(e.target);
        else terlihat.delete(e.target);
      }
      setAreaKontak(terlihat.size > 0);
    });
    document.querySelectorAll("#kontak, footer").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const tampil = lewatHero && !areaKontak;

  return (
    <a
      href={waLink(site.pesanWa.umum)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.tombolNavbar} via WhatsApp`}
      tabIndex={tampil ? undefined : -1}
      aria-hidden={tampil ? undefined : true}
      className={`sm:hidden fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex items-center gap-2 h-13 pl-4 pr-5 rounded-pil bg-wa text-on-wa font-semibold shadow-angkat transition-[opacity,translate] duration-200 ease-out ${
        tampil ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <IkonWhatsApp size={22} />
      <span>{site.tombolNavbar}</span>
    </a>
  );
}
