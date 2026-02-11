import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
];

// Voice waveform icon that animates on hover
const AnimatedLogoIcon = ({ isHovered }: { isHovered: boolean }) => (
  <div className="relative w-10 h-10">
    {/* Outer glow ring */}
    <div
      className={`absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 transition-all duration-500 ${
        isHovered ? "opacity-100 scale-110 blur-sm" : "opacity-0 scale-100"
      }`}
    />
    {/* Main container */}
    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
      {/* Animated border gradient */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
          animation: isHovered ? "shimmer 1.5s infinite" : "none",
        }}
      />
    </div>
    {/* Inner dark background */}
    <div className="absolute inset-[2px] rounded-[10px] bg-[#08090a] flex items-center justify-center overflow-hidden">
      {/* Voice waveform icon */}
      <div className="flex items-center gap-[2px] h-5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-[3px] bg-gradient-to-t from-cyan-500 to-cyan-300 rounded-full transition-all duration-300"
            style={{
              height: isHovered
                ? `${[40, 70, 100, 70, 40][i]}%`
                : `${[30, 50, 70, 50, 30][i]}%`,
              animationName: isHovered ? "waveform" : "none",
              animationDuration: `${0.6 + i * 0.1}s`,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              animationDelay: `${i * 0.08}s`,
            }}
          />
        ))}
      </div>
    </div>
  </div>
);

