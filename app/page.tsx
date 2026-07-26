import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Services from "./components/services/Services";
import Porto from "./components/portfolio/Portfolio";
import TechMarquee from "./components/tech/TechMarquee";
import Process from "./components/process/Process";
import Stats from "./components/stats/Stats";
import ContactSection from "./components/contact/ContactSection";
import Footer from "./components/layout/Footer";
import Pricing from "./components/Pricing";
import Testimonials from "./components/testimonial/Testimonial";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <About/>
      <Services />
      <Porto />
      <TechMarquee />
      <Pricing/>
      <Process />
      <Testimonials/>
      <Stats />
      <ContactSection />
      <Footer />
    </main>
  );
}
