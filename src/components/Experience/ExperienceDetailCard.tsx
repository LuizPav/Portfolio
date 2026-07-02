import { motion, type Variants } from "framer-motion";

interface ExperienceDetailCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  badge: React.ReactNode;
  description: React.ReactNode;
  extraContent?: React.ReactNode;
  footerLeft: string;
  footerRight: string;
  variants: Variants;
  iconContainerClass?: string;
  footerRightClass?: string;
}

export default function ExperienceDetailCard({
  icon,
  title,
  subtitle,
  badge,
  description,
  extraContent,
  footerLeft,
  footerRight,
  variants,
  iconContainerClass = "text-accent-primary",
  footerRightClass = "text-accent-primary",
}: ExperienceDetailCardProps) {
  return (
    <motion.div
      variants={variants}
      className="glass p-8 rounded-3xl bg-bg-secondary/40 border border-border-custom hover:border-accent-primary/40 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 flex flex-col justify-between"
    >
      <div className="space-y-6">
        {/* Card Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border-custom">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl bg-bg-secondary border border-border-custom ${iconContainerClass}`}>
              {icon}
            </div>
            <div>
              <h4 className="text-xl font-bold text-text-primary">{title}</h4>
              <p className="text-xs text-text-secondary">{subtitle}</p>
            </div>
          </div>
          {badge}
        </div>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed">
          {description}
        </p>

        {/* Extra Content */}
        {extraContent}
      </div>

      {/* Footer Info */}
      <div className="mt-8 pt-4 border-t border-border-custom flex items-center justify-between text-xs text-text-secondary">
        <span className="font-semibold">{footerLeft}</span>
        <span className={`font-mono ${footerRightClass}`}>{footerRight}</span>
      </div>
    </motion.div>
  );
}
