import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  isLight: boolean;
  toggleTheme: () => void;
  lang: "en" | "pt";
  toggleLang: () => void;
}

export default function Navbar({ isLight, toggleTheme, lang, toggleLang }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: lang === "en" ? "Home" : "Início", href: "#home" },
    { name: lang === "en" ? "About" : "Sobre", href: "#about" },
    { name: lang === "en" ? "Tech Stack" : "Tecnologias", href: "#tech" },
    { name: lang === "en" ? "Experience" : "Experiência", href: "#experience" },
    { name: lang === "en" ? "Projects" : "Projetos", href: "#projects" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass backdrop-blur-md border-b border-border-custom">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="text-xl font-bold tracking-wider flex items-center gap-1.5 group">
              <span className="text-accent-primary group-hover:text-accent-secondary transition-colors duration-300">
                &lt;
              </span>
              <span className="text-text-primary">Luiz</span>
              <span className="text-accent-primary font-extrabold group-hover:text-accent-secondary transition-colors duration-300">
                P.
              </span>
              <span className="text-accent-primary group-hover:text-accent-secondary transition-colors duration-300">
                /&gt;
              </span>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-accent-primary transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right Controls: Language Selector + Theme toggle + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <button
              onClick={toggleLang}
              className="px-3 py-2 rounded-xl bg-bg-secondary border border-border-custom text-[10px] sm:text-xs font-bold text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all duration-300 cursor-pointer flex items-center gap-1"
              aria-label="Change Language"
            >
              <span className={lang === "en" ? "text-accent-primary" : "text-text-secondary"}>EN</span>
              <span className="text-border-custom/50">|</span>
              <span className={lang === "pt" ? "text-accent-primary" : "text-text-secondary"}>PT</span>
            </button>

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-bg-secondary border border-border-custom text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors cursor-pointer"
              aria-label="Toggle Theme"
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                initial={false}
                animate={{ rotate: isLight ? 180 : 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {isLight ? <Moon size={18} /> : <Sun size={18} />}
              </motion.div>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl bg-bg-secondary border border-border-custom text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-border-custom bg-bg-primary"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-text-secondary hover:text-accent-primary hover:bg-bg-secondary transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
