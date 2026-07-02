import { motion, type Variants } from "framer-motion";
import { GraduationCap, Code, Sparkles } from "lucide-react";
import AboutCard from "./AboutCard";

export default function About({ lang }: { lang: "en" | "pt" }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  const cards = [
    {
      icon: <GraduationCap className="text-accent-primary" size={28} />,
      title: lang === "en" ? "Education" : "Educação",
      description:
        lang === "en"
          ? "Studying Systems Analysis and Development at IFPE, combining solid theoretical knowledge and practical software development experience."
          : "Cursando Tecnólogo em Análise e Desenvolvimento de Sistemas pelo IFPE, unindo teoria sólida e prática em desenvolvimento de software.",
    },
    {
      icon: <Code className="text-accent-secondary" size={28} />,
      title: lang === "en" ? "Core Passion" : "Paixão Principal",
      description:
        lang === "en"
          ? "Obsessed with building modern, responsive, web and mobile applications."
          : "Obcecado em construir aplicações web e mobile modernas e responsivas.",
    },
    {
      icon: <Sparkles className="text-accent-primary" size={28} />,
      title: lang === "en" ? "Philosophy" : "Filosofia",
      description:
        lang === "en"
          ? "Always learning, experimenting with cutting-edge tech, and writing clean, maintainable code."
          : "Sempre aprendendo, experimentando tecnologias de ponta e escrevendo código limpo e de fácil manutenção.",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-bg-primary">
      {/* Light decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent-secondary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary"
          >
            {lang === "en" ? (
              <>
                About <span className="text-accent-primary">Me</span>
              </>
            ) : (
              <>
                Sobre <span className="text-accent-primary">Mim</span>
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

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
              {lang === "en" ? "Crafting Digital Solutions" : "Desenvolvendo Soluções Digitais"}
            </h3>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {lang === "en"
                ? "I am a dedicated software development student driven by a profound curiosity for how things work. My journey revolves around creating digital products that are not only functional but also highly engaging."
                : "Sou um estudante dedicado de desenvolvimento de software movido por uma profunda curiosidade sobre como as coisas funcionam. Minha jornada gira em torno de criar produtos digitais que não sejam apenas funcionais, mas também altamente envolventes."}
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {lang === "en"
                ? "I believe in clean architecture, strong UX principles, and writing solid front-end components. When I'm not coding, I study patterns, APIs, and modern deployment models."
                : "Acredito em arquitetura limpa, fortes princípios de UX e escrita de componentes front-end sólidos. Quando não estou codificando, estudo padrões, APIs e modelos modernos de deploy."}
            </p>
          </motion.div>

          {/* Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 grid grid-cols-1 gap-6"
          >
            {cards.map((card, idx) => (
              <AboutCard
                key={idx}
                icon={card.icon}
                title={card.title}
                description={card.description}
                variants={itemVariants}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
