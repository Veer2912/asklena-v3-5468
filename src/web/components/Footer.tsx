import { Link } from "wouter";
import {
  Mail,
  MapPin,
  Phone,
  Twitter,
  Linkedin,
  Github,
  Youtube,
  ArrowRight,
  Zap,
  Signal,
  Clock,
} from "lucide-react";
import { useState, useEffect } from "react";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "/#features", icon: "→" },
    { label: "Use Cases", href: "/use-cases", icon: "→" },
    { label: "Industries", href: "/industries", icon: "→" },
    { label: "Pricing", href: "/pricing", icon: "→" },
    { label: "Integrations", href: "/#integrations", icon: "→" },
  ],
  Resources: [
    { label: "Documentation", href: "#", icon: "📄" },
    { label: "API Reference", href: "#", icon: "⚡" },
    { label: "Help Center", href: "#", icon: "💡" },
    { label: "Blog", href: "#", icon: "📝" },
    { label: "Community", href: "#", icon: "👥" },
  ],
  Company: [
    { label: "About Us", href: "#", icon: "→" },
    { label: "Careers", href: "#", badge: "Hiring", icon: "→" },
    { label: "Press Kit", href: "#", icon: "→" },
    { label: "Contact", href: "#", icon: "→" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#", icon: "→" },
    { label: "Terms of Service", href: "#", icon: "→" },
    { label: "Cookie Policy", href: "#", icon: "→" },
    { label: "Security", href: "#", icon: "🔒" },
  ],
};

const SOCIAL_LINKS = [
  {
    icon: Twitter,
    href: "#",
    label: "Twitter",
    color: "#1DA1F2",
    hoverClass: "hover:border-[#1DA1F2]/50 hover:shadow-[0_0_20px_rgba(29,161,242,0.3)]",
  },
  {
    icon: Linkedin,
    href: "#",
    label: "LinkedIn",
    color: "#0A66C2",
    hoverClass: "hover:border-[#0A66C2]/50 hover:shadow-[0_0_20px_rgba(10,102,194,0.3)]",
  },
  {
    icon: Github,
    href: "#",
    label: "GitHub",
    color: "#f0f6fc",
    hoverClass: "hover:border-zinc-400/50 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]",
  },
  {
    icon: Youtube,
    href: "#",
    label: "YouTube",
    color: "#FF0000",
    hoverClass: "hover:border-[#FF0000]/50 hover:shadow-[0_0_20px_rgba(255,0,0,0.3)]",
  },
];

const TRUSTED_LOGOS = [
  { name: "TechCorp", logo: "TC" },
  { name: "Innovate AI", logo: "IA" },
  { name: "CloudFirst", logo: "CF" },
  { name: "DataFlow", logo: "DF" },
  { name: "NexGen", logo: "NG" },
  { name: "VoiceTech", logo: "VT" },
];

// Live clock component
const LiveClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="font-mono text-xs tabular-nums">
      {time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })}
      <span className="text-zinc-600 ml-1">UTC</span>
    </span>
  );
};

