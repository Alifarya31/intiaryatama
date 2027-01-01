import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  // "optional": bila font terlambat, halaman tetap memakai font cadangan sampai kunjungan
  // berikutnya. Dengan "swap", judul hero bisa berganti baris dan menggeser halaman (CLS).
  display: "optional",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  applicationName: site.namaPerusahaan,
  keywords: site.seo.keywords,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    siteName: site.namaPerusahaan,
    url: "/",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

/** Data terstruktur (schema.org) agar mesin pencari mengenali identitas perusahaan. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.namaPerusahaan,
  url: site.url,
  logo: `${site.url}/logo-inti-aryatama.png`,
  description: site.seo.description,
  telephone: `+${site.kontak.whatsappNomor}`,
  email: site.kontak.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.kontak.kota,
    addressRegion: site.kontak.provinsi,
    addressCountry: "ID",
  },
  areaServed: "ID",
  makesOffer: site.layanan.daftar.map((l) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: l.judul,
      description: l.deskripsi,
      ...(site.layananUtama.sistem.ikon.includes(l.ikon) && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: site.layananUtama.sistem.labelModul,
          itemListElement: site.layananUtama.sistem.modul.map((m) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `${m.singkatan} (${m.nama})`, description: m.deskripsi },
          })),
        },
      }),
    },
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="bg-putih font-sans text-isi text-teks antialiased">{children}</body>
    </html>
  );
}
