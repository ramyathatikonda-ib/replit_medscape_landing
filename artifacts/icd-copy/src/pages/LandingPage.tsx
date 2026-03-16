import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DebateSection from "@/components/DebateSection";
import QNASection from "@/components/QNASection";
import CommentsSection from "@/components/CommentsSection";
import ReferencesSection from "@/components/ReferencesSection";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Roboto', sans-serif" }}>
      <Header />
      <HeroSection />
      <DebateSection />
      <QNASection />
      <CommentsSection />
      <ReferencesSection />
      <Footer />
    </div>
  );
}
