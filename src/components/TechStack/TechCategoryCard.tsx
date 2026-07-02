import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface TechItem {
  name: string;
  color: string;
  svg: React.ReactNode;
}

interface TechCategoryCardProps {
  title: string;
  icon: React.ReactNode;
  items: TechItem[];
  getTabLabel: (title: string) => string;
}

export default function TechCategoryCard({
  title,
  icon,
  items,
  getTabLabel,
}: TechCategoryCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="glass p-6 rounded-2xl flex flex-col justify-between hover:border-accent-primary/40 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 group"
    >
      <div>
        {/* Category Header */}
        <div className="flex items-center gap-3 mb-6 pb-3 border-b border-border-custom group-hover:border-accent-primary/20 transition-colors">
          <div className="p-2 rounded-lg bg-bg-secondary text-accent-primary">
            {icon}
          </div>
          <h3 className="text-lg font-bold text-text-primary">
            {getTabLabel(title)}
          </h3>
        </div>

        {/* Technology Tags Grid */}
        <div className="flex flex-wrap gap-2.5">
          {items.map((tech) => (
            <motion.div
              key={tech.name}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bg-secondary/60 border border-border-custom text-text-primary text-sm font-medium transition-all duration-300 ${tech.color}`}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              {tech.svg}
              <span>{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Micro-sparkle decor */}
      <div className="flex justify-end mt-4 text-border-custom group-hover:text-accent-secondary/40 transition-colors">
        <Sparkles size={14} />
      </div>
    </motion.div>
  );
}
