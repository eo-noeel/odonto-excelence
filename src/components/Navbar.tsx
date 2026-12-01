import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#procedimentos', label: 'Implantes' },
  { href: '#procedimentos', label: 'Lentes' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#sobre', label: 'Sobre' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A99EC]"
        >
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="h-6 w-6 text-[#4A99EC]"
            aria-hidden="true"
          >
            <path
              d="M8.5 5.5C6.4 5.5 5 7.5 5 10.2c0 3.2 1.3 4.6 2 8.4.4 2.1 1.1 3.9 2.2 3.9 1.1 0 1.5-2 2.1-3.7.4-1.3 1.3-2 2.7-2s2.3.7 2.7 2c.6 1.7 1 3.7 2.1 3.7 1.1 0 1.8-1.8 2.2-3.9.7-3.8 2-5.2 2-8.4 0-2.7-1.4-4.7-3.5-4.7-1.5 0-2.7.8-3.8 1.5-.6.4-1.2.4-1.8 0-1.1-.7-2.3-1.5-3.9-1.5z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
          <span>Véritas</span>
        </a>

        {/* Zone 2: Clean single-line links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative py-1 transition-colors duration-150 hover:text-[#4A99EC] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[#4A99EC] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-full bg-[#4A99EC] px-5 text-xs font-semibold text-white shadow-sm shadow-[#4A99EC]/25 transition-all duration-150 hover:bg-[#2B7DE0] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Agendar consulta</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#0F172A] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-slate-200 bg-white px-6 py-4 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleLinkClick(link.href)}
                  className="flex h-11 items-center text-left text-sm font-medium text-slate-700 hover:text-[#4A99EC] cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#4A99EC] px-5 text-sm font-semibold text-white cursor-pointer"
              >
                <span>Agendar consulta</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
