import { useTickingPrices } from "./hooks/useTickingPrices";
import { Navbar } from "./components/landing/Navbar";
import { Hero } from "./components/landing/Hero";
import { TickerBar } from "./components/landing/TickerBar";
import { StatsBand } from "./components/landing/StatsBand";
import { FeatureShowcase } from "./components/landing/FeatureShowcase";
import { LiveLookInside } from "./components/landing/LiveLookInside";
import { SupportedAssets } from "./components/landing/SupportedAssets";
import { CtaBand } from "./components/landing/CtaBand";
import { Footer } from "./components/landing/Footer";

export default function App() {
  const coins = useTickingPrices();

  return (
    <div className="relative min-h-screen">
      <a href="#features" className="skip-link sr-only">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <TickerBar coins={coins} />
        <StatsBand />
        <FeatureShowcase coins={coins} />
        <LiveLookInside coins={coins} />
        <SupportedAssets />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
