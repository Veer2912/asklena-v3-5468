import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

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

  // Prevent body scroll when mobile menu is open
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "nav-glass-intense py-3"
          : "nav-glass py-5"
      }`}
      style={{ willChange: 'transform, backdrop-filter' }}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded-lg">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan to-purple opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-[2px] rounded-[10px] bg-void flex items-center justify-center">
              <svg className="w-5 h-5 text-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L12 22M8 6L12 2L16 6M8 18L12 22L16 18" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3" fill="currentColor" />
              </svg>
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight">
            Ask<span className="gradient-text-cyan">Lena</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link relative text-sm font-medium transition-colors duration-300 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded ${
                location === link.href ? "text-cyan" : "text-foreground/70 hover:text-cyan"
              }`}
            >
              {link.label}
              {/* Animated underline */}
              <span 
                className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-cyan to-purple transition-all duration-300 ease-out ${
                  location === link.href 
                    ? "w-full shadow-[0_0_10px_rgba(0,240,255,0.5)]" 
                    : "w-0 group-hover:w-full"
                }`}
              />
              {/* Active page glow */}
              {location === link.href && (
                <span className="absolute inset-x-0 -bottom-1 h-4 bg-gradient-to-t from-cyan/20 to-transparent blur-sm pointer-events-none" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button className="glow-button px-6 py-2.5 rounded-full text-sm font-semibold text-void focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-void">
            <span>Get Started</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-cyan transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded-lg"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {/* Animated hamburger to X */}
          <div className="relative w-6 h-6">
            <span 
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "top-[11px] rotate-45" : "top-1"
              }`}
            />
            <span 
              className={`absolute left-0 top-[11px] block h-0.5 w-6 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "opacity-0 translate-x-3" : "opacity-100"
              }`}
            />
            <span 
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "top-[11px] -rotate-45" : "top-5"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 nav-glass-intense transition-all duration-400 ease-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ willChange: 'max-height, opacity' }}
      >
        <div className="px-6 py-6 flex flex-col gap-2">
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-base font-medium py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 ${
                location === link.href 
                  ? "text-cyan bg-cyan/10 shadow-[0_0_20px_rgba(0,240,255,0.1)]" 
                  : "text-foreground/70 hover:text-cyan hover:bg-white/5"
              }`}
              style={{ 
                animationDelay: `${index * 50}ms`,
                transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)',
                opacity: isMobileMenuOpen ? 1 : 0,
                transition: `all 0.3s ease-out ${index * 50}ms`
              }}
            >
              {link.label}
              {location === link.href && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan to-purple rounded-full" />
              )}
            </Link>
          ))}
          <button 
            className="glow-button px-6 py-3.5 rounded-xl text-sm font-semibold text-void mt-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50"
            style={{ 
              transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)',
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: `all 0.3s ease-out ${NAV_LINKS.length * 50}ms`
            }}
          >
            <span>Get Started</span>
          </button>
        </div>
      </div>
    </header>
  );
};
