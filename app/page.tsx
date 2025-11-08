import Image from "next/image";
import HeroSection from "./components/HeroSection/page";
import Stats from "./components/Stats/page";
import FeatureSections from "./components/Feature/page";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <Stats />
      <FeatureSections />
    </main>
  );
}
