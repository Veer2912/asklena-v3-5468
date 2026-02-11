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
  Server,
  Sparkles,
} from "lucide-react";

// Animated counter hook
const useAnimatedCounter = (target: number, duration = 2000, suffix = "") => {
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

  return { count, ref, suffix };
};

// Voice Waveform Component - elegant music visualizer style
const VoiceWaveform = () => {
  const bars = 18;
  return (
    <div className="relative flex items-center justify-center gap-[3px] h-20 px-8 py-4 rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.06]">
      {[...Array(bars)].map((_, i) => {
        const baseHeight = Math.sin((i / bars) * Math.PI) * 60 + 20;
        return (
          <div
            key={i}
            className="w-1 rounded-full bg-gradient-to-t from-cyan-500 via-blue-500 to-purple-500 animate-waveform"
            style={{
              height: `${baseHeight}%`,
              animationDelay: `${i * 0.08}s`,
              opacity: 0.7 + Math.sin((i / bars) * Math.PI) * 0.3,
            }}
          />
        );
      })}
    </div>
  );
};

// Stat Card with Icon
const StatCard = ({
  value,
  label,
  icon: Icon,
}: {
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}) => (
  <div className="flex items-center gap-4 px-5 py-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-cyan-500/20 transition-all duration-300 group">
    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/10 to-purple-500/10 flex items-center justify-center group-hover:from-cyan-500/20 group-hover:to-purple-500/20 transition-colors">
      <Icon className="w-5 h-5 text-cyan-400" />
    </div>
    <div>
      <div className="text-lg font-bold text-white">{value}</div>
      <div className="text-xs text-zinc-500">{label}</div>
    </div>
  </div>
);

