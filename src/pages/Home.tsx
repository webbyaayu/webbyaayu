import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectCarousel from '@/components/ProjectCarousel';
import About from '@/components/About';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Home() {
  const ref = useScrollReveal();

  return (
    <div ref={ref}>
      <Navbar />
      <main>
        <Hero />
        <ProjectCarousel />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
