import { Routes, Route } from "react-router-dom";
import { useTickingPrices } from "./hooks/useTickingPrices";
import { Navbar } from "./components/landing/Navbar";
import { Hero } from "./components/landing/Hero";
import { StatsBand } from "./components/landing/StatsBand";
import { FeatureShowcase } from "./components/landing/FeatureShowcase";
import { LiveLookInside } from "./components/landing/LiveLookInside";
import { SupportedAssets } from "./components/landing/SupportedAssets";
import { CtaBand } from "./components/landing/CtaBand";
import { Footer } from "./components/landing/Footer";
import { SignUpPage } from "./pages/SignUpPage";

function LandingPage() {
  const coins = useTickingPrices();

  return (
    <div className="relative min-h-screen">
      <a href="#features" className="skip-link sr-only">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero coins={coins} />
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

export default function App() {
  return (
    <Routes>
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