// Uptime counter
const UptimeCounter = () => {
  const [uptime, setUptime] = useState(99.99);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime((prev) => {
        const variance = (Math.random() - 0.5) * 0.001;
        return Math.max(99.98, Math.min(99.999, prev + variance));
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="font-mono text-xs tabular-nums text-emerald-400">
      {uptime.toFixed(3)}%
    </span>
  );
};

// Pulse animation for social icons row
const PulseRing = () => (
  <div className="absolute inset-0 rounded-xl animate-ping-slow opacity-30 border border-current" />
);

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscriberCount] = useState(10847);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail("");
    }, 3000);
  };

  return (
    <footer className="relative bg-[#08090a] overflow-hidden">
      {/* Decorative top edge with wave/angular cut */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-32"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="footer-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="rgba(6, 182, 212, 0.3)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path
            d="M0,60 Q360,0 720,60 T1440,60 L1440,120 L0,120 Z"
            fill="url(#footer-gradient)"
            opacity="0.1"
          />
        </svg>
        {/* Gradient line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      </div>

      {/* Animated gradient mesh in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.03]"
          style={{
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, transparent 70%)",
            animation: "float-slow 20s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-20 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)",
            animation: "float-medium 15s ease-in-out infinite",
          }}
        />
        {/* Grid pattern with occasional pulse */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Pulse effect along grid */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.05) 0%, transparent 50%)",
            animation: "pulse-subtle 4s ease-in-out infinite",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Trusted By Section - Scrolling logo strip */}
        <div className="pt-16 pb-8 border-b border-white/[0.05]">
          <p className="text-xs text-zinc-600 uppercase tracking-[0.3em] text-center mb-8 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-zinc-700" />
            Trusted by innovative teams worldwide
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-zinc-700" />
          </p>
          <div className="relative overflow-hidden">
            {/* Gradient fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#08090a] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#08090a] to-transparent z-10" />
            {/* Scrolling logos */}
            <div className="flex gap-12 animate-marquee">
              {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((company, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-zinc-600 hover:text-zinc-400 transition-colors duration-300 group cursor-default whitespace-nowrap"
                >
                  <span className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center font-bold text-sm group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5 transition-all duration-300">
                    {company.logo}
                  </span>
                  <span className="text-sm font-medium tracking-wide">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Section - Transmission signup interface */}
        <div className="py-12">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Animated border */}
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 opacity-50" />
            <div
              className="absolute -inset-[1px] rounded-3xl opacity-30"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(6, 182, 212, 0.5) 50%, transparent 100%)",
                backgroundSize: "200% 100%",
                animation: "gradient-flow 3s linear infinite",
              }}
            />

            <div className="relative bg-gradient-to-br from-[#0c1220] via-[#0a0f18] to-[#0c1220] rounded-3xl p-8 md:p-12">
              {/* Corner brackets decoration */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyan-500/30 rounded-tl" />
              <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyan-500/30 rounded-tr" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-500/30 rounded-bl" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyan-500/30 rounded-br" />

              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="text-center lg:text-left">
                  {/* Transmission badge */}
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
                    <Signal className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                      Incoming Transmission
                    </span>
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">
                    Join{" "}
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {subscriberCount.toLocaleString()}+
                    </span>{" "}
                    subscribers
                  </h3>
                  <p className="text-zinc-500 max-w-md text-sm leading-relaxed">
                    Get exclusive insights on Voice AI technology, product updates,
                    and industry-leading strategies delivered to your inbox.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="w-full lg:w-auto">
                  {isSubscribed ? (
                    <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                          className="animate-[draw-check_0.5s_ease-out_forwards]"
                          style={{
                            strokeDasharray: 20,
                            strokeDashoffset: 20,
                            animation: "draw-check 0.5s ease-out forwards",
                          }}
                        />
                      </svg>
                      <span className="font-medium">Transmission received!</span>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="relative group">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => setIsEmailFocused(true)}
                          onBlur={() => setIsEmailFocused(false)}
                          placeholder="your@email.com"
                          className={`px-5 py-3.5 rounded-xl bg-[#08090a] border text-white placeholder:text-zinc-600 focus:outline-none transition-all duration-500 w-full sm:w-72 text-sm ${
                            isEmailFocused
                              ? "border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                              : "border-white/[0.08] hover:border-white/[0.15]"
                          }`}
                          aria-label="Email address for newsletter"
                        />
                        {/* Animated border on focus */}
                        {isEmailFocused && (
                          <div
                            className="absolute inset-0 rounded-xl pointer-events-none"
                            style={{
                              background:
                                "linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.3), transparent)",
                              animation: "border-flow 2s linear infinite",
                            }}
                          />
                        )}
                      </div>
                      <button
                        type="submit"
                        className="group relative px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-semibold whitespace-nowrap flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] active:scale-[0.98]"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          <Zap className="w-4 h-4" />
                          Subscribe
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </span>
                        {/* Transmit animation */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12 py-12 border-t border-white/[0.05]">
          {/* Brand Column - Ground Station Identity */}
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 mb-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-lg w-fit"
            >
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-[2px] rounded-[10px] bg-[#08090a] flex items-center justify-center">
                  {/* Animated voice icon */}
                  <div className="flex items-center gap-[2px] h-6">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-[3px] bg-gradient-to-t from-cyan-500 to-cyan-300 rounded-full"
                        style={{
                          height: `${[35, 55, 80, 55, 35][i]}%`,
                          animation: `waveform ${0.8 + i * 0.1}s ease-in-out infinite`,
                          animationDelay: `${i * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                {/* Glow effect */}
                <div className="absolute -inset-2 rounded-2xl bg-cyan-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight text-white block">
                  Ask<span className="text-cyan-400">Lena</span>
                </span>
                <span className="text-[10px] text-zinc-600 uppercase tracking-widest">
                  Ground Station
                </span>
              </div>
            </Link>
            <p className="text-zinc-500 text-sm mb-6 max-w-xs leading-relaxed">
              Enterprise-grade Voice AI that sounds human. Powering the next
              generation of customer interactions across the globe.
            </p>

            {/* Social Links - Communication channels */}
            <div className="space-y-4">
              <p className="text-xs text-zinc-600 uppercase tracking-widest">
                Communication Channels
              </p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className={`relative w-11 h-11 rounded-xl bg-white/[0.02] border border-white/[0.08] flex items-center justify-center text-zinc-500 transition-all duration-300 hover:scale-110 group ${social.hoverClass}`}
                    aria-label={social.label}
                    style={{
                      animationDelay: `${index * 200}ms`,
                    }}
                  >
                    <social.icon
                      className="w-5 h-5 transition-colors duration-300"
                      style={{
                        color: "currentColor",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = social.color)
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "currentColor")
                      }
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Link Columns with enhanced styling */}
          {Object.entries(FOOTER_LINKS).map(([category, links], idx) => (
            <div key={category} className="relative">
              {/* Category header with underline */}
              <h4 className="text-sm font-semibold text-white mb-5 pb-2 border-b border-white/[0.05] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group text-sm text-zinc-500 hover:text-white transition-all duration-300 focus:outline-none focus-visible:text-cyan-400 inline-flex items-center gap-2"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        {link.label}
                      </span>
                      {(link as any).badge && (
                        <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {(link as any).badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Bar */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 py-8 border-t border-white/[0.05]">
          <a
            href="mailto:hello@asklena.ai"
            className="flex items-center gap-2 text-zinc-500 hover:text-cyan-400 transition-colors duration-300 group"
          >
            <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-sm">hello@asklena.ai</span>
          </a>
          <a
            href="tel:+1-888-ASK-LENA"
            className="flex items-center gap-2 text-zinc-500 hover:text-cyan-400 transition-colors duration-300 group"
          >
            <Phone className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-sm">+1-888-ASK-LENA</span>
          </a>
          <div className="flex items-center gap-2 text-zinc-500">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">San Francisco, CA</span>
          </div>
        </div>

        {/* Status Bar - Ground Station Footer */}
        <div className="relative py-6 border-t border-white/[0.05]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Left: Status indicators */}
            <div className="flex items-center gap-6">
              {/* System status */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-medium text-emerald-400">
                  All Systems Operational
                </span>
              </div>
              {/* Uptime */}
              <div className="hidden sm:flex items-center gap-2 text-zinc-600 text-xs">
                <Signal className="w-3 h-3" />
                Uptime: <UptimeCounter />
              </div>
            </div>

            {/* Center: Copyright */}
            <div className="text-zinc-600 text-sm">
              © {new Date().getFullYear()} AskLena. All rights reserved.
            </div>

            {/* Right: Clock and version */}
            <div className="flex items-center gap-4 text-zinc-600">
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3" />
                <LiveClock />
              </div>
              <span className="hidden sm:inline text-xs font-mono bg-white/[0.03] px-2 py-1 rounded border border-white/[0.05]">
                v2.0
              </span>
            </div>
          </div>

          {/* Legal links */}
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-zinc-600">
            <Link
              href="#"
              className="hover:text-zinc-400 transition-colors duration-300"
            >
              Privacy
            </Link>
            <span className="w-1 h-1 rounded-full bg-zinc-700" />
            <Link
              href="#"
              className="hover:text-zinc-400 transition-colors duration-300"
            >
              Terms
            </Link>
            <span className="w-1 h-1 rounded-full bg-zinc-700" />
            <Link
              href="#"
              className="hover:text-zinc-400 transition-colors duration-300"
            >
              Cookies
            </Link>
            <span className="w-1 h-1 rounded-full bg-zinc-700" />
            <Link
              href="#"
              className="hover:text-zinc-400 transition-colors duration-300"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
