import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import ProjectCard, { type ProjectData } from "./ProjectCard";

export default function ProjectsCarousel({ lang }: { lang: "en" | "pt" }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const projects: ProjectData[] = [
    {
      id: 1,
      title: "Synesthesia Vision Web",
      description:
        lang === "en"
          ? "Official website for the SynesthesiaVision project. Serves as a digital hub for communicating project news and updates. Includes a secure backend CRUD administration dashboard for team managers."
          : "Website oficial do projeto SynesthesiaVision. Funciona como um portal digital para divulgar novidades e atualizações do projeto. Inclui um painel administrativo CRUD seguro no backend para gerentes da equipe.",
      tags: ["React", "Vite", "Tailwind", "Django REST"],
      linkText: lang === "en" ? "Visit Website" : "Visitar Website",
      linkUrl: "https://labgeo3.recife.ifpe.edu.br/synesthesia",
      type: "web",
      glowColor: "bg-accent-primary",
    },
    {
      id: 2,
      title: "Synesthesia Vision App",
      description:
        lang === "en"
          ? "Android client app integrated via low-energy Bluetooth (BLE) directly to the sensory hardware device. Provides real-time obstacle alert notifications, environmental sensing data, and user autonomy."
          : "Aplicativo cliente Android integrado via Bluetooth de baixa energia (BLE) diretamente ao hardware sensorial. Oferece notificações de alerta de obstáculos em tempo real, dados de sensoriamento do ambiente e autonomia ao usuário.",
      tags: ["React Native", "Expo", "Bluetooth LE", "NestJS"],
      linkText: lang === "en" ? "View on Play Store" : "Ver na Play Store",
      linkUrl:
        "https://play.google.com/store/apps/details?id=com.grendes.SynesthesiaVisionApp&pcampaignid=web_share",
      type: "app",
      glowColor: "bg-accent-secondary",
    },
  ];

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.3 },
      },
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + projects.length) % projects.length
    );
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Swipe detection threshold
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-bg-primary">
      {/* Accent glow behind carousel */}
      <div className="absolute right-1/4 top-1/3 w-80 h-80 rounded-full bg-accent-primary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-accent-primary uppercase"
          >
            Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary mt-2"
          >
            {lang === "en" ? (
              <>
                Featured <span className="text-accent-primary">Projects</span>
              </>
            ) : (
              <>
                Projetos em <span className="text-accent-primary">Destaque</span>
              </>
            )}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-lg sm:max-w-xl mx-auto">
          {/* Main Card Viewport */}
          <div className="relative overflow-hidden min-h-[465px] px-2 pt-2">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(_, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) {
                    handleNext();
                  } else if (swipe > swipeConfidenceThreshold) {
                    handlePrev();
                  }
                }}
                className="w-full cursor-grab active:cursor-grabbing"
              >
                <ProjectCard project={projects[currentIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6">
            {/* Left Button */}
            <motion.button
              onClick={handlePrev}
              className="p-3 rounded-2xl bg-bg-secondary border border-border-custom text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all shadow-md cursor-pointer"
              aria-label="Previous Project"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft size={20} />
            </motion.button>

            {/* Dots indicators */}
            <div className="flex items-center gap-2">
              {projects.map((project, idx) => (
                <button
                  key={project.id}
                  onClick={() => handleDotClick(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx
                      ? "w-8 bg-accent-primary"
                      : "w-2.5 bg-border-custom hover:bg-text-secondary"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Right Button */}
            <motion.button
              onClick={handleNext}
              className="p-3 rounded-2xl bg-bg-secondary border border-border-custom text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all shadow-md cursor-pointer"
              aria-label="Next Project"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>

        {/* Tip text */}
        <div className="text-center mt-6 text-xs text-text-secondary flex items-center justify-center gap-1.5 opacity-60">
          <Star size={12} className="text-accent-secondary" />
          <span>
            {lang === "en"
              ? "Swipe cards or click buttons to navigate"
              : "Deslize os cards ou clique nos botões para navegar"}
          </span>
        </div>
      </div>
    </section>
  );
}
