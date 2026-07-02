export default function Footer({ lang }: { lang: "en" | "pt" }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-custom bg-bg-secondary/20 py-5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Footer Sub-Info */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary py-2">
          <p>
            © {currentYear} Luiz Pavão.{" "}
            {lang === "en" ? "All rights reserved." : "Todos os direitos reservados."}
          </p>
          <p className="flex items-center gap-1">
            <span>
              {lang === "en" ? "Built with React & Tailwind" : "Desenvolvido com React & Tailwind"}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
