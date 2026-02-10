import { Link } from "wouter";
import { Mail, MapPin, Phone, Twitter, Linkedin, Github, Youtube, Send } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Industries", href: "/industries" },
    { label: "Pricing", href: "/pricing" },
    { label: "Integrations", href: "/#integrations" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Status Page", href: "#" },
    { label: "Community", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Twitter, href: "#", label: "Twitter", color: "#1DA1F2" },
  { icon: Linkedin, href: "#", label: "LinkedIn", color: "#0A66C2" },
  { icon: Github, href: "#", label: "GitHub", color: "#ffffff" },
  { icon: Youtube, href: "#", label: "YouTube", color: "#FF0000" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [uptime, setUptime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [copyrightText, setCopyrightText] = useState("");
  const fullCopyright = `© ${new Date().getFullYear()} AskLena. All rights reserved.`;
  const copyrightRef = useRef<boolean>(false);

  // Uptime counter simulation
  useEffect(() => {
    const startDate = new Date('2024-01-01');
    const updateUptime = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setUptime({ days, hours, minutes, seconds });
    };
    updateUptime();
    const interval = setInterval(updateUptime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Typewriter effect for copyright
  useEffect(() => {
    if (copyrightRef.current) return;
    copyrightRef.current = true;
    
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= fullCopyright.length) {
        setCopyrightText(fullCopyright.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);
    
    return () => clearInterval(typeInterval);
  }, [fullCopyright]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSending(true);
    // Simulate sending
    setTimeout(() => {
      setIsSending(false);
      setEmail("");
    }, 2000);
  };

  return (
    <footer className="relative bg-void pt-20 pb-8 overflow-hidden">
      {/* Circuit board pattern at top edge */}
      <div className="absolute top-0 left-0 right-0 h-32 overflow-hidden">
        <svg className="w-full h-full opacity-10" viewBox="0 0 1200 100" preserveAspectRatio="none">
          {/* Circuit lines */}
          <path d="M0 80 H100 L120 60 H300 L320 40 H500" stroke="url(#circuitGradient)" strokeWidth="1" fill="none" className="animate-draw-circuit-1" />
          <path d="M500 40 H600 L620 60 H800 L820 80 H1000" stroke="url(#circuitGradient)" strokeWidth="1" fill="none" className="animate-draw-circuit-2" />
          <path d="M1000 80 H1100 L1120 50 H1200" stroke="url(#circuitGradient)" strokeWidth="1" fill="none" className="animate-draw-circuit-3" />
          <path d="M200 90 V60 H400 V30" stroke="url(#circuitGradient)" strokeWidth="1" fill="none" className="animate-draw-circuit-4" />
          <path d="M700 90 V50 H900 V20" stroke="url(#circuitGradient)" strokeWidth="1" fill="none" className="animate-draw-circuit-5" />
          {/* Circuit nodes */}
          <circle cx="100" cy="80" r="3" fill="#00f0ff" className="animate-pulse" />
          <circle cx="320" cy="40" r="3" fill="#8b5cf6" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <circle cx="620" cy="60" r="3" fill="#00f0ff" className="animate-pulse" style={{ animationDelay: '1s' }} />
          <circle cx="1000" cy="80" r="3" fill="#8b5cf6" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
          <defs>
            <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
        {/* Gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/50 to-void" />
      </div>

      {/* Grid pattern background */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-void to-transparent" />
      
      {/* Decorative line with glow */}
      <div className="absolute top-0 left-0 right-0">
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent blur-sm" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Newsletter Section - Transmission Input */}
        <div className="ground-control-card rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden group">
          {/* Corner brackets */}
          <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-cyan/30" />
          <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-cyan/30" />
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-cyan/30" />
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-cyan/30" />
          
          {/* Animated background glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan/10 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
          <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-purple/10 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
          
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <div className="flex items-center gap-2 justify-center lg:justify-start mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-mono text-cyan/70 uppercase tracking-wider">Transmission Ready</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Stay ahead with <span className="gradient-text">Voice AI</span>
              </h3>
              <p className="text-foreground/60 max-w-md">
                Get the latest updates on AI voice technology, product features, and industry insights.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className={`relative transition-all duration-300 ${isEmailFocused ? 'scale-[1.02]' : ''}`}>
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan/50 font-mono text-xs">
                  {"> tx:"}
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsEmailFocused(true)}
                  onBlur={() => setIsEmailFocused(false)}
                  placeholder="your@email.com"
                  className={`pl-14 pr-5 py-3 rounded-xl bg-void/50 border text-foreground placeholder:text-foreground/40 focus:outline-none transition-all duration-300 w-full sm:w-72 font-mono ${
                    isEmailFocused 
                      ? 'border-cyan/50 shadow-[0_0_20px_rgba(0,240,255,0.15),0_0_40px_rgba(0,240,255,0.1)] ring-1 ring-cyan/30' 
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  aria-label="Email address for newsletter"
                />
                {/* Glow effect underneath */}
                <div className={`absolute inset-x-0 -bottom-2 h-4 bg-cyan/20 blur-xl transition-opacity duration-300 ${isEmailFocused ? 'opacity-100' : 'opacity-0'}`} />
              </div>
              <button 
                type="submit"
                disabled={isSending}
                className="transmission-button px-8 py-3 rounded-xl text-sm font-semibold text-void whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 relative overflow-hidden group/btn"
              >
                <span className={`relative z-10 flex items-center justify-center gap-2 transition-transform duration-300 ${isSending ? 'translate-y-10' : ''}`}>
                  <Send className="w-4 h-4" />
                  Transmit
                </span>
                {/* Sending particles animation */}
                {isSending && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="sending-particles" />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded-lg w-fit">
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
            <p className="text-foreground/50 text-sm mb-6 max-w-xs">
              Enterprise-grade Voice AI that sounds human. Powering the next generation of customer interactions.
            </p>
            
            {/* Social Icons in Hexagonal Pods */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="hex-social-pod group/social"
                  aria-label={social.label}
                >
                  <div 
                    className="hex-pod-inner"
                    style={{ '--hover-color': social.color } as React.CSSProperties}
                  >
                    <social.icon className="w-4 h-4 transition-transform duration-300 group-hover/social:scale-110" />
                  </div>
                  {/* Energy burst on hover */}
                  <div className="hex-energy-burst" style={{ '--burst-color': social.color } as React.CSSProperties} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan/50" />
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="footer-link text-sm text-foreground/50 hover:text-cyan transition-all duration-200 focus:outline-none focus-visible:text-cyan focus-visible:underline inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-10 py-6 border-y border-white/5">
          <a 
            href="mailto:hello@asklena.ai" 
            className="flex items-center gap-2 text-foreground/50 hover:text-cyan transition-colors duration-200 text-sm focus:outline-none focus-visible:text-cyan focus-visible:underline"
          >
            <Mail className="w-4 h-4" />
            hello@asklena.ai
          </a>
          <a 
            href="tel:+1-800-ASKLENA" 
            className="flex items-center gap-2 text-foreground/50 hover:text-cyan transition-colors duration-200 text-sm focus:outline-none focus-visible:text-cyan focus-visible:underline"
          >
            <Phone className="w-4 h-4" />
            +1-800-ASKLENA
          </a>
          <span className="flex items-center gap-2 text-foreground/50 text-sm">
            <MapPin className="w-4 h-4" />
            San Francisco, CA
          </span>
        </div>

        {/* Status Bar - Ground Control Station style */}
        <div className="status-bar rounded-xl p-4 mb-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Systems Online Status */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="status-indicator online" />
                <span className="font-mono text-xs text-cyan uppercase tracking-wider">Systems Online</span>
              </div>
              <div className="h-4 w-px bg-white/10" />
              <div className="font-mono text-xs text-foreground/40">
                <span className="text-cyan">{uptime.days}</span>d{' '}
                <span className="text-cyan">{String(uptime.hours).padStart(2, '0')}</span>h{' '}
                <span className="text-cyan">{String(uptime.minutes).padStart(2, '0')}</span>m{' '}
                <span className="text-cyan">{String(uptime.seconds).padStart(2, '0')}</span>s
              </div>
            </div>
            
            {/* Status indicators */}
            <div className="flex items-center gap-4 text-xs font-mono text-foreground/40">
              <div className="flex items-center gap-1.5">
                <span className="status-indicator online small" />
                <span>API</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="status-indicator online small" />
                <span>Voice</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="status-indicator online small" />
                <span>AI Core</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright with typewriter effect */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/40">
          <p className="font-mono">
            {copyrightText}
            <span className="inline-block w-2 h-4 bg-cyan/50 ml-1 animate-blink" />
          </p>
          <p>Made with <span className="text-pink animate-pulse">💜</span> for the future of voice</p>
        </div>
      </div>
    </footer>
  );
};
