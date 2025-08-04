import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";
import FloatingBookButton from "@/components/FloatingBookButton";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Gallery onImageClick={(src) => {
        window.dispatchEvent(new CustomEvent('openLightbox', { detail: { src } }));
      }} />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingBookButton />
      <Lightbox />
    </div>
  );
}
