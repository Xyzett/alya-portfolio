import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  return (
    <>
      <div className="blur blur1"></div>
      <div className="blur blur2"></div>

      <Navbar />
      <Hero />
      <About />
      <Skills />

      {/* Contact & Footer sengaja ditaruh di dalam section Projects,
          sama seperti versi HTML lama, supaya padding/layout-nya tetap sama. */}
      <Projects>
        <Contact />
        <Footer />
      </Projects>

      <Chatbot />
    </>
  );
}
