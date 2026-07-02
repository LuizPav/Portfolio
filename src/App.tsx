import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About/About";
import TechStack from "./components/TechStack/TechStack";
import Experience from "./components/Experience/Experience";
import ProjectsCarousel from "./components/Projects/ProjectsCarousel";
import Footer from "./components/Footer";

export default function App() {
  const [isLight, setIsLight] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light";
  });

  const [lang, setLang] = useState<"en" | "pt">(() => {
    const saved = localStorage.getItem("lang");
    return saved === "en" ? "en" : "pt";
  });

  // Sync theme with document class
  useEffect(() => {
    if (isLight) {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  }, [isLight]);

  const toggleLang = () => {
    const nextLang = lang === "en" ? "pt" : "en";
    setLang(nextLang);
    localStorage.setItem("lang", nextLang);
  };

  // Spring-smoothed mouse follow positions for ambient glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 250, mass: 0.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Offset position by half the size of the glow circle (150px) to keep it centered
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-screen text-text-primary bg-bg-primary font-sans selection:bg-accent-primary selection:text-zinc-950 transition-colors duration-300">
      {/* Desktop Mouse Trail Glow */}
      <motion.div
        className="hidden md:block fixed w-[300px] h-[300px] rounded-full bg-accent-primary/5 blur-[90px] pointer-events-none z-50"
        style={{
          x: glowX,
          y: glowY,
        }}
      />

      {/* Global Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-custom)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-custom)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none z-0" />

      {/* Content Components */}
      <div className="relative z-10">
        <Navbar
          isLight={isLight}
          toggleTheme={() => setIsLight(!isLight)}
          lang={lang}
          toggleLang={toggleLang}
        />
        <main>
          <Hero lang={lang} />
          <About lang={lang} />
          <TechStack lang={lang} />
          <Experience lang={lang} />
          <ProjectsCarousel lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </div>
  );
}
