import { MotionConfig } from "framer-motion";
import Intro from "./components/Intro.jsx";
import CursorFollower from "./components/CursorFollower.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Work, { Gallery } from "./components/Work.jsx";
import About from "./components/About.jsx";
import TechStack from "./components/TechStack.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  return (
    // Animasi framer-motion tetap jalan walau "kurangi animasi" aktif (setting ini sering mati
    // tanpa sadar di Windows). Gerakan besar (parallax scroll, tirai, kursor) dimatikan per komponen.
    <MotionConfig reducedMotion="never">
      <Intro />
      <CursorFollower />
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <TechStack />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </MotionConfig>
  );
}
