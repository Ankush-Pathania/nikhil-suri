import {
  About,
  Achievements,
  Contact,
  GangstaTrading,
  Hero,
  TradingJourney,
} from "@/components/home";
import { MotionProvider } from "@/components/motion";

export default function HomePage() {
  return (
    <MotionProvider>
      <main className="min-h-screen bg-bg-deep text-text-primary">
        <Hero />
        <About />
        <TradingJourney />
        <GangstaTrading />
        <Achievements />
        <Contact />
      </main>
    </MotionProvider>
  );
}
