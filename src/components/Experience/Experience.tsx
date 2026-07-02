import { motion, type Variants } from "framer-motion";
import { Smartphone, Globe, Bluetooth, Code2, ShieldAlert, Bus, SunDim, CloudSun } from "lucide-react";
import ExperienceIntroBoard from "./ExperienceIntroBoard";
import ExperienceDetailCard from "./ExperienceDetailCard";

export default function Experience({ lang }: { lang: "en" | "pt" }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };

  const cardVariants: Variants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 70, damping: 15 },
    },
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-bg-primary">
      {/* Decorative center glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent-primary/5 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest text-accent-primary uppercase"
          >
            {lang === "en" ? "Major Highlight" : "Destaque Principal"}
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
                Featured <span className="text-accent-primary">Experience</span>
              </>
            ) : (
              <>
                Experiência de <span className="text-accent-primary">Destaque</span>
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

        {/* Project Intro Board Component */}
        <ExperienceIntroBoard lang={lang} />

        {/* Contributions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* 1. Mobile App Card */}
          <ExperienceDetailCard
            icon={<Smartphone size={24} />}
            title={lang === "en" ? "Mobile App" : "Aplicativo Mobile"}
            subtitle={lang === "en" ? "Client Application" : "Aplicativo do Cliente"}
            badge={
              <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs px-2.5 py-1 rounded-full font-bold">
                <Bluetooth size={12} className="animate-bounce" />
                <span>{lang === "en" ? "BLE Connected" : "Conexão BLE"}</span>
              </div>
            }
            description={
              lang === "en" ? (
                <>
                  Developed an Android client app using <strong>React Native</strong> and <strong>Expo</strong>.
                  The application establishes low-energy Bluetooth (BLE) connections to read distance sensor packets directly from the hardware, parses the data in real-time, and generates acoustic/haptic cues.
                </>
              ) : (
                <>
                  Desenvolvi um aplicativo cliente Android usando <strong>React Native</strong> e <strong>Expo</strong>.
                  A aplicação estabelece conexões Bluetooth de baixa energia (BLE) para ler pacotes de dados de sensores de distância diretamente do hardware, processa as informações em tempo real e gera sinais acústicos/hápticos.
                </>
              )
            }
            extraContent={
              <div className="space-y-3 bg-bg-secondary/40 p-4 rounded-2xl border border-border-custom/50">
                <span className="text-xs font-bold text-accent-secondary uppercase tracking-wider block">
                  {lang === "en" ? "Integrated Smart Features" : "Recursos Inteligentes Integrados"}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-text-secondary">
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-bg-primary border border-border-custom/30">
                    <CloudSun size={14} className="text-sky-400" />
                    <span>{lang === "en" ? "Real-time Weather" : "Clima em Tempo Real"}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-bg-primary border border-border-custom/30">
                    <SunDim size={14} className="text-amber-400" />
                    <span>{lang === "en" ? "Light Detection" : "Detecção de Luz"}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-bg-primary border border-border-custom/30">
                    <Bus size={14} className="text-emerald-400" />
                    <span>{lang === "en" ? "Transit Info" : "Informações de Trânsito"}</span>
                  </div>
                </div>
              </div>
            }
            footerLeft="NestJS Custom API"
            footerRight="React Native / Expo / BLE"
            variants={cardVariants}
            iconContainerClass="text-accent-primary"
            footerRightClass="text-accent-primary"
          />

          {/* 2. Official Website Card */}
          <ExperienceDetailCard
            icon={<Globe size={24} />}
            title={lang === "en" ? "Project Website" : "Website do Projeto"}
            subtitle={lang === "en" ? "Official Web Portal" : "Portal Web Oficial"}
            badge={
              <div className="bg-accent-primary/10 border border-accent-primary/20 text-accent-primary text-xs px-2.5 py-1 rounded-full font-bold">
                <span>Web App</span>
              </div>
            }
            description={
              lang === "en" ? (
                <>
                  Created the project's official landing page and administrative hub using <strong>React</strong> and <strong>Vite</strong>.
                  The interface features responsive design and clean animation to communicate project highlights, display progress reports, and host documentation.
                </>
              ) : (
                <>
                  Criei a página institucional oficial e a central administrativa do projeto usando <strong>React</strong> e <strong>Vite</strong>.
                  A interface conta com design responsivo e animações fluidas para comunicar novidades do projeto, exibir relatórios de progresso e hospedar documentação.
                </>
              )
            }
            extraContent={
              <div className="space-y-3 bg-bg-secondary/40 p-4 rounded-2xl border border-border-custom/50">
                <span className="text-xs font-bold text-accent-secondary uppercase tracking-wider block">
                  {lang === "en" ? "Backend & Administration" : "Backend & Administração"}
                </span>
                <div className="flex flex-col gap-2.5 text-xs text-text-secondary">
                  <div className="flex items-start gap-2.5">
                    <Code2 size={16} className="text-accent-primary mt-0.5" />
                    <p>
                      {lang === "en" ? (
                        <>
                          <strong>Django REST Framework:</strong> Configured a RESTful backend API offering secure endpoints for management.
                        </>
                      ) : (
                        <>
                          <strong>Django REST Framework:</strong> Configurei uma API backend RESTful oferecendo endpoints seguros para gerenciamento.
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert size={16} className="text-accent-primary mt-0.5" />
                    <p>
                      {lang === "en" ? (
                        <>
                          <strong>CRUD Admin Panel:</strong> Designed custom admin panels allowing quick creation, update, and deletion of official bulletins and news.
                        </>
                      ) : (
                        <>
                          <strong>CRUD Admin Panel:</strong> Desenvolvi painéis administrativos customizados para criação, atualização e exclusão rápida de boletins informativos e notícias.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            }
            footerLeft="Django REST Backend"
            footerRight="React / Vite / Tailwind"
            variants={cardVariants}
            iconContainerClass="text-accent-secondary"
            footerRightClass="text-accent-secondary"
          />
        </motion.div>
      </div>
    </section>
  );
}