// Particle emission effect
const ParticleEmitter = ({ active }: { active: boolean }) => {
  if (!active) return null;
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          style={{
            left: "50%",
            top: "50%",
            opacity: 0,
            animation: active ? `particle-emit ${0.8 + i * 0.1}s ease-out infinite` : "none",
            animationDelay: `${i * 0.15}s`,
            transform: `rotate(${i * 60}deg) translateX(0)`,
          }}
        />
      ))}
    </div>
  );
};

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [activeIndicator, setActiveIndicator] = useState({ left: 0, width: 0 });
  const navLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [ctaHovered, setCtaHovered] = useState(false);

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

  // Update active indicator position
  useEffect(() => {
    const activeIndex = NAV_LINKS.findIndex((link) => link.href === location);
    if (activeIndex !== -1 && navLinksRef.current[activeIndex]) {
      const el = navLinksRef.current[activeIndex];
      if (el) {
        setActiveIndicator({
          left: el.offsetLeft,
          width: el.offsetWidth,
        });
      }
    }
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "command-bar-scrolled py-3" : "py-4"
      } command-bar`}
    >
      {/* Animated gradient border at bottom */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden transition-opacity duration-500 ${
          isScrolled ? "opacity-100" : "opacity-40"
        }`}
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
          style={{
            animation: "gradient-flow 3s linear infinite",
          }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
          style={{
            animation: "gradient-flow 3s linear infinite 1.5s",
          }}
        />
      </div>

      {/* Subtle glow effect */}
      <div
        className={`absolute inset-x-0 -bottom-4 h-8 pointer-events-none transition-opacity duration-500 ${
          isScrolled ? "opacity-50" : "opacity-20"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 50% 100% at 50% 0%, rgba(6, 182, 212, 0.15), transparent)",
        }}
      />

      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo with animated icon mark */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-lg relative"
          onMouseEnter={() => setIsLogoHovered(true)}
          onMouseLeave={() => setIsLogoHovered(false)}
        >
          <AnimatedLogoIcon isHovered={isLogoHovered} />
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
              Ask
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Lena
              </span>
            </span>
            {/* Status indicator */}
            <span
              className={`text-[10px] font-medium tracking-widest uppercase transition-all duration-300 ${
                isLogoHovered
                  ? "text-cyan-400 opacity-100"
                  : "text-zinc-600 opacity-70"
              }`}
            >
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Online
              </span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation with sliding indicator */}
        <div className="hidden md:flex items-center relative">
          {/* Sliding active indicator */}
          <div
            className="absolute h-full rounded-full bg-white/[0.06] transition-all duration-300 ease-out"
            style={{
              left: activeIndicator.left,
              width: activeIndicator.width,
              opacity: activeIndicator.width > 0 ? 1 : 0,
            }}
          />
          {/* Active dot indicator */}
          <div
            className="absolute bottom-0 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(6,182,212,0.6)]"
            style={{
              left: activeIndicator.left + activeIndicator.width / 2 - 12,
              width: 24,
              opacity: activeIndicator.width > 0 ? 1 : 0,
            }}
          />

          {NAV_LINKS.map((link, index) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                ref={(el) => (navLinksRef.current[index] = el)}
                className={`nav-link relative px-5 py-2.5 text-sm font-medium transition-all duration-300 rounded-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {link.label}
                  {/* Active glow dot */}
                  {isActive && (
                    <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  )}
                </span>
                {/* Underline that draws from center */}
                <span
                  className={`absolute bottom-1 left-1/2 h-px bg-gradient-to-r from-cyan-400/0 via-cyan-400 to-cyan-400/0 rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? "w-0 opacity-0"
                      : "w-0 opacity-0 group-hover:w-8 group-hover:opacity-100"
                  }`}
                  style={{ transform: "translateX(-50%)" }}
                />
              </Link>
            );
          })}
        </div>

        {/* CTA Button with particle effect */}
        <div className="hidden md:block relative">
          <button
            className="cta-button-premium group relative px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 bg-[length:200%_100%] text-white text-sm font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] active:scale-[0.98]"
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            style={{
              animation: ctaHovered ? "gradient-shift 2s linear infinite" : "none",
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Started
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
            {/* Shine sweep effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            {/* Inner glow pulse */}
            <div
              className={`absolute inset-0 bg-white/10 transition-opacity duration-300 ${
                ctaHovered ? "opacity-100 animate-pulse" : "opacity-0"
              }`}
            />
          </button>
          <ParticleEmitter active={ctaHovered} />
        </div>

        {/* Mobile Menu Toggle - Animated morphing hamburger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative w-12 h-12 flex items-center justify-center text-zinc-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-500/30"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <div className="relative w-6 h-5">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out origin-center ${
                isMobileMenuOpen
                  ? "top-2 rotate-45 bg-cyan-400"
                  : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-2 block h-0.5 bg-current transition-all duration-300 ease-out ${
                isMobileMenuOpen
                  ? "w-0 opacity-0"
                  : "w-6 opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-out origin-center ${
                isMobileMenuOpen
                  ? "top-2 -rotate-45 bg-cyan-400"
                  : "top-4"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu - Premium slide-in with staggered animations */}
      <div
        className={`md:hidden fixed inset-x-0 top-[73px] bottom-0 z-40 transition-all duration-500 ease-out ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop blur */}
        <div
          className={`absolute inset-0 bg-[#08090a]/95 backdrop-blur-xl transition-opacity duration-500 ${
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Content */}
        <div className="relative h-full flex flex-col px-6 py-8 overflow-y-auto">
          {/* Status bar */}
          <div
            className={`flex items-center gap-3 mb-8 pb-6 border-b border-white/[0.05] transition-all duration-500 ${
              isMobileMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4"
            }`}
          >
            <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">
                System Online
              </span>
            </span>
            <span className="text-xs text-zinc-600">v2.0</span>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link, index) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-lg font-medium py-4 px-5 rounded-2xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 group ${
                    isActive
                      ? "text-white bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.03] border border-transparent hover:border-white/[0.08]"
                  }`}
                  style={{
                    transform: isMobileMenuOpen
                      ? "translateX(0)"
                      : "translateX(-20px)",
                    opacity: isMobileMenuOpen ? 1 : 0,
                    transition: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${
                      index * 80 + 100
                    }ms`,
                  }}
                >
                  <span className="flex items-center justify-between">
                    <span className="flex items-center gap-3">
                      {/* Number indicator */}
                      <span
                        className={`text-sm font-mono ${
                          isActive ? "text-cyan-400" : "text-zinc-600"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      {link.label}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                    )}
                  </span>
                  {/* Animated border on hover */}
                  <span
                    className={`absolute inset-0 rounded-2xl border border-cyan-500/0 group-hover:border-cyan-500/20 transition-all duration-300 ${
                      isActive ? "border-cyan-500/20" : ""
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* CTA Section */}
          <div
            className="mt-auto pt-8"
            style={{
              transform: isMobileMenuOpen
                ? "translateY(0)"
                : "translateY(20px)",
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${
                NAV_LINKS.length * 80 + 200
              }ms`,
            }}
          >
            <button className="w-full relative px-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-base font-semibold overflow-hidden transition-all duration-300 active:scale-[0.98] group">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>

            {/* Contact info */}
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-zinc-600">
              <a
                href="mailto:hello@asklena.ai"
                className="hover:text-cyan-400 transition-colors"
              >
                hello@asklena.ai
              </a>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                24/7 Support
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
