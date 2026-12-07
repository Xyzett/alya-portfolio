import { MotionConfig } from "framer-motion";
import Intro from "./components/Intro.jsx";
import CursorFollower from "./components/CursorFollower.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Work from "./components/Work.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  return (
    // reducedMotion="user": kalau "kurangi animasi" aktif, framer-motion mematikan gerakan otomatis
    <MotionConfig reducedMotion="user">
      <Intro />
      <CursorFollower />
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </MotionConfig>
  );
}
