import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

interface ExperienceIntroBoardProps {
  lang: "en" | "pt";
}

export default function ExperienceIntroBoard({ lang }: ExperienceIntroBoardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="glass p-8 rounded-3xl mb-12 bg-bg-secondary/35 border border-border-custom relative overflow-hidden group hover:border-accent-primary/30 transition-all duration-500"
    >
      {/* Accent decoration inside card */}
      <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-accent-primary/10 to-transparent rounded-bl-full pointer-events-none" />

      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
        <div className="p-4 rounded-2xl bg-bg-secondary border border-border-custom text-accent-primary self-start md:self-center shadow-lg shadow-accent-primary/5">
          <Cpu size={36} className="animate-pulse" />
        </div>
        <div className="space-y-3 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-black text-text-primary tracking-tight">
              SynesthesiaVision
            </h3>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-accent-primary/10 border border-accent-primary/20 text-accent-primary">
              {lang === "en" ? "Assistive Hardware + Software" : "Hardware Assistivo + Software"}
            </span>
          </div>
          <p className="text-text-secondary leading-relaxed">
            {lang === "en"
              ? "SynesthesiaVision is a sensory device built specifically for the visually impaired. Acting as a critical extension to the traditional white cane, it detects physical obstacles positioned above the waistline (such as low branches, signposts, or open windows), preventing upper-body accidents and delivering unprecedented spatial confidence to its users."
              : "SynesthesiaVision é um dispositivo sensorial desenvolvido especificamente para deficientes visuais. Atuando como uma extensão crítica da bengala tradicional, ele detecta obstáculos físicos posicionados acima da linha da cintura (como galhos baixos, placas de trânsito ou janelas abertas), prevenindo acidentes na parte superior do corpo e oferecendo uma confiança espacial sem precedentes a seus usuários."}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
