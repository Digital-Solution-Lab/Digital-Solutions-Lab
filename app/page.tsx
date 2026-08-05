import Navbar from "@/components/layout/navbar";
import Hero from "@/components/home/hero";
import Applications from "@/components/home/applications";
import InnovationHub from "@/components/home/innovation-hub";
import Stats from "@/components/home/stats";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Applications />
      <InnovationHub />
      <Stats />
      <Footer />
    </>
  );
}