import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LearnSection from "@/components/LearnSection";
import BenefitsSection from "@/components/BenefitsSection";
import TimingSection from "@/components/TimingSection";
import LocationsSection from "@/components/LocationsSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TestimonialsSection />
      <LearnSection />
      <BenefitsSection />
      <TimingSection />
      <LocationsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Index;
