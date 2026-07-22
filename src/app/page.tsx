import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CompanyOverview from "@/components/CompanyOverview";
import Statistics from "@/components/Statistics";
import TrackingSolutions from "@/components/TrackingSolutions";
import IndustrialIot from "@/components/IndustrialIot";
import AiSolutions from "@/components/AiSolutions";
import VideoSurveillance from "@/components/VideoSurveillance";
import ProductShowcase from "@/components/ProductShowcase";
import DashboardShowcase from "@/components/DashboardShowcase";
import LiveDashboard from "@/components/LiveDashboard";
import Industries from "@/components/Industries";
import ClientLogos from "@/components/ClientLogos";
import PakistanCoverage from "@/components/PakistanCoverage";
import RecoveryForce from "@/components/RecoveryForce";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <CompanyOverview />
      <Statistics />
      <TrackingSolutions />
      <IndustrialIot />
      <AiSolutions />
      <VideoSurveillance />
      <ProductShowcase />
      <DashboardShowcase />
      <LiveDashboard />
      <Industries />
      <ClientLogos />
      <PakistanCoverage />
      <RecoveryForce />
      <CTA />
      <Footer />
      <BackToTop />
    </main>
  );
}
