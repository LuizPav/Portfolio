import { ExternalLink, Globe, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

export interface ProjectData {
  id: number;
  title: string;
  description: string;
  tags: string[];
  linkText: string;
  linkUrl: string;
  type: "web" | "app";
  glowColor: string;
}

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-[450px] relative overflow-hidden transition-all duration-300 hover:border-accent-primary/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] bg-bg-secondary/40 group">
      {/* Decorative Glow Background */}
      <div
        className={`absolute -right-16 -top-16 w-48 h-48 rounded-full blur-[80px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-500 ${project.glowColor}`}
      />

      <div className="space-y-6">
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div className="p-3 rounded-2xl bg-bg-secondary border border-border-custom text-accent-primary group-hover:border-accent-primary/30 transition-all duration-300">
            {project.type === "web" ? <Globe size={24} /> : <Smartphone size={24} />}
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-text-secondary bg-bg-secondary/80 border border-border-custom px-3 py-1 rounded-full">
            {project.type === "web" ? "Web Application" : "Mobile App"}
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-3">
          <h3 className="text-2xl font-black text-text-primary tracking-tight group-hover:text-accent-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed line-clamp-4">
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-xl bg-bg-primary/50 text-text-secondary border border-border-custom/50 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <motion.a
          href={project.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-bg-secondary border border-border-custom text-text-primary font-bold hover:bg-accent-primary/10 hover:text-accent-primary hover:border-accent-primary/40 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] backdrop-blur-sm transition-all duration-300 group/btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{project.linkText}</span>
          <ExternalLink
            size={16}
            className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
        </motion.a>
      </div>
    </div>
  );
}
