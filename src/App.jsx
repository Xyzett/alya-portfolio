import { useLayoutEffect } from "react";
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
import ProjectDetail from "./components/ProjectDetail.jsx";
import { useLocation } from "./router.jsx";

function Home() {
  return (
    <>
      <Intro />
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
    </>
  );
}

export default function App() {
  const loc = useLocation();
  const slug = loc.path.match(/^\/project\/([^/]+)\/?$/)?.[1];

  // atur posisi scroll tiap pindah halaman
  useLayoutEffect(() => {
    if (slug) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const saved = history.state?.scrollY;
    const id = loc.hash.slice(1);
    const go = () => {
      const el = id && document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "instant" });
      else if (typeof saved === "number") window.scrollTo({ top: saved, behavior: "instant" });
    };
    go();
    // gambar yang baru ke-load bisa geser layout: pas-in lagi sekali
    const t = setTimeout(go, 350);
    return () => clearTimeout(t);
  }, [loc.key, slug, loc.hash]);

  return (
    // Full animasi apa pun setting "kurangi animasi" di OS (keputusan pemilik web)
    <MotionConfig reducedMotion="never">
      <CursorFollower />
      {slug ? <ProjectDetail key={slug} slug={slug} /> : <Home />}
      <Chatbot />
    </MotionConfig>
  );
}
