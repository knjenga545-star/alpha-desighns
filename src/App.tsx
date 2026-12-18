import { useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  Footer,
  Header,
  Rail,
  Ticker,
  WhatsAppFab,
  WhatsAppToast,
} from "./components/Chrome";
import { Hero, Offer, Process, Services } from "./components/Sections";
import Contact from "./components/Contact";

export default function App() {
  const [service, setService] = useState("");

  const pick = (title: string) => {
    setService(title);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-void lg:pl-14">
        <Rail />
        <Header />

        <main>
          <Hero />
          <Ticker />
          <Services onPick={pick} />
          <Process />
          <Offer onPick={pick} />
          <Contact service={service} setService={setService} />
        </main>

        <Footer />
      </div>

      <WhatsAppFab />
      <WhatsAppToast />
    </MotionConfig>
  );
}
