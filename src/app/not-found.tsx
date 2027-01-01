import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Tombol from "@/components/Tombol";
import { site } from "@/data/site";

export const metadata: Metadata = { title: site.halaman404.judul };

/** Halaman 404. Tautan menu mengarah ke /#section di beranda. */
export default function NotFound() {
  const { halaman404 } = site;

  return (
    <>
      <Navbar dasar="/" />
      <main className="bg-abu pt-16 md:pt-20">
        <div className="kontainer seksi min-h-[60vh]">
          <h1 className="text-h2 text-teks">{halaman404.judul}</h1>
          <p className="mt-4 max-w-xl text-lead text-teks-2">{halaman404.deskripsi}</p>
          <Tombol href="/" className="mt-8">
            {halaman404.tombol}
          </Tombol>
        </div>
      </main>
      <Footer dasar="/" />
    </>
  );
}
