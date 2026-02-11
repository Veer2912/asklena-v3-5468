import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Globe,
  Brain,
  Zap,
  Shield,
  MessageSquare,
  Languages,
  Check,
  Play,
  ArrowRight,
  Plus,
  Minus,
  Phone,
  Clock,
  Activity,
  Lock,
  Mic,
  Search,
  ChevronLeft,
  ChevronRight,
  Server,
} from "lucide-react";

// Animated counter hook
const useAnimatedCounter = (target: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const increment = target / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return { count, ref };
};

// Scroll reveal wrapper
const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// =====================================================
// HERO - THE VOICE UNIVERSE
// =====================================================

const VoiceUniverseHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Deep space background with aurora effect */}
      <div className="absolute inset-0 bg-[#08090a]">
        {/* Gradient aurora layers */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-1/4 w-[800px] h-[600px] bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-[120px] animate-aurora-1" />
          <div className="absolute top-1/3 right-1/4 w-[600px] h-[500px] bg-gradient-to-bl from-purple-600/20 via-pink-500/10 to-transparent rounded-full blur-[100px] animate-aurora-2" />
          <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[400px] bg-gradient-to-tr from-blue-500/15 via-cyan-400/10 to-transparent rounded-full blur-[80px] animate-aurora-3" />
        </div>
        
        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }} />
        
        {/* Particle constellation */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/40 animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Central Voice Sphere */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]">
        {/* Orbital rings */}
        <div className="absolute inset-0 animate-spin-very-slow">
          <div className="absolute inset-8 border border-dashed border-cyan-500/20 rounded-full" />
        </div>
        <div className="absolute inset-0 animate-reverse-spin-slow">
          <div className="absolute inset-16 border border-dashed border-purple-500/20 rounded-full" />
        </div>
        <div className="absolute inset-0 animate-spin-medium">
          <div className="absolute inset-24 border border-cyan-500/10 rounded-full" />
        </div>
        
        {/* Central glowing sphere */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48">
          {/* Outer glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-purple-500/30 blur-xl animate-pulse-glow" />
          
          {/* Core sphere with particle effect */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-cyan-500/40 via-blue-600/30 to-purple-600/40 backdrop-blur-sm border border-white/10 overflow-hidden">
            {/* Voice wave visualization inside sphere */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-end gap-[2px] h-16">
                {[...Array(24)].map((_, i) => (
                  <div
                    key={i}
                    className="w-[3px] rounded-full bg-gradient-to-t from-cyan-400 via-blue-400 to-purple-400 animate-voice-bar"
                    style={{
                      animationDelay: `${i * 0.05}s`,
                      height: `${20 + Math.sin((i / 24) * Math.PI) * 80}%`,
                    }}
                  />
                ))}
              </div>
            </div>
            
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-radial from-white/10 via-transparent to-transparent" />
          </div>
          
          {/* Particle ring around sphere */}
          <div className="absolute inset-0 animate-spin-slow">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-cyan-400/60 blur-[1px]"
                style={{
                  left: `${50 + 45 * Math.cos((i / 12) * Math.PI * 2)}%`,
                  top: `${50 + 45 * Math.sin((i / 12) * Math.PI * 2)}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Floating icon orbs */}
        <div className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/30 to-cyan-600/20 backdrop-blur-sm border border-cyan-500/30 flex items-center justify-center animate-float-orbit-1" style={{ left: '10%', top: '20%' }}>
          <Mic className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="absolute w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/30 to-purple-600/20 backdrop-blur-sm border border-purple-500/30 flex items-center justify-center animate-float-orbit-2" style={{ right: '15%', top: '30%' }}>
          <Globe className="w-4 h-4 text-purple-400" />
        </div>
        <div className="absolute w-11 h-11 rounded-full bg-gradient-to-br from-blue-500/30 to-blue-600/20 backdrop-blur-sm border border-blue-500/30 flex items-center justify-center animate-float-orbit-3" style={{ right: '10%', bottom: '25%' }}>
          <Clock className="w-5 h-5 text-blue-400" />
        </div>
        <div className="absolute w-10 h-10 rounded-full bg-gradient-to-br from-pink-500/30 to-pink-600/20 backdrop-blur-sm border border-pink-500/30 flex items-center justify-center animate-float-orbit-4" style={{ left: '15%', bottom: '30%' }}>
          <Shield className="w-4 h-4 text-pink-400" />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] mb-8 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-sm text-zinc-400">Powered by Gemini 2.0</span>
          </div>
        </ScrollReveal>

        {/* Massive headline with artistic treatment */}
        <ScrollReveal delay={100}>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter mb-8">
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
              Voice AI
            </span>
            <span className="block text-white/90 text-[0.7em] font-light tracking-tight">
              That Sounds
            </span>
            <span className="block text-transparent text-[0.85em]" style={{
              WebkitTextStroke: '1px rgba(255,255,255,0.3)',
            }}>
              Human.
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Enterprise-grade conversational AI that transforms customer interactions with natural, intelligent voice agents.
          </p>
        </ScrollReveal>

        {/* CTA on glass platform */}
        <ScrollReveal delay={300}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm">
            <button className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-[1.02]">
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
            <button className="px-8 py-4 rounded-xl border border-white/10 text-white font-semibold text-sm flex items-center gap-2 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
              <Play className="w-4 h-4" />
              Watch Demo
            </button>
          </div>
        </ScrollReveal>

        {/* Floating stat cards - asymmetric */}
        <ScrollReveal delay={400}>
          <div className="flex flex-wrap justify-center gap-4 mt-16 max-w-3xl mx-auto">
            <div className="glass-stat-card translate-y-4">
              <div className="stat-bracket" />
              <Activity className="w-4 h-4 text-cyan-400 mb-1" />
              <div className="text-xl font-bold text-white">99.9%</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Uptime</div>
            </div>
            <div className="glass-stat-card -translate-y-2">
              <div className="stat-bracket" />
              <Phone className="w-4 h-4 text-purple-400 mb-1" />
              <div className="text-xl font-bold text-white">10K+</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Concurrent</div>
            </div>
            <div className="glass-stat-card translate-y-6">
              <div className="stat-bracket" />
              <Zap className="w-4 h-4 text-pink-400 mb-1" />
              <div className="text-xl font-bold text-white">&lt;200ms</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Latency</div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// FEATURES - CAPABILITY CARDS WITH MASONRY LAYOUT
// =====================================================

const CapabilityCard = ({
  icon: Icon,
  title,
  description,
  visualType,
  color,
  size = "normal",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  visualType: "waveform" | "globe" | "speedometer" | "shield" | "brain" | "network";
  color: "cyan" | "purple" | "pink" | "blue";
  size?: "normal" | "large" | "tall";
}) => {
  const colorClasses = {
    cyan: { border: "border-cyan-500/20 hover:border-cyan-500/40", glow: "shadow-cyan-500/10 hover:shadow-cyan-500/20", text: "text-cyan-400", bg: "from-cyan-500/20 to-cyan-500/5" },
    purple: { border: "border-purple-500/20 hover:border-purple-500/40", glow: "shadow-purple-500/10 hover:shadow-purple-500/20", text: "text-purple-400", bg: "from-purple-500/20 to-purple-500/5" },
    pink: { border: "border-pink-500/20 hover:border-pink-500/40", glow: "shadow-pink-500/10 hover:shadow-pink-500/20", text: "text-pink-400", bg: "from-pink-500/20 to-pink-500/5" },
    blue: { border: "border-blue-500/20 hover:border-blue-500/40", glow: "shadow-blue-500/10 hover:shadow-blue-500/20", text: "text-blue-400", bg: "from-blue-500/20 to-blue-500/5" },
  };

  const sizeClasses = {
    normal: "col-span-1 row-span-1",
    large: "col-span-1 md:col-span-2 row-span-1",
    tall: "col-span-1 row-span-1 md:row-span-2",
  };

  const renderVisual = () => {
    switch (visualType) {
      case "waveform":
        return (
          <div className="flex items-center justify-center gap-[2px] h-12">
            {[...Array(16)].map((_, i) => (
              <div
                key={i}
                className={`w-1 rounded-full bg-gradient-to-t ${color === 'cyan' ? 'from-cyan-500 to-cyan-300' : color === 'purple' ? 'from-purple-500 to-purple-300' : 'from-blue-500 to-blue-300'} animate-voice-bar`}
                style={{
                  animationDelay: `${i * 0.08}s`,
                  height: `${30 + Math.sin((i / 16) * Math.PI) * 70}%`,
                }}
              />
            ))}
          </div>
        );
      case "globe":
        return (
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-spin-slow" />
            <div className="absolute inset-2 rounded-full border border-dashed border-cyan-500/20 animate-reverse-spin" />
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/20" />
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"
                style={{
                  left: `${30 + Math.random() * 40}%`,
                  top: `${30 + Math.random() * 40}%`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>
        );
      case "speedometer":
        return (
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(139,92,246,0.2)" strokeWidth="6" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="url(#speedGradient)" strokeWidth="6" strokeDasharray="220" strokeDashoffset="55" strokeLinecap="round" className="animate-speed-fill" />
              <defs>
                <linearGradient id="speedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
          </div>
        );
      case "shield":
        return (
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="w-10 h-10 text-cyan-500/30" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center animate-pulse">
              <Shield className="w-8 h-8 text-cyan-400" />
            </div>
            <div className="absolute inset-0 animate-shield-scan">
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            </div>
          </div>
        );
      case "brain":
        return (
          <div className="relative w-16 h-16">
            <Brain className="w-full h-full text-purple-500/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-purple-400 animate-pulse" />
            </div>
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-purple-400/60 animate-neural-pulse"
                style={{
                  left: `${20 + i * 20}%`,
                  top: `${30 + (i % 2) * 40}%`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        );
      case "network":
        return (
          <div className="relative w-16 h-16">
            {[...Array(6)].map((_, i) => {
              const angle = (i / 6) * Math.PI * 2;
              const x = 50 + 30 * Math.cos(angle);
              const y = 50 + 30 * Math.sin(angle);
              return (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-pink-400 animate-pulse"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              );
            })}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
            </div>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * Math.PI * 2;
                const x = 50 + 30 * Math.cos(angle);
                const y = 50 + 30 * Math.sin(angle);
                return (
                  <line key={i} x1="50" y1="50" x2={x} y2={y} stroke="rgba(236,72,153,0.3)" strokeWidth="1" />
                );
              })}
            </svg>
          </div>
        );
      default:
        return <Icon className={`w-8 h-8 ${colorClasses[color].text}`} />;
    }
  };

  return (
    <div
      className={`${sizeClasses[size]} group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border ${colorClasses[color].border} p-6 transition-all duration-500 hover:translate-y-[-8px] hover:shadow-2xl ${colorClasses[color].glow}`}
    >
      {/* Gradient overlay on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color].bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="mb-4">
          {renderVisual()}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
        
        {/* Reveal detail on hover */}
        <div className="mt-4 pt-4 border-t border-white/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <div className={`w-1.5 h-1.5 rounded-full ${color === 'cyan' ? 'bg-cyan-400' : color === 'purple' ? 'bg-purple-400' : color === 'pink' ? 'bg-pink-400' : 'bg-blue-400'}`} />
            <span>Learn more</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: Languages,
      title: "Natural Speech",
      description: "Supports 40+ languages with native-level fluency and natural conversation flow.",
      visualType: "waveform" as const,
      color: "cyan" as const,
      size: "large" as const,
    },
    {
      icon: Brain,
      title: "Contextual Intelligence",
      description: "Understands context and intent for relevant, accurate responses.",
      visualType: "brain" as const,
      color: "purple" as const,
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Deploy worldwide with low-latency infrastructure.",
      visualType: "globe" as const,
      color: "blue" as const,
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Sub-200ms response times for natural, real-time conversations.",
      visualType: "speedometer" as const,
      color: "purple" as const,
      size: "large" as const,
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption with SOC 2, HIPAA compliance.",
      visualType: "shield" as const,
      color: "cyan" as const,
    },
    {
      icon: MessageSquare,
      title: "Omnichannel Ready",
      description: "Integrate across phone, web, mobile platforms.",
      visualType: "network" as const,
      color: "pink" as const,
    },
  ];

  return (
    <section className="py-24 relative" id="features">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Powerful capabilities designed to transform your customer interactions
          </p>
        </ScrollReveal>

        {/* Staggered masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 100}>
              <CapabilityCard {...feature} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// =====================================================
// INTEGRATIONS - CONNECTED ECOSYSTEM
// =====================================================

const IntegrationsSection = () => {
  const integrations = [
    { name: "Calendly", desc: "Schedule meetings from calls" },
    { name: "Google Calendar", desc: "Sync appointments" },
    { name: "Google Meet", desc: "Join video calls" },
    { name: "Zoom", desc: "Virtual meetings" },
    { name: "Google Drive", desc: "Access documents" },
    { name: "Gmail", desc: "Send emails" },
    { name: "HubSpot", desc: "CRM integration" },
    { name: "Twilio", desc: "Voice infrastructure" },
    { name: "Shopify", desc: "E-commerce orders" },
    { name: "Odoo", desc: "ERP system" },
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 relative overflow-hidden" id="integrations">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at center, rgba(6,182,212,0.3) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">
            Connected
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Ecosystem
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Seamlessly integrate with the platforms you already use
          </p>
        </ScrollReveal>

        {/* Orbital constellation */}
        <ScrollReveal delay={200}>
          <div className="relative h-[500px] flex items-center justify-center">
            {/* Connection lines SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 500">
              {integrations.map((_, i) => {
                const angle = (i / integrations.length) * Math.PI * 2 - Math.PI / 2;
                const radius = 180;
                const x = 300 + radius * Math.cos(angle);
                const y = 250 + radius * Math.sin(angle);
                return (
                  <g key={i}>
                    <line
                      x1="300"
                      y1="250"
                      x2={x}
                      y2={y}
                      stroke={hoveredIndex === i ? "rgba(6,182,212,0.5)" : "rgba(6,182,212,0.15)"}
                      strokeWidth={hoveredIndex === i ? "2" : "1"}
                      strokeDasharray={hoveredIndex === i ? "0" : "4 4"}
                      className="transition-all duration-300"
                    />
                    {/* Animated dot on line */}
                    <circle r="3" fill="#06b6d4" opacity={hoveredIndex === i ? "1" : "0.5"}>
                      <animateMotion
                        dur="2s"
                        repeatCount="indefinite"
                        path={`M300,250 L${x},${y}`}
                      />
                    </circle>
                  </g>
                );
              })}
            </svg>

            {/* Central hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative w-32 h-32">
                {/* Rotating rings */}
                <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-spin-slow" />
                <div className="absolute inset-3 rounded-full border border-purple-500/20 animate-reverse-spin" />
                
                {/* Core */}
                <div className="absolute inset-6 rounded-full bg-gradient-to-br from-cyan-500/30 via-blue-600/20 to-purple-500/30 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-white">LENA</div>
                    <div className="text-[10px] text-cyan-400 animate-pulse">CONNECTED</div>
                  </div>
                </div>
                
                {/* Pulse effect */}
                <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-ping-slow" />
              </div>
            </div>

            {/* Integration pods */}
            {integrations.map((integration, i) => {
              const angle = (i / integrations.length) * Math.PI * 2 - Math.PI / 2;
              const radius = 180;
              const x = 50 + (radius / 3) * Math.cos(angle);
              const y = 50 + (radius / 2.5) * Math.sin(angle);
              
              return (
                <div
                  key={i}
                  className="absolute z-10 group cursor-pointer"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className={`relative w-14 h-14 rounded-xl bg-[#0c1220] border transition-all duration-300 flex items-center justify-center ${
                    hoveredIndex === i
                      ? 'border-cyan-500/50 shadow-lg shadow-cyan-500/20 scale-110'
                      : 'border-white/[0.06] hover:border-white/[0.12]'
                  }`}>
                    <span className="text-xs font-medium text-zinc-400 group-hover:text-white transition-colors text-center leading-tight px-1">
                      {integration.name.split(' ')[0]}
                    </span>
                    
                    {/* Tooltip */}
                    <div className={`absolute -bottom-12 left-1/2 -translate-x-1/2 px-3 py-2 rounded-lg bg-[#0c1220] border border-cyan-500/30 transition-all duration-300 whitespace-nowrap ${
                      hoveredIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
                    }`}>
                      <div className="text-xs font-medium text-white">{integration.name}</div>
                      <div className="text-[10px] text-zinc-400">{integration.desc}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// LIVE DEMO - AI COMMAND CENTER
// =====================================================

const LiveDemoSection = () => {
  const [activeIndustry, setActiveIndustry] = useState(2);
  const industries = ["Healthcare", "Logistics", "Financial", "Education", "HR", "Ecommerce"];

  const rotateIndustry = (direction: number) => {
    setActiveIndustry((prev) => (prev + direction + industries.length) % industries.length);
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-pink-400 tracking-wider uppercase mb-4">
            Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Command Center
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative max-w-4xl mx-auto">
            {/* Main holographic screen */}
            <div className="relative rounded-3xl bg-gradient-to-b from-[#0c1220] to-[#080c14] border border-white/[0.06] overflow-hidden">
              {/* Scanlines overlay */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
                backgroundImage: `repeating-linear-gradient(0deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 2px)`,
              }} />
              
              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-500/40" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-500/40" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-500/40" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-500/40" />

              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Left - Controls */}
                  <div>
                    {/* Industry selector carousel */}
                    <div className="mb-8">
                      <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Select Industry</div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => rotateIndustry(-1)}
                          className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.06] hover:border-cyan-500/30 transition-all"
                        >
                          <ChevronLeft className="w-5 h-5 text-zinc-400" />
                        </button>
                        
                        <div className="flex-1 relative h-12 overflow-hidden">
                          <div className="flex items-center justify-center gap-4">
                            {[-1, 0, 1].map((offset) => {
                              const index = (activeIndustry + offset + industries.length) % industries.length;
                              const isActive = offset === 0;
                              return (
                                <div
                                  key={offset}
                                  className={`transition-all duration-300 ${
                                    isActive
                                      ? 'text-lg font-semibold text-white'
                                      : 'text-sm text-zinc-600'
                                  }`}
                                >
                                  {industries[index]}
                                </div>
                              );
                            })}
                          </div>
                          {/* Active indicator bar */}
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
                        </div>

                        <button
                          onClick={() => rotateIndustry(1)}
                          className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.06] hover:border-cyan-500/30 transition-all"
                        >
                          <ChevronRight className="w-5 h-5 text-zinc-400" />
                        </button>
                      </div>
                    </div>

                    {/* Status displays */}
                    <div className="grid grid-cols-3 gap-3 mb-8">
                      <div className="px-3 py-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <div className="text-[10px] text-zinc-500 uppercase">Status</div>
                        <div className="text-sm text-green-400 flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          READY
                        </div>
                      </div>
                      <div className="px-3 py-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <div className="text-[10px] text-zinc-500 uppercase">Latency</div>
                        <div className="text-sm text-cyan-400">187ms</div>
                      </div>
                      <div className="px-3 py-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <div className="text-[10px] text-zinc-500 uppercase">Language</div>
                        <div className="text-sm text-white">EN-US</div>
                      </div>
                    </div>

                    {/* Call button */}
                    <button className="w-full group relative py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25">
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5" />
                        Start Demo Call
                      </span>
                      {/* Ripple effect on hover */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-full h-full bg-white/10 animate-ripple" />
                      </div>
                    </button>
                  </div>

                  {/* Right - AI Avatar visualization */}
                  <div className="flex justify-center">
                    <div className="relative w-48 h-64">
                      {/* Avatar silhouette made of particles */}
                      <div className="absolute inset-0 flex flex-col items-center">
                        {/* Head */}
                        <div className="relative w-20 h-20 rounded-full">
                          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10" />
                          {/* Neural network pattern in head */}
                          <svg className="absolute inset-0 w-full h-full p-3" viewBox="0 0 100 100">
                            {[...Array(8)].map((_, i) => {
                              const x = 20 + Math.random() * 60;
                              const y = 20 + Math.random() * 60;
                              return (
                                <g key={i}>
                                  <circle cx={x} cy={y} r="3" fill="rgba(6,182,212,0.6)" className="animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                                  <line x1="50" y1="50" x2={x} y2={y} stroke="rgba(6,182,212,0.2)" strokeWidth="1" />
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                        
                        {/* Body/torso area with waveform */}
                        <div className="relative w-32 h-32 mt-4">
                          <div className="absolute inset-0 rounded-t-full bg-gradient-to-b from-cyan-500/10 to-transparent border-t border-l border-r border-white/[0.05]" />
                          {/* Voice waveform where mouth would be */}
                          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-[1px]">
                            {[...Array(12)].map((_, i) => (
                              <div
                                key={i}
                                className="w-1 rounded-full bg-cyan-400 animate-voice-bar"
                                style={{
                                  animationDelay: `${i * 0.05}s`,
                                  height: `${8 + Math.sin((i / 12) * Math.PI) * 16}px`,
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* Floating particles */}
                      {[...Array(20)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 rounded-full bg-cyan-400/40 animate-float-particle"
                          style={{
                            left: `${20 + Math.random() * 60}%`,
                            top: `${10 + Math.random() * 80}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 2}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Radar sweep background effect */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
                  <div className="absolute inset-0 rounded-full animate-radar-sweep" style={{
                    background: 'conic-gradient(from 0deg, transparent 0deg, rgba(6,182,212,0.3) 30deg, transparent 60deg)',
                  }} />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// STATS - MISSION CONTROL DASHBOARD
// =====================================================

const StatHologram = ({
  value,
  suffix,
  label,
  visual,
}: {
  value: number;
  suffix: string;
  label: string;
  visual: React.ReactNode;
}) => {
  const { count, ref } = useAnimatedCounter(value, 2000);

  return (
    <div ref={ref} className="relative group">
      {/* Holographic display unit */}
      <div className="relative p-6 rounded-2xl bg-gradient-to-b from-[#0c1220] to-[#080c14] border border-white/[0.06] overflow-hidden transition-all duration-300 group-hover:border-cyan-500/30">
        {/* Corner brackets */}
        <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-cyan-500/40" />
        <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-cyan-500/40" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-cyan-500/40" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-cyan-500/40" />

        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent animate-scan-line" />
        </div>

        {/* Visual */}
        <div className="flex justify-center mb-4">
          {visual}
        </div>

        {/* Number */}
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bold text-white mb-1 font-mono">
            {value === 99.9 ? "99.9" : count}
            <span className="text-cyan-400">{suffix}</span>
          </div>
          <div className="text-xs text-zinc-500 uppercase tracking-wider">{label}</div>
        </div>

        {/* Progress ring behind */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <svg className="w-32 h-32" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(6,182,212,0.3)" strokeWidth="2" />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
              strokeDasharray="283"
              strokeDashoffset="28"
              className="animate-progress-fill"
            />
          </svg>
        </div>

        {/* Pulse effect */}
        <div className="absolute inset-0 rounded-2xl border border-cyan-500/20 animate-stat-pulse opacity-0 group-hover:opacity-100" />
      </div>

      {/* Binary/hex data stream background */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute left-1/2 top-0 text-[8px] text-cyan-500/30 font-mono whitespace-nowrap animate-data-stream">
          01001010 11010101 00101010
        </div>
      </div>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Unique section shape with clip-path */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c1220] via-[#0f1628] to-[#0c1220]" style={{
        clipPath: 'polygon(0 5%, 100% 0, 100% 95%, 0 100%)',
      }} />
      
      {/* Connection lines between stats */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
        <line x1="25%" y1="50%" x2="40%" y2="50%" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="40%" y1="50%" x2="60%" y2="50%" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="60%" y1="50%" x2="75%" y2="50%" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            Performance
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Mission Control
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <ScrollReveal delay={0}>
            <StatHologram
              value={40}
              suffix="+"
              label="Languages"
              visual={
                <div className="relative w-12 h-12">
                  <Globe className="w-full h-full text-cyan-500/30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    {['EN', 'JP', 'ES', 'DE'].map((lang, i) => (
                      <div
                        key={lang}
                        className="absolute text-[8px] text-cyan-400 animate-float-tag"
                        style={{
                          left: `${30 + i * 15}%`,
                          top: `${20 + (i % 2) * 50}%`,
                          animationDelay: `${i * 0.3}s`,
                        }}
                      >
                        {lang}
                      </div>
                    ))}
                  </div>
                </div>
              }
            />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <StatHologram
              value={800}
              suffix="ms"
              label="Response Time"
              visual={
                <div className="relative w-12 h-12">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(139,92,246,0.2)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#8b5cf6" strokeWidth="8" strokeDasharray="251" strokeDashoffset="25" strokeLinecap="round" className="animate-speed-meter" />
                  </svg>
                  <Zap className="absolute inset-0 m-auto w-5 h-5 text-purple-400" />
                </div>
              }
            />
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <StatHologram
              value={99.9}
              suffix="%"
              label="Uptime"
              visual={
                <div className="relative w-12 h-12 flex items-center justify-center gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      {[...Array(3)].map((_, j) => (
                        <div
                          key={j}
                          className="w-2 h-2 rounded-sm bg-green-500 animate-pulse"
                          style={{ animationDelay: `${(i + j) * 0.1}s` }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              }
            />
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <StatHologram
              value={10}
              suffix="M+"
              label="Conversations"
              visual={
                <div className="relative w-12 h-12">
                  <MessageSquare className="w-full h-full text-pink-500/30" />
                  <div className="absolute top-1 right-1 w-3 h-3 rounded-full bg-pink-500 flex items-center justify-center">
                    <div className="text-[6px] text-white font-bold">∞</div>
                  </div>
                </div>
              }
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// SECURITY - CYBER FORTRESS
// =====================================================

const SecuritySection = () => {
  const certifications = [
    { name: "ISO 27001", color: "cyan" },
    { name: "SOC 2", color: "purple" },
    { name: "GDPR", color: "blue" },
    { name: "HIPAA", color: "cyan" },
    { name: "CCPA", color: "purple" },
    { name: "PCI DSS", color: "blue" },
  ];

  const securityFeatures = [
    "End-to-end encryption",
    "Data residency options",
    "Comprehensive audit logging",
    "Regular penetration testing",
    "Zero-trust architecture",
    "Real-time threat detection",
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Subtle code rain background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-[10px] text-cyan-500 font-mono animate-code-rain"
            style={{
              left: `${i * 5}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          >
            {Array(30).fill(0).map(() => Math.round(Math.random())).join('')}
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Shield Fortress Visualization */}
          <ScrollReveal>
            <div className="relative flex items-center justify-center h-[400px]">
              {/* Central shield */}
              <div className="relative w-64 h-64">
                {/* Layered hexagonal segments */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
                  {/* Outer hexagon ring - rotating */}
                  <g className="animate-spin-very-slow" style={{ transformOrigin: '100px 100px' }}>
                    {[...Array(6)].map((_, i) => {
                      const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
                      const x = 100 + 80 * Math.cos(angle);
                      const y = 100 + 80 * Math.sin(angle);
                      return (
                        <polygon
                          key={i}
                          points={`${x},${y - 15} ${x + 13},${y - 7.5} ${x + 13},${y + 7.5} ${x},${y + 15} ${x - 13},${y + 7.5} ${x - 13},${y - 7.5}`}
                          fill="rgba(6,182,212,0.1)"
                          stroke="rgba(6,182,212,0.3)"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </g>
                  
                  {/* Inner hexagon - counter rotating */}
                  <g className="animate-reverse-spin-slow" style={{ transformOrigin: '100px 100px' }}>
                    {[...Array(6)].map((_, i) => {
                      const angle = (i / 6) * Math.PI * 2;
                      const x = 100 + 50 * Math.cos(angle);
                      const y = 100 + 50 * Math.sin(angle);
                      return (
                        <polygon
                          key={i}
                          points={`${x},${y - 10} ${x + 8.7},${y - 5} ${x + 8.7},${y + 5} ${x},${y + 10} ${x - 8.7},${y + 5} ${x - 8.7},${y - 5}`}
                          fill="rgba(139,92,246,0.1)"
                          stroke="rgba(139,92,246,0.3)"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </g>

                  {/* Central shield icon */}
                  <g transform="translate(100, 100)">
                    <Shield className="w-16 h-16" style={{ transform: 'translate(-32px, -32px)' }} fill="rgba(6,182,212,0.2)" stroke="#06b6d4" strokeWidth="1" />
                  </g>
                </svg>

                {/* Scanning line effect */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-shield-scan-vertical" />
                </div>

                {/* Pulse rings */}
                <div className="absolute inset-8 rounded-full border border-cyan-500/20 animate-pulse-ring" />
                <div className="absolute inset-16 rounded-full border border-purple-500/20 animate-pulse-ring" style={{ animationDelay: '0.5s' }} />

                {/* Security score */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-white/10">
                  <span className="text-xs text-zinc-400">Security Score: </span>
                  <span className="text-sm font-bold text-cyan-400">A+</span>
                </div>
              </div>

              {/* Orbiting certification badges */}
              {certifications.map((cert, i) => {
                const angle = (i / certifications.length) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + 42 * Math.cos(angle);
                const y = 50 + 42 * Math.sin(angle);
                return (
                  <div
                    key={cert.name}
                    className="absolute w-16 h-16 rounded-xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] flex items-center justify-center text-center animate-float-badge"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                      animationDelay: `${i * 0.2}s`,
                    }}
                  >
                    <span className="text-[10px] font-medium text-zinc-400">{cert.name}</span>
                  </div>
                );
              })}

              {/* Threat deflection animation */}
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-red-500/60 animate-threat-deflect"
                  style={{
                    animationDelay: `${i * 2}s`,
                    left: `${10 + i * 30}%`,
                    top: '20%',
                  }}
                />
              ))}
            </div>
          </ScrollReveal>

          {/* Right - Content */}
          <ScrollReveal delay={200}>
            <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
              Trust & Security
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Cyber Fortress
            </h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Your data is protected by multiple layers of enterprise-grade security, ensuring complete peace of mind.
            </p>

            {/* Security features with animated checkmarks */}
            <ul className="space-y-3">
              {securityFeatures.map((feature, i) => (
                <li key={feature} className="flex items-center gap-3 group">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center relative overflow-hidden">
                    <Check className="w-3 h-3 text-cyan-400 animate-draw-check" style={{ animationDelay: `${i * 0.1}s` }} />
                  </div>
                  <span className="text-zinc-300 group-hover:text-white transition-colors">{feature}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// FAQ - KNOWLEDGE TERMINAL
// =====================================================

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = ["all", "general", "technical", "pricing", "security"];

  const faqs = [
    {
      question: "What is AskLena and how does it work?",
      answer: "AskLena is an enterprise Voice AI platform that enables natural, human-like conversations at scale. Our AI agents use advanced natural language processing to understand context and respond naturally in 40+ languages.",
      category: "general",
    },
    {
      question: "How quickly can I deploy AskLena?",
      answer: "Most organizations can deploy AskLena within 2-4 weeks. We provide comprehensive onboarding support, including integration assistance and workflow configuration.",
      category: "technical",
    },
    {
      question: "What integrations does AskLena support?",
      answer: "AskLena integrates with major platforms including Salesforce, HubSpot, Zendesk, Calendly, Google Workspace, Microsoft 365, Zoom, Twilio, and more.",
      category: "technical",
    },
    {
      question: "Is AskLena compliant with data privacy regulations?",
      answer: "Yes, AskLena is fully compliant with GDPR, HIPAA, SOC 2, ISO 27001, CCPA, and PCI DSS with enterprise-grade security measures.",
      category: "security",
    },
    {
      question: "What are the pricing options?",
      answer: "We offer flexible pricing starting at $0.50/minute with volume discounts. Enterprise plans include custom pricing based on your specific needs.",
      category: "pricing",
    },
  ];

  const filteredFaqs = faqs.filter(faq => 
    (activeCategory === "all" || faq.category === activeCategory) &&
    (searchQuery === "" || faq.question.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section className="py-24 relative" id="faq">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">
            Support
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Knowledge Terminal
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          {/* Terminal container */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] overflow-hidden">
            {/* Terminal header */}
            <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between bg-black/20">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs font-mono text-zinc-500">LENA KNOWLEDGE BASE v2.0</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] text-zinc-500">ONLINE</span>
              </div>
            </div>

            {/* Search bar */}
            <div className="p-4 border-b border-white/[0.06]">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500 font-mono text-sm">&gt; search:</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type your question..."
                  className="w-full pl-24 pr-4 py-3 bg-black/30 border border-white/[0.06] rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/40 font-mono text-sm"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              </div>
            </div>

            {/* Category tabs */}
            <div className="px-4 py-3 border-b border-white/[0.06] flex gap-2 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded text-xs font-mono uppercase transition-all ${
                    activeCategory === cat
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* FAQ items */}
            <div className="relative">
              {/* Scrolling binary background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02]">
                <div className="absolute top-0 left-4 text-[10px] text-cyan-500 font-mono whitespace-nowrap animate-scroll-binary">
                  01001100 01000101 01001110 01000001 00100000 01000001 01001001
                </div>
              </div>

              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className={`border-b border-white/[0.04] last:border-b-0 ${
                    openFAQ === index ? 'bg-white/[0.02]' : ''
                  } transition-colors duration-300`}
                >
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full py-4 px-4 flex items-start justify-between text-left group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-cyan-500 font-mono text-sm shrink-0">&gt;</span>
                      <div>
                        <span className="text-xs text-zinc-600 font-mono">query: </span>
                        <span className={`font-medium transition-colors ${
                          openFAQ === index ? 'text-cyan-400' : 'text-zinc-200 group-hover:text-white'
                        }`}>
                          '{faq.question}'
                        </span>
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded flex items-center justify-center transition-all ${
                      openFAQ === index ? 'bg-cyan-500/20 rotate-180' : 'bg-white/[0.05]'
                    }`}>
                      {openFAQ === index ? (
                        <Minus className="w-4 h-4 text-cyan-400" />
                      ) : (
                        <Plus className="w-4 h-4 text-zinc-400" />
                      )}
                    </div>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      openFAQ === index ? 'max-h-48' : 'max-h-0'
                    }`}
                  >
                    <div className="px-4 pb-4 pl-8">
                      <div className="flex items-start gap-3">
                        <span className="text-purple-500 font-mono text-sm shrink-0">&lt;</span>
                        <div>
                          <span className="text-xs text-zinc-600 font-mono">response: </span>
                          <p className="text-zinc-400 text-sm leading-relaxed inline animate-typewriter">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// CTA SECTION
// =====================================================

const CTASection = () => {
  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="relative rounded-3xl overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10" />
            <div className="absolute inset-0 bg-[#0c1220]" style={{ opacity: 0.85 }} />

            {/* Floating particles */}
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-cyan-400/30 animate-float-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${5 + Math.random() * 5}s`,
                }}
              />
            ))}

            <div className="relative z-10 px-8 py-16 md:px-16 text-center border border-white/[0.06] rounded-3xl">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Ready to Transform Your
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Customer Experience?
                </span>
              </h2>
              <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
                Join thousands of companies using AskLena to deliver exceptional voice experiences.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-[1.02]">
                  <span className="relative z-10 flex items-center gap-2">
                    Start Free Trial
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </button>
                <button className="px-8 py-4 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// MAIN PAGE
// =====================================================

export default function Home() {
  return (
    <div className="min-h-screen bg-[#08090a]">
      <Navigation />
      <VoiceUniverseHero />
      <FeaturesSection />
      <IntegrationsSection />
      <LiveDemoSection />
      <StatsSection />
      <SecuritySection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
