import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import Services from "./components/services/Services";
import Porto from "./components/portfolio/Portfolio";
import TechMarquee from "./components/tech/TechMarquee";
import Process from "./components/process/Process";
import Stats from "./components/stats/Stats";
import ContactSection from "./components/contact/ContactSection";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <Services />
      <Porto />
      <TechMarquee />
      <Process />
      <Stats />
      <ContactSection />
      <Footer />
    </main>
  );
}
