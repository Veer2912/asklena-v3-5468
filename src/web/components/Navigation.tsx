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
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-cyan/50 rounded-lg"
        >
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-soft-cyan to-soft-purple opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-[2px] rounded-[10px] bg-serene-dark flex items-center justify-center">
              <svg
                className="w-5 h-5 text-soft-cyan"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M12 2L12 22M8 6L12 2L16 6M8 18L12 22L16 18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="3" fill="currentColor" />
              </svg>
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Ask<span className="text-soft-cyan">Lena</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-300 py-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-cyan/50 rounded ${
                  isActive
                    ? "text-soft-cyan"
                    : "text-foreground/70 hover:text-soft-cyan"
                }`}
              >
                {link.label}
                {/* Clean hover underline animation */}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-soft-cyan rounded-full transition-all duration-300 ${
                    isActive 
                      ? "w-full opacity-100" 
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button className="bg-soft-cyan text-serene-dark px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-serene-dark">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-soft-cyan transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-cyan/50 rounded-lg"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <div className="relative w-6 h-6">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "top-[11px] rotate-45" : "top-1"
              }`}
            />
            <span
              className={`absolute left-0 top-[11px] block h-0.5 w-6 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "opacity-0" : "opacity-100"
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

      {/* Mobile Menu - Clean slide-in panel */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300 ease-out ${
          isMobileMenuOpen ? "max-h-[400px]" : "max-h-0"
        }`}
      >
        <div className="mobile-menu-panel px-6 py-6 flex flex-col gap-2">
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-base font-medium py-3 px-4 rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-cyan/50 ${
                location === link.href
                  ? "text-soft-cyan bg-soft-cyan/10"
                  : "text-foreground/70 hover:text-soft-cyan hover:bg-white/5"
              }`}
              style={{
                transform: isMobileMenuOpen ? "translateX(0)" : "translateX(-20px)",
                opacity: isMobileMenuOpen ? 1 : 0,
                transition: `all 0.3s ease-out ${index * 50}ms`,
              }}
            >
              {link.label}
            </Link>
          ))}
          <button
            className="bg-soft-cyan text-serene-dark px-6 py-3.5 rounded-xl text-sm font-semibold mt-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-cyan/50"
            style={{
              transform: isMobileMenuOpen ? "translateX(0)" : "translateX(-20px)",
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: `all 0.3s ease-out ${NAV_LINKS.length * 50}ms`,
            }}
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};
