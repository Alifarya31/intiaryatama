import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Keunggulan from "@/components/Keunggulan";
import Tentang from "@/components/Tentang";
import Layanan from "@/components/Layanan";
import Erp from "@/components/Erp";
import Portofolio from "@/components/Portofolio";
import KenapaKami from "@/components/KenapaKami";
import Harga from "@/components/Harga";
import Proses from "@/components/Proses";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import Kontak from "@/components/Kontak";
import Footer from "@/components/Footer";
import WaMengambang from "@/components/WaMengambang";

export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-tombol focus:bg-biru focus:px-4 focus:py-2.5 focus:text-on-biru focus:font-semibold"
      >
        Langsung ke konten
      </a>
      <Navbar />
      <main id="konten">
        <Hero />
        <Keunggulan />
        <Tentang />
        <Layanan />
        <Erp />
        <Portofolio />
        <KenapaKami />
        <Harga />
        <Proses />
        <CtaBanner />
        <Faq />
        <Kontak />
      </main>
      <Footer />
      <WaMengambang />
    </>
  );
}
