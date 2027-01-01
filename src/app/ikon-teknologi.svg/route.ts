import { idIkon, ikonTeknologi } from "@/components/ikonTeknologi";

/**
 * Sprite logo teknologi, dibuat sekali saat build. Berkas terpisah supaya
 * bentuk logo tidak ikut terkirim (dua kali) di dalam HTML halaman.
 */
export function GET() {
  const simbol = Object.entries(ikonTeknologi)
    .map(([nama, ikon]) => `<symbol id="${idIkon(nama)}" viewBox="0 0 24 24"><path d="${ikon?.path}"/></symbol>`)
    .join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${simbol}</svg>`, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" },
  });
}
