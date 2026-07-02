import { motion, type Variants } from "framer-motion";

interface AboutCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  variants: Variants;
}

export default function AboutCard({ icon, title, description, variants }: AboutCardProps) {
  return (
    <motion.div
      variants={variants}
      className="glass p-6 rounded-2xl flex flex-col sm:flex-row items-start gap-4 transition-all duration-300 hover:border-accent-primary/40 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-bg-secondary/40 group"
      whileHover={{ x: 6 }}
    >
      <div className="p-3 rounded-xl bg-bg-secondary border border-border-custom group-hover:border-accent-primary/30 transition-colors">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="text-base sm:text-lg font-bold text-text-primary group-hover:text-accent-primary transition-colors">
          {title}
        </h4>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
