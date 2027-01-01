import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StripBukti from "@/components/StripBukti";
import Tentang from "@/components/Tentang";
import Layanan from "@/components/Layanan";
import Portofolio from "@/components/Portofolio";
import Teknologi from "@/components/Teknologi";
import Keunggulan from "@/components/Keunggulan";
import Proses from "@/components/Proses";
import Harga from "@/components/Harga";
import Faq from "@/components/Faq";
import CtaBanner from "@/components/CtaBanner";
import Kontak from "@/components/Kontak";
import Footer from "@/components/Footer";
import { SkripMuncul } from "@/components/GerakanMasuk";
import WaMengambang from "@/components/WaMengambang";

/** Latar section bergantian putih dan abu; urutan nomor 01–08 ada di data/site.ts. */
export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-kecil focus:bg-biru focus:px-4 focus:py-2.5 focus:text-white focus:font-semibold"
      >
        Langsung ke konten
      </a>
      <Navbar />
      <main id="konten">
        <Hero />
        <StripBukti />
        <Tentang />
        <Layanan />
        <Portofolio />
        <Teknologi />
        <Keunggulan />
        <Proses />
        <Harga />
        <Faq />
        <CtaBanner />
        <Kontak />
      </main>
      <Footer />
      <WaMengambang />
      <SkripMuncul />
    </>
  );
}
