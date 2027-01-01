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
      aria-label={`${site.tombolKonsultasi} via WhatsApp ${site.labelTabBaru}`}
      tabIndex={tampil ? undefined : -1}
      aria-hidden={tampil ? undefined : true}
      className={`sm:hidden fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid place-items-center size-13 rounded-full bg-biru text-white ring-2 ring-white transition-opacity duration-200 ease-out ${
        tampil ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <IkonWhatsApp size={24} />
    </a>
  );
}
