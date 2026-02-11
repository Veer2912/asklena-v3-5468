import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
];

// Elegant logo mark - Abstract 'A' with integrated voice wave
const LogoMark = () => (
  <div className="relative w-9 h-9 flex items-center justify-center">
    {/* Background glow */}
    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 blur-sm" />
    
    {/* Main container */}
    <div className="relative w-full h-full rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-[1.5px]">
      <div className="w-full h-full rounded-[10px] bg-[#08090a] flex items-center justify-center">
        {/* Abstract A with voice wave */}
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          {/* Stylized A shape */}
          <path
            d="M12 4L6 20M12 4L18 20M8 14H16"
            stroke="url(#logoGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Voice wave accent */}
          <path
            d="M4 10C4 10 5 8 6 10C7 12 8 8 9 10"
            stroke="url(#logoGradient)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  </div>
);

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
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-[#08090a]/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/[0.05]"
          : "py-4 bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-lg"
        >
          <LogoMark />
          <span className="text-xl font-semibold tracking-tight text-white">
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
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 group ${
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
                {/* Simple underline on hover */}
                <span
                  className={`absolute bottom-0.5 left-4 right-4 h-[2px] rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-cyan-400 opacity-100"
                      : "bg-cyan-400/50 opacity-0 group-hover:opacity-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right side: Sign In + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="#"
            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded px-2 py-1"
          >
            Sign In
          </Link>
          <button className="group relative px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_24px_rgba(6,182,212,0.35)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]">
            <span className="relative z-10">Start Free Trial</span>
            {/* Subtle shine on hover */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-lg"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <div className="relative w-5 h-4">
            <span
              className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-300 ease-out origin-center ${
                isMobileMenuOpen
                  ? "top-[7px] rotate-45"
                  : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] block h-[2px] bg-current transition-all duration-200 ${
                isMobileMenuOpen
                  ? "w-0 opacity-0"
                  : "w-5 opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-300 ease-out origin-center ${
                isMobileMenuOpen
                  ? "top-[7px] -rotate-45"
                  : "top-[14px]"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu - Full screen overlay */}
      <div
        className={`md:hidden fixed inset-x-0 top-[64px] bottom-0 z-40 transition-all duration-300 ease-out ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-[#08090a]/98 backdrop-blur-xl" />

        {/* Content */}
        <div className="relative h-full flex flex-col px-6 py-8">
          {/* Navigation Links */}
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link, index) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-2xl font-medium py-4 px-4 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "text-white bg-white/[0.05]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.03]"
                  }`}
                  style={{
                    transitionDelay: `${index * 50}ms`,
                    transform: isMobileMenuOpen ? "translateX(0)" : "translateX(-16px)",
                    opacity: isMobileMenuOpen ? 1 : 0,
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Bottom CTAs */}
          <div
            className="mt-auto pt-8 border-t border-white/[0.05] flex flex-col gap-4"
            style={{
              transitionDelay: "200ms",
              transform: isMobileMenuOpen ? "translateY(0)" : "translateY(16px)",
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: "all 0.3s ease-out 200ms",
            }}
          >
            <Link
              href="#"
              className="text-center text-lg font-medium text-zinc-400 hover:text-white py-3 transition-colors"
            >
              Sign In
            </Link>
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold transition-all duration-300 active:scale-[0.98]">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
