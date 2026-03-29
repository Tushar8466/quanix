import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full min-h-screen">
      <Hero />
      <StatsSection />
      <FeaturesGrid />
      <Footer />
    </main>
  );
}
