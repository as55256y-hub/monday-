import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DoctorSection from "@/components/DoctorSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <DoctorSection />
      <ServicesSection />
      <TestimonialsSection />
      <Footer />
      <WhatsAppFab />
    </main>
  );
};

export default Index;
