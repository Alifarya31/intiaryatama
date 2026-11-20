import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/*
 * Gambar pratinjau saat tautan dibagikan (WhatsApp, LinkedIn, Facebook, X).
 * Dibangkitkan saat build dari data situs, jadi selalu sinkron dengan teks hero.
 */
export const alt = `${site.namaPerusahaan} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const { hero, layanan } = site;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#142b4a",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#0e1f36",
              border: "2px solid rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            <span>I</span>
            <span style={{ color: "#38bdf8" }}>A</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 32, fontWeight: 700 }}>{site.namaPerusahaan}</div>
            <div style={{ fontSize: 22, color: "#bac6d8" }}>{site.tagline}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2 }}>{hero.judul}</div>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, color: "#38bdf8" }}>
            {hero.judulSorotan}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {layanan.daftar.map((l) => (
            <div
              key={l.judul}
              style={{
                display: "flex",
                fontSize: 20,
                color: "#e6edf7",
                padding: "8px 16px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.22)",
              }}
            >
              {l.judul}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
