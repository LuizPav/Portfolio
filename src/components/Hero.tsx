import { motion, type Variants } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";

export default function Hero({ lang }: { lang: "en" | "pt" }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  const glowVariants: Variants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 0.15,
      transition: { duration: 1.5, ease: "easeOut" as const },
    },
  };

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/LuizPav",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      color: "hover:text-accent-primary hover:border-accent-primary/50 hover:shadow-[0_0_15px_var(--glow-color)]",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/luizpavao/",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      color: "hover:text-accent-secondary hover:border-accent-secondary/50 hover:shadow-[0_0_15px_var(--glow-color)]",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/luix.pavao/",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
      color: "hover:text-pink-500 hover:border-pink-500/50 hover:shadow-[0_0_15px_rgba(236,72,153,0.2)]",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-bg-primary"
    >
      {/* Decorative Glow */}
      <motion.div
        variants={glowVariants}
        initial="hidden"
        animate="visible"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-gradient-to-tr from-accent-primary to-accent-secondary blur-[100px] pointer-events-none z-0"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 sm:space-y-8"
        >
          {/* Greeting Badge */}
          <motion.div variants={itemVariants} className="inline-block">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-semibold text-accent-secondary border border-border-custom shadow-lg">
              {lang === "en" ? "Hey there, I'm Luiz Pavão! 👋" : "Olá, sou Luiz Pavão! 👋"}
            </span>
          </motion.div>

          {/* Main Title & Subtitle */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-text-primary via-text-primary to-text-secondary bg-clip-text text-transparent">
                Luiz Pavão
              </span>
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold text-accent-primary tracking-wide">
              Full Stack Developer
            </h2>
          </motion.div>

          {/* Location Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-2 text-text-secondary text-base font-medium"
          >
            <MapPin size={18} className="text-accent-primary animate-pulse" />
            <span>
              {lang === "en"
                ? "Based in Recife, PE - Brazil"
                : "Desenvolvendo em Recife, PE - Brasil"}
            </span>
          </motion.div>

          {/* Intro Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed"
          >
            {lang === "en"
              ? "I specialize in crafting high-performance, beautiful web and mobile applications. Blending solid back-end architecture with modern, animated front-end interfaces to bring impactful ideas to life."
              : "Especializado em criar aplicações web e mobile bonitas e de alta performance. Misturando arquitetura de back-end sólida com interfaces front-end modernas e animadas para tirar ideias do papel."}
          </motion.p>

          {/* Social Links Grid */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl bg-bg-secondary/40 border border-border-custom backdrop-blur-md text-text-primary font-medium transition-all duration-300 ${social.color}`}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                {social.icon}
                <span>{social.name}</span>
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll Down Call to Action */}
          <motion.div variants={itemVariants} className="pt-8">
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-accent-primary to-accent-secondary text-zinc-950 font-bold hover:brightness-110 shadow-lg shadow-accent-primary/20 transition-all duration-300 group"
            >
              <span>{lang === "en" ? "See My Work" : "Ver meu trabalho"}</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
