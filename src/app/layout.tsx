import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { site } from "@/data/site";
import { skripTema } from "@/lib/tema";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

/** Data terstruktur (schema.org) agar mesin pencari mengenali identitas perusahaan. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.namaPerusahaan,
  url: site.url,
  logo: `${site.url}/logo.svg`,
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
    itemOffered: { "@type": "Service", name: l.judul, description: l.deskripsi },
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: skrip tema mengubah atribut <html> sebelum hidrasi
    <html
      lang="id"
      className={`${plusJakartaSans.variable} scroll-smooth motion-reduce:scroll-auto`}
      suppressHydrationWarning
    >
      <head>
        {/* Terapkan tema sebelum render pertama agar tidak ada kedipan warna */}
        <script dangerouslySetInnerHTML={{ __html: skripTema }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="bg-latar font-sans text-isi text-teks antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
