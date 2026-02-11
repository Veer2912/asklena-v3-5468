import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "nav-glass-scrolled py-3"
          : "py-4"
      } nav-glass`}
    >
      {/* Gradient line at bottom of navbar */}
      <div 
        className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`} 
      />

      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo with icon mark */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-lg"
        >
          {/* Icon mark */}
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-[2px] rounded-[6px] bg-[#08090a] flex items-center justify-center">
              <svg
                className="w-4 h-4 text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  d="M12 3v18M7 7l5-4 5 4M7 17l5 4 5-4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
              </svg>
            </div>
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 rounded-lg bg-cyan-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Ask<span className="text-cyan-400">Lena</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 ${
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {/* Hover background pill */}
                <span 
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    isActive 
                      ? "bg-white/[0.08]" 
                      : "bg-transparent group-hover:bg-white/[0.05]"
                  }`} 
                />
                <span className="relative z-10">{link.label}</span>
                {/* Animated underline */}
                <span
                  className={`absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 ${
                    isActive 
                      ? "w-6 -translate-x-1/2 opacity-100 shadow-[0_0_8px_rgba(6,182,212,0.6)]" 
                      : "w-0 -translate-x-1/2 opacity-0 group-hover:w-4 group-hover:opacity-60"
                  }`}
                />
                {/* Active glow indicator */}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-1 bg-cyan-400/40 rounded-full blur-sm" />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA Button with shine effect */}
        <div className="hidden md:block">
          <button className="cta-button group relative px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.98]">
            <span className="relative z-10">Get Started</span>
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
        </div>

        {/* Mobile Menu Toggle with animated hamburger to X */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-lg"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <div className="relative w-6 h-6">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out origin-center ${
                isMobileMenuOpen ? "top-[11px] rotate-45" : "top-1"
              }`}
            />
            <span
              className={`absolute left-0 top-[11px] block h-0.5 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "w-0 opacity-0" : "w-6 opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out origin-center ${
                isMobileMenuOpen ? "top-[11px] -rotate-45" : "top-5"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu with staggered fade-in */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300 ease-out ${
          isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mobile-menu-panel px-6 py-6 flex flex-col gap-2 border-t border-white/[0.05]">
          {NAV_LINKS.map((link, index) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-base font-medium py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 ${
                  isActive
                    ? "text-white bg-white/[0.08]"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                }`}
                style={{
                  transform: isMobileMenuOpen ? "translateY(0)" : "translateY(-10px)",
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transition: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1) ${index * 60}ms`,
                }}
              >
                <span className="flex items-center gap-3">
                  {link.label}
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                  )}
                </span>
              </Link>
            );
          })}
          <button
            className="cta-button group relative px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-semibold mt-4 overflow-hidden transition-all duration-300 active:scale-[0.98]"
            style={{
              transform: isMobileMenuOpen ? "translateY(0)" : "translateY(-10px)",
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1) ${NAV_LINKS.length * 60}ms`,
            }}
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
        </div>
      </div>
    </header>
  );
};
