import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Layers, Server, Database, Container, Wrench } from "lucide-react";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiNodedotjs,
  SiNestjs,
  SiSpringboot,
  SiDjango,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiDocker,
  FaJava,
  SiFigma,
  SiGit,
  SiGithub,
  SiGitlab,
  SiTailwind,
  SiAngular,
  SiSupabase,
  SiKotlin,
  SiCicd,
  SiIis,
  SiGoogleplay
} from "./TechIcons";
import TechFilter from "./TechFilter";
import TechCategoryCard from "./TechCategoryCard";

interface TechItem {
  name: string;
  color: string;
  svg: React.ReactNode;
}

interface TechCategory {
  title: string;
  icon: React.ReactNode;
  items: TechItem[];
}

export default function TechStack({ lang }: { lang: "en" | "pt" }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories: TechCategory[] = [
    {
      title: "Languages",
      icon: <Terminal size={20} />,
      items: [
        {
          name: "JavaScript",
          color: "hover:border-yellow-500/50 hover:shadow-[0_0_15px_rgba(234,179,8,0.15)]",
          svg: <SiJavascript className="w-5 h-5 text-[#F7DF1E]" />,
        },
        {
          name: "TypeScript",
          color: "hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]",
          svg: <SiTypescript className="w-5 h-5 text-[#3178C6]" />,
        },
        {
          name: "Python",
          color: "hover:border-sky-500/50 hover:shadow-[0_0_15px_rgba(14,165,233,0.15)]",
          svg: <SiPython className="w-5 h-5 text-[#3776AB]" />,
        },
        {
          name: "Java",
          color: "hover:border-red-500/50 hover:shadow-[0_0_15px_rgba(239,68,68,0.15)]",
          svg: <FaJava className="w-5 h-5 text-[#ED8B00]" />,
        },
        {
          name: "Kotlin",
          color: "hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]",
          svg: <SiKotlin className="w-5 h-5 text-[#7F52FF]" />,
        },
      ],
    },
    {
      title: "Front-end & Mobile",
      icon: <Layers size={20} />,
      items: [
        {
          name: "HTML5",
          color: "hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.15)]",
          svg: <SiHtml5 className="w-5 h-5 text-[#E34F26]" />,
        },
        {
          name: "CSS3",
          color: "hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]",
          svg: <SiCss className="w-5 h-5 text-[#1572B6]" />,
        },
        {
          name: "React",
          color: "hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]",
          svg: <SiReact className="w-5 h-5 text-[#61DAFB]" />,
        },
        {
          name: "React Native",
          color: "hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]",
          svg: <SiReact className="w-5 h-5 text-[#61DAFB]" />,
        },
        {
          name: "Angular",
          color: "hover:border-red-600/50 hover:shadow-[0_0_15px_rgba(220,38,38,0.15)]",
          svg: <SiAngular className="w-5 h-5 text-[#DD0031]" />,
        },
      ],
    },
    {
      title: "Back-end",
      icon: <Server size={20} />,
      items: [
        {
          name: "Node.js",
          color: "hover:border-green-500/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.15)]",
          svg: <SiNodedotjs className="w-5 h-5 text-[#339933]" />,
        },
        {
          name: "NestJS",
          color: "hover:border-rose-500/50 hover:shadow-[0_0_15px_rgba(244,63,94,0.15)]",
          svg: <SiNestjs className="w-5 h-5 text-[#E0234E]" />,
        },
        {
          name: "Spring Boot",
          color: "hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.15)]",
          svg: <SiSpringboot className="w-5 h-5 text-[#6DB33F]" />,
        },
        {
          name: "Django",
          color: "hover:border-emerald-700/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.15)]",
          svg: <SiDjango className="w-5 h-5 text-[#2496ED]" />,
        },
      ],
    },
    {
      title: "Databases",
      icon: <Database size={20} />,
      items: [
        {
          name: "PostgreSQL",
          color: "hover:border-cyan-600/50 hover:shadow-[0_0_15px_rgba(8,145,178,0.15)]",
          svg: <SiPostgresql className="w-5 h-5 text-[#4169E1]" />,
        },
        {
          name: "MySQL",
          color: "hover:border-sky-600/50 hover:shadow-[0_0_15px_rgba(3,105,161,0.15)]",
          svg: <SiMysql className="w-5 h-5 text-[#4479A1]" />,
        },
        {
          name: "MongoDB",
          color: "hover:border-green-600/50 hover:shadow-[0_0_15px_rgba(22,163,74,0.15)]",
          svg: <SiMongodb className="w-5 h-5 text-[#47A248]" />,
        },
        {
          name: "Firebase",
          color: "hover:border-amber-500/50 hover:shadow-[0_0_15px_rgba(245,158,11,0.15)]",
          svg: <SiFirebase className="w-5 h-5 text-[#FFCA28]" />,
        },
        {
          name: "Supabase",
          color: "hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.15)]",
          svg: <SiSupabase className="w-5 h-5 text-[#3ECF8E]" />,
        },
      ],
    },
    {
      title: "DevOps",
      icon: <Container size={20} />,
      items: [
        {
          name: "Docker",
          color: "hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]",
          svg: <SiDocker className="w-5 h-5 text-[#2496ED]" />,
        },
        {
          name: "CI/CD",
          color: "hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]",
          svg: <SiCicd className="w-5 h-5 text-[#10B981]" />,
        },
        {
          name: "IIS",
          color: "hover:border-sky-600/50 hover:shadow-[0_0_15px_rgba(3,105,161,0.15)]",
          svg: <SiIis className="w-5 h-5 text-[#0078D7]" />,
        },
        {
          name: "Play Console",
          color: "hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]",
          svg: <SiGoogleplay className="w-5 h-5 text-[#4285F4]" />,
        },
      ],
    },
    {
      title: "Tools",
      icon: <Wrench size={20} />,
      items: [
        {
          name: "Figma",
          color: "hover:border-rose-500/50 hover:shadow-[0_0_15px_rgba(244,63,94,0.15)]",
          svg: <SiFigma className="w-5 h-5 text-[#F24E1E]" />,
        },
        {
          name: "Git",
          color: "hover:border-orange-600/50 hover:shadow-[0_0_15px_rgba(234,88,12,0.15)]",
          svg: <SiGit className="w-5 h-5 text-[#F05032]" />,
        },
        {
          name: "GitHub",
          color: "hover:border-zinc-400/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]",
          svg: <SiGithub className="w-5 h-5 text-text-primary" />,
        },
        {
          name: "GitLab",
          color: "hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.15)]",
          svg: <SiGitlab className="w-5 h-5 text-[#FC6D26]" />,
        },
        {
          name: "Tailwind CSS",
          color: "hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]",
          svg: <SiTailwind className="w-5 h-5 text-[#38B2AC]" />,
        },
      ],
    },
  ];

  const filterTabs = ["All", ...categories.map((c) => c.title)];

  const filteredCategories =
    activeCategory === "All"
      ? categories
      : categories.filter((c) => c.title === activeCategory);

  const getTabLabel = (tab: string) => {
    if (tab === "All") return lang === "en" ? "All" : "Tudo";
    if (tab === "Languages") return lang === "en" ? "Languages" : "Linguagens";
    if (tab === "Databases") return lang === "en" ? "Databases" : "Bancos de Dados";
    if (tab === "Tools") return lang === "en" ? "Tools" : "Ferramentas";
    return tab;
  };

  return (
    <section id="tech" className="py-24 relative overflow-hidden bg-bg-primary">
      {/* Glow effect */}
      <div className="absolute left-1/4 bottom-0 w-96 h-96 rounded-full bg-accent-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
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
                My <span className="text-accent-primary">Tech Stack</span>
              </>
            ) : (
              <>
                Minhas <span className="text-accent-primary">Tecnologias</span>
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

        {/* Categories Tab Selector Component */}
        <TechFilter
          tabs={filterTabs}
          activeTab={activeCategory}
          onTabClick={setActiveCategory}
          getTabLabel={getTabLabel}
        />

        {/* Tech Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => (
              <TechCategoryCard
                key={category.title}
                title={category.title}
                icon={category.icon}
                items={category.items}
                getTabLabel={getTabLabel}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