// Bento Feature Card
const BentoCard = ({
  icon: Icon,
  title,
  description,
  large = false,
  color = "cyan",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  large?: boolean;
  color?: "cyan" | "purple" | "blue";
}) => {
  const colorClasses = {
    cyan: "from-cyan-500/20 to-cyan-500/5 group-hover:from-cyan-500/30 text-cyan-400",
    purple: "from-purple-500/20 to-purple-500/5 group-hover:from-purple-500/30 text-purple-400",
    blue: "from-blue-500/20 to-blue-500/5 group-hover:from-blue-500/30 text-blue-400",
  };
  
  const glowColors = {
    cyan: "shadow-cyan-500/20",
    purple: "shadow-purple-500/20",
    blue: "shadow-blue-500/20",
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-6 transition-all duration-300 hover:border-white/[0.12] hover:shadow-xl ${glowColors[color]} ${
        large ? "md:col-span-2 md:row-span-1" : ""
      }`}
    >
      {/* Subtle grain texture */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }} />
      
      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color].split(' ').slice(0, 3).join(' ')} flex items-center justify-center mb-4 transition-all duration-300`}>
          <Icon className={`w-6 h-6 ${colorClasses[color].split(' ').pop()}`} />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

// Integration Marquee
const IntegrationMarquee = ({ reverse = false }: { reverse?: boolean }) => {
  const integrations = [
    "Calendly", "Google Calendar", "Google Meet", "Zoom", "Google Drive",
    "Gmail", "HubSpot", "Twilio", "Shopify", "Odoo",
  ];
  
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] group">
      <div className={`flex gap-4 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} group-hover:[animation-play-state:paused]`}>
        {[...integrations, ...integrations].map((name, i) => (
          <div
            key={i}
            className="flex-shrink-0 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-cyan-500/20 transition-all duration-300"
          >
            <span className="text-zinc-500 text-sm font-medium hover:text-zinc-300 transition-colors whitespace-nowrap">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Industry Tab Button
const IndustryTab = ({
  name,
  active,
  onClick,
}: {
  name: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
      active
        ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/20"
        : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
    }`}
  >
    {name}
  </button>
);

// Stats Display - Large format
const LargeStatDisplay = ({
  value,
  label,
  icon: Icon,
}: {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  icon: React.ComponentType<{ className?: string }>;
}) => {
  const { count, ref } = useAnimatedCounter(value);
  return (
    <div ref={ref} className="text-center">
      <Icon className="w-8 h-8 text-cyan-400 mx-auto mb-3 opacity-60" />
      <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
        {value === 99.9 ? "99.9" : count}
        {value === 40 || value === 10 ? "+" : value === 99.9 ? "%" : value === 800 ? "ms" : "M+"}
      </div>
      <div className="text-zinc-500 text-sm">{label}</div>
    </div>
  );
};

// Security Badge
const SecurityBadge = ({ name }: { name: string }) => (
  <div className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-400 text-sm font-medium hover:border-cyan-500/20 hover:text-zinc-300 transition-all duration-300">
    {name}
  </div>
);

// FAQ Accordion Item
const FAQItem = ({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className={`border-b border-white/[0.06] last:border-b-0 ${isOpen ? 'bg-white/[0.02]' : ''} transition-colors duration-300`}>
    <button
      onClick={onToggle}
      className="w-full py-5 px-4 flex items-center justify-between text-left group"
    >
      <span className={`font-medium pr-4 transition-colors duration-300 ${isOpen ? 'text-cyan-400' : 'text-zinc-200 group-hover:text-white'}`}>
        {question}
      </span>
      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-cyan-500/20' : 'bg-white/[0.05]'}`}>
        {isOpen ? (
          <Minus className="w-4 h-4 text-cyan-400" />
        ) : (
          <Plus className="w-4 h-4 text-zinc-400 group-hover:text-zinc-300" />
        )}
      </div>
    </button>
    <div
      className={`overflow-hidden transition-all duration-300 ease-out ${
        isOpen ? "max-h-48 pb-5" : "max-h-0"
      }`}
    >
      <p className="text-zinc-400 text-sm leading-relaxed px-4 animate-fade-in">{answer}</p>
    </div>
  </div>
);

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

// Main page component
export default function Home() {
  const [activeIndustry, setActiveIndustry] = useState("Healthcare");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const features = [
    {
      icon: Languages,
      title: "Natural Speech",
      description: "Supports 40+ languages with native-level fluency and natural conversation flow that feels truly human.",
      large: true,
      color: "cyan" as const,
    },
    {
      icon: Brain,
      title: "Contextual Intelligence",
      description: "Understands context and intent to provide relevant, accurate responses.",
      color: "purple" as const,
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Deploy worldwide with low-latency infrastructure across all regions.",
      color: "blue" as const,
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Sub-200ms response times for natural, real-time conversations that never lag.",
      large: true,
      color: "purple" as const,
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption with SOC 2, HIPAA, and GDPR compliance.",
      color: "cyan" as const,
    },
    {
      icon: MessageSquare,
      title: "Omnichannel Ready",
      description: "Seamlessly integrate across phone, web, mobile, and messaging platforms.",
      color: "blue" as const,
    },
  ];

  const industries = ["Healthcare", "Logistics", "Financial", "Education", "HR", "Ecommerce"];

  const securityBadges = ["ISO 27001", "SOC 2", "GDPR", "HIPAA", "CCPA", "PCI DSS"];

  const faqs = [
    {
      question: "What is AskLena and how does it work?",
      answer: "AskLena is an enterprise Voice AI platform that enables natural, human-like conversations at scale. Our AI agents use advanced natural language processing to understand context and respond naturally in 40+ languages.",
    },
    {
      question: "How quickly can I deploy AskLena?",
      answer: "Most organizations can deploy AskLena within 2-4 weeks. We provide comprehensive onboarding support, including integration assistance and workflow configuration.",
    },
    {
      question: "What integrations does AskLena support?",
      answer: "AskLena integrates with major platforms including Salesforce, HubSpot, Zendesk, Calendly, Google Workspace, Microsoft 365, Zoom, Twilio, and more.",
    },
    {
      question: "Is AskLena compliant with data privacy regulations?",
      answer: "Yes, AskLena is fully compliant with GDPR, HIPAA, SOC 2, ISO 27001, CCPA, and PCI DSS with enterprise-grade security measures.",
    },
    {
      question: "Can AskLena handle multiple languages?",
      answer: "AskLena supports over 40 languages with native-level fluency, including automatic language detection and seamless language switching.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#08090a]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Gradient mesh background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[120px] animate-float-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[120px] animate-float-medium" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[100px] animate-float-gentle" />
        </div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Badge */}
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] mb-8 animate-pulse-subtle">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-zinc-300">Powered by Gemini 2.0</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Voice AI</span>
              <span className="text-white"> That</span>
              <br />
              <span className="text-white">Sounds Human</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Enterprise-grade conversational AI that transforms customer interactions with natural, intelligent voice agents.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="flex justify-center mb-12">
              <VoiceWaveform />
            </div>
          </ScrollReveal>

          {/* CTA buttons */}
          <ScrollReveal delay={400}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-[1.02]">
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
              <button className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold text-sm flex items-center gap-2 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                <Play className="w-4 h-4" />
                Watch Demo
              </button>
            </div>
          </ScrollReveal>

          {/* Stats cards */}
          <ScrollReveal delay={500}>
            <div className="flex flex-wrap justify-center gap-4">
              <StatCard value="99.9%" label="Uptime" icon={Activity} />
              <StatCard value="10K+" label="Concurrent Calls" icon={Phone} />
              <StatCard value="<200ms" label="Latency" icon={Clock} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative" id="features">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything You Need
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
            <p className="text-zinc-400 max-w-2xl mx-auto mt-6">
              Powerful capabilities designed to transform your customer interactions
            </p>
          </ScrollReveal>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 80}>
                <BentoCard {...feature} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 relative overflow-hidden" id="integrations">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">
              Integrations
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Works With Your Stack
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Seamlessly integrate with the platforms you already use
            </p>
          </ScrollReveal>

          <div className="space-y-4">
            <IntegrationMarquee />
            <IntegrationMarquee reverse />
          </div>
        </div>
      </section>

      {/* Live Demo Section */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <ScrollReveal>
              <span className="inline-block text-sm font-semibold text-pink-400 tracking-wider uppercase mb-4">
                Live Demo
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Experience AskLena
              </h2>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                See how our AI handles real conversations across different industries. Select an industry and watch Lena in action.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {industries.map((industry) => (
                  <IndustryTab
                    key={industry}
                    name={industry}
                    active={activeIndustry === industry}
                    onClick={() => setActiveIndustry(industry)}
                  />
                ))}
              </div>
            </ScrollReveal>

            {/* Right - Demo Interface */}
            <ScrollReveal delay={200}>
              <div className="relative">
                {/* Phone mockup frame */}
                <div className="relative mx-auto max-w-[320px] rounded-[40px] bg-gradient-to-b from-zinc-700 to-zinc-900 p-2 shadow-2xl">
                  <div className="rounded-[32px] bg-[#0c1220] overflow-hidden">
                    {/* Notch */}
                    <div className="flex justify-center pt-2 pb-4">
                      <div className="w-20 h-5 bg-black rounded-full" />
                    </div>
                    
                    {/* Demo content */}
                    <div className="px-6 pb-8">
                      {/* Avatar with rings */}
                      <div className="relative w-24 h-24 mx-auto mb-6">
                        <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 animate-ping-slow" />
                        <div className="absolute inset-2 rounded-full border border-cyan-500/30 animate-pulse" />
                        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                          <MessageSquare className="w-8 h-8 text-cyan-400" />
                        </div>
                      </div>
                      
                      <p className="text-zinc-400 text-sm text-center mb-4">
                        AI Agent ready for
                      </p>
                      <p className="text-white font-semibold text-center mb-6">
                        {activeIndustry}
                      </p>
                      
                      {/* Call button with ripple */}
                      <button className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                        <Phone className="w-4 h-4" />
                        Start Demo Call
                      </button>
                      
                      {/* Status indicators */}
                      <div className="flex justify-center gap-4 mt-6">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-xs text-zinc-500">Online</span>
                        </div>
                        <div className="text-xs text-zinc-500">187ms</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section - Full width gradient */}
      <section className="py-24 relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1220] via-[#0f1628] to-[#0c1220]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
        
        {/* Decorative shapes */}
        <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full bg-cyan-500/5 blur-[80px]" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-purple-500/5 blur-[80px]" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              <LargeStatDisplay value={40} label="Languages Supported" icon={Languages} />
              <LargeStatDisplay value={800} label="Response Time" icon={Zap} />
              <LargeStatDisplay value={99.9} label="Uptime Guarantee" icon={Activity} />
              <LargeStatDisplay value={10} label="Conversations" icon={MessageSquare} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Shield Visualization */}
            <ScrollReveal>
              <div className="relative flex items-center justify-center">
                <div className="relative w-64 h-64">
                  {/* Animated gradient rings */}
                  <div className="absolute inset-0 rounded-full border-2 border-cyan-500/10 animate-spin-slow" />
                  <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-reverse-spin" />
                  <div className="absolute inset-8 rounded-full border border-blue-500/15" />
                  
                  {/* Central shield */}
                  <div className="absolute inset-12 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-500/20 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-purple-500/30 flex items-center justify-center backdrop-blur-sm border border-white/10">
                      <Lock className="w-10 h-10 text-cyan-400" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right - Content */}
            <ScrollReveal delay={200}>
              <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
                Security
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Enterprise-Grade Security
              </h2>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Your data is protected by industry-leading security measures and compliance certifications.
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "End-to-end encryption",
                  "Data residency options",
                  "Comprehensive audit logging",
                  "Regular penetration testing",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-cyan-400" />
                    </div>
                    <span className="text-zinc-300">{item}</span>
                  </li>
                ))}
              </ul>
              
              {/* Compliance badges */}
              <div className="flex flex-wrap gap-2">
                {securityBadges.map((badge) => (
                  <SecurityBadge key={badge} name={badge} />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative" id="faq">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-zinc-400">
              Everything you need to know about AskLena
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] overflow-hidden">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFAQ === index}
                  onToggle={() => setOpenFAQ(openFAQ === index ? null : index)}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="relative rounded-3xl overflow-hidden">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10" />
              <div className="absolute inset-0 bg-[#0c1220]" style={{ opacity: 0.8 }} />
              
              {/* Floating shapes */}
              <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-cyan-500/10 blur-[60px]" />
              <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-purple-500/10 blur-[60px]" />
              
              <div className="relative z-10 px-8 py-16 md:px-12 text-center border border-white/[0.06] rounded-3xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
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
                  <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25">
                    <span className="relative z-10 flex items-center gap-2">
                      Start Free Trial
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                  <button className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold text-sm hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                    Contact Sales
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
