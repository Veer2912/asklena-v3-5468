import { useState, useEffect, useRef } from "react";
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
  const [pulsePosition, setPulsePosition] = useState(0);
  const navRef = useRef<HTMLElement>(null);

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

  // Animated energy pulse traveling along nav bar
  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePosition(prev => (prev >= 100 ? 0 : prev + 0.5));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 command-bar ${
        isScrolled
          ? "command-bar-scrolled py-3"
          : "py-5"
      }`}
      style={{ willChange: 'transform, backdrop-filter' }}
    >
      {/* Energy pulse line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
        <div 
          className="absolute h-full w-20 bg-gradient-to-r from-transparent via-cyan to-transparent opacity-60"
          style={{ 
            left: `${pulsePosition}%`,
            transform: 'translateX(-50%)',
            filter: 'blur(1px)',
            boxShadow: '0 0 10px rgba(0, 240, 255, 0.8), 0 0 20px rgba(0, 240, 255, 0.4)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>

      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo with HUD-style corner brackets */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded-lg relative">
          {/* HUD corner brackets */}
          <div className="absolute -inset-2 pointer-events-none">
            {/* Top-left bracket */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan/40 group-hover:border-cyan transition-colors duration-300" />
            {/* Top-right bracket */}
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan/40 group-hover:border-cyan transition-colors duration-300" />
            {/* Bottom-left bracket */}
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan/40 group-hover:border-cyan transition-colors duration-300" />
            {/* Bottom-right bracket */}
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan/40 group-hover:border-cyan transition-colors duration-300" />
          </div>
          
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

        {/* Desktop Navigation with self-drawing underlines */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`command-nav-link relative text-sm font-medium transition-colors duration-300 py-2 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded ${
                  isActive ? "text-cyan" : "text-foreground/70 hover:text-cyan"
                }`}
              >
                {link.label}
                {/* Self-drawing underline with glow */}
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 overflow-hidden">
                  <span 
                    className={`block h-full bg-gradient-to-r from-cyan via-purple to-cyan rounded-full transition-all duration-500 ease-out ${
                      isActive 
                        ? "translate-x-0 opacity-100" 
                        : "-translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                    style={{
                      boxShadow: isActive ? '0 0 10px rgba(0, 240, 255, 0.8), 0 0 20px rgba(0, 240, 255, 0.4)' : 'none'
                    }}
                  />
                </span>
                
                {/* Active page glowing dot with trailing particles */}
                {isActive && (
                  <span className="absolute -right-4 top-1/2 -translate-y-1/2">
                    <span className="relative flex items-center justify-center">
                      {/* Trailing particles */}
                      <span className="absolute w-1 h-1 rounded-full bg-cyan/40 animate-ping" style={{ animationDuration: '2s' }} />
                      <span className="absolute w-1.5 h-1.5 rounded-full bg-cyan/30 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
                      {/* Main glowing dot */}
                      <span 
                        className="relative w-2 h-2 rounded-full bg-cyan"
                        style={{
                          boxShadow: '0 0 6px rgba(0, 240, 255, 1), 0 0 12px rgba(0, 240, 255, 0.6), 0 0 18px rgba(0, 240, 255, 0.3)'
                        }}
                      />
                    </span>
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA Button with enhanced glow */}
        <div className="hidden md:block">
          <button className="command-cta-button px-6 py-2.5 rounded-full text-sm font-semibold text-void focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2 focus-visible:ring-offset-void relative overflow-hidden group">
            <span className="relative z-10">Get Started</span>
            {/* Inner glow pulse */}
            <span className="absolute inset-0 bg-gradient-to-r from-cyan via-cyan/80 to-cyan animate-pulse opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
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
                isMobileMenuOpen ? "top-[11px] rotate-45 bg-cyan" : "top-1"
              }`}
            />
            <span 
              className={`absolute left-0 top-[11px] block h-0.5 w-6 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "opacity-0 translate-x-3" : "opacity-100"
              }`}
            />
            <span 
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen ? "top-[11px] -rotate-45 bg-cyan" : "top-5"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu - Sci-fi door slide effect */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-500 ease-out ${
          isMobileMenuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
        style={{ willChange: 'max-height' }}
      >
        {/* Scan line effect */}
        <div 
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 240, 255, 0.03) 2px, rgba(0, 240, 255, 0.03) 4px)',
          }}
        />
        
        <div className="mobile-menu-panel px-6 py-6 flex flex-col gap-2">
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
                transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-30px)',
                opacity: isMobileMenuOpen ? 1 : 0,
                transition: `all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 80}ms`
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
              transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-30px)',
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: `all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${NAV_LINKS.length * 80}ms`
            }}
          >
            <span>Get Started</span>
          </button>
        </div>
      </div>
    </header>
  );
};
