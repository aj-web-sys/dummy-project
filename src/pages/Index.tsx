import FloatingPetals from "@/components/FloatingPetals";
import HeroSection from "@/components/HeroSection";
import NameSection from "@/components/NameSection";
import ValentineProposal from "@/components/ValentineProposal";
import AnshSection from "@/components/AnshSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <FloatingPetals />
      <HeroSection />
      <NameSection />
      <ValentineProposal />
      <AnshSection />
      <Footer />
    </main>
  );
};

export default Index;
