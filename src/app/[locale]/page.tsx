import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import WhoWeAre from "@/components/sections/WhoWeAre";
import ProblemSection from "@/components/sections/ProblemSection";
import EcosystemJourney from "@/components/sections/EcosystemJourney";
import FourParticipants from "@/components/sections/FourParticipants";
import SmartGlove from "@/components/sections/SmartGlove";
import FutureDevices from "@/components/sections/FutureDevices";
import TrustSection from "@/components/sections/TrustSection";
import VisionSection from "@/components/sections/VisionSection";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhoWeAre />
        <ProblemSection />
        <EcosystemJourney />
        <FourParticipants />
        <SmartGlove />
        <FutureDevices />
        <TrustSection />
        <VisionSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
