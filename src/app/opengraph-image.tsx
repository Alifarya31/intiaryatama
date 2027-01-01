import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/*
 * Gambar pratinjau saat tautan dibagikan (WhatsApp, LinkedIn, Facebook, X).
 * Dibangkitkan saat build dari data situs, jadi selalu sinkron dengan teks hero.
 */
export const alt = `${site.namaPerusahaan} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { hero, layanan } = site;
  const svg = await readFile(join(process.cwd(), "public/logo-inti-aryatama-putih.svg"), "base64");
  const logo = `data:image/svg+xml;base64,${svg}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          background: "#0b1220",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- dirender ImageResponse, bukan browser */}
          <img src={logo} alt="" width={154} height={150} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 32, fontWeight: 700 }}>{site.namaPerusahaan}</div>
            <div style={{ fontSize: 22, color: "rgba(233,239,246,0.76)" }}>{site.tagline}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.15, letterSpacing: -2 }}>
            {`${hero.judul} ${hero.judulAksen}`}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {[...layanan.daftar.map((l) => l.judul), layanan.enterprise.judul].map((judul) => (
            <div
              key={judul}
              style={{
                display: "flex",
                fontSize: 18,
                color: "#e9eff6",
                padding: "8px 14px",
                borderRadius: 6,
                border: "1px solid rgba(255,255,255,0.22)",
              }}
            >
              {judul}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
