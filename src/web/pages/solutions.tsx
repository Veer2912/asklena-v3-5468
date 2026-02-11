import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Phone,
  Calendar,
  Headphones,
  Package,
  Target,
  Bell,
  MessageSquare,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Clock,
  PhoneIncoming,
  PhoneOutgoing,
  Play,
  Pause,
  Zap,
  Globe,
  Shield,
  Users,
  ChevronDown,
  Mic,
  Bot,
  Activity,
  Sparkles,
  Heart,
  Building2,
  ArrowDown,
} from "lucide-react";

// =====================================================
// UTILITY HOOKS & COMPONENTS
// =====================================================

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
      { threshold: 0.1, rootMargin: "50px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// =====================================================
// HERO SECTION - "Endless Possibilities"
// =====================================================

const HeroSection = () => {
  const actionIcons = [
    { icon: Calendar, label: "Book", angle: -60, delay: 0, color: "#00f0ff" },
    { icon: Package, label: "Orders", angle: -20, delay: 100, color: "#8b5cf6" },
    { icon: Headphones, label: "Support", angle: 20, delay: 200, color: "#ec4899" },
    { icon: TrendingUp, label: "Sales", angle: 60, delay: 300, color: "#10b981" },
    { icon: Clock, label: "24/7", angle: 100, delay: 400, color: "#f59e0b" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#08090a]">
      {/* Animated background gradient */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(139,92,246,0.1) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-500/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24">
        <div className="flex flex-col items-center">
          {/* Central Visualization */}
          <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px] mb-12">
            {/* Outer rotating ring */}
            <div 
              className="absolute inset-0 rounded-full border border-cyan-500/10 animate-spin"
              style={{ animationDuration: "30s" }}
            />
            
            {/* Middle rotating ring (opposite direction) */}
            <div 
              className="absolute inset-8 rounded-full border border-purple-500/10 animate-spin"
              style={{ animationDuration: "25s", animationDirection: "reverse" }}
            />

            {/* Energy lines from center */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500">
              <defs>
                <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {actionIcons.map((item, i) => {
                const angleRad = (item.angle * Math.PI) / 180;
                const startX = 250;
                const startY = 250;
                const endX = 250 + Math.cos(angleRad) * 180;
                const endY = 250 + Math.sin(angleRad) * 180;
                return (
                  <g key={i}>
                    <line
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke={item.color}
                      strokeWidth="2"
                      strokeOpacity="0.3"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      style={{ animationDelay: `${item.delay}ms` }}
                    />
                    {/* Animated particle along line */}
                    <circle r="3" fill={item.color}>
                      <animateMotion
                        dur="2s"
                        repeatCount="indefinite"
                        begin={`${item.delay}ms`}
                      >
                        <mpath xlinkHref={`#path-${i}`} />
                      </animateMotion>
                    </circle>
                    <path
                      id={`path-${i}`}
                      d={`M${startX},${startY} L${endX},${endY}`}
                      fill="none"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Central microphone hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {/* Pulsing glow */}
              <div className="absolute inset-0 -m-8 rounded-full bg-cyan-500/20 blur-xl animate-pulse" />
              <div className="absolute inset-0 -m-4 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 blur-md animate-pulse" style={{ animationDelay: "0.5s" }} />
              
              {/* Main hub */}
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#0d0d12] to-[#0a0a0f] border border-cyan-500/30 flex items-center justify-center shadow-[0_0_40px_rgba(0,240,255,0.3)]">
                <div className="absolute inset-[2px] rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />
                <Mic className="w-10 h-10 text-cyan-400 relative z-10 animate-pulse" />
              </div>
            </div>

            {/* Action icons orbiting */}
            {actionIcons.map((item, i) => {
              const Icon = item.icon;
              const angleRad = (item.angle * Math.PI) / 180;
              const radius = 180;
              const x = Math.cos(angleRad) * radius;
              const y = Math.sin(angleRad) * radius;
              
              return (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 transition-all duration-700"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    animationDelay: `${item.delay}ms`,
                  }}
                >
                  <div 
                    className="relative group cursor-pointer"
                    style={{ animationDelay: `${item.delay}ms` }}
                  >
                    {/* Glow */}
                    <div 
                      className="absolute inset-0 -m-2 rounded-xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: item.color }}
                    />
                    
                    {/* Icon container */}
                    <div 
                      className="relative w-14 h-14 rounded-xl bg-[#0d0d12]/90 backdrop-blur-sm border flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ borderColor: `${item.color}40` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: item.color }} />
                    </div>
                    
                    {/* Label */}
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-zinc-500 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Headline */}
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-6 tracking-tight">
              <span className="text-white">One Voice.</span>{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Infinite Actions.
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <p className="text-lg md:text-xl text-zinc-400 text-center max-w-2xl mb-10">
              See what becomes possible when AI handles your calls
            </p>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal delay={200}>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="group px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:-translate-y-0.5">
                <span className="flex items-center gap-2">
                  Explore Solutions
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </span>
              </button>
              <button className="px-8 py-4 rounded-full bg-white/[0.05] border border-white/[0.1] text-white font-semibold transition-all duration-300 hover:bg-white/[0.08] hover:border-white/[0.15]">
                Watch Demo
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#08090a] to-transparent" />
    </section>
  );
};

// =====================================================
// SOLUTION EXPLORER - Interactive Experience
// =====================================================

interface SolutionData {
  id: string;
  title: string;
  icon: React.ElementType;
  color: string;
  description: string;
  workflow: string[];
  benefits: string[];
  integrations: string[];
  metric: string;
  metricValue: string;
}

const SOLUTIONS: SolutionData[] = [
  {
    id: "support",
    title: "Handle Support Calls",
    icon: Headphones,
    color: "#00f0ff",
    description: "Resolve customer issues instantly with intelligent, empathetic AI that understands context and provides accurate solutions.",
    workflow: ["Customer calls", "Issue identified", "Knowledge searched", "Solution provided", "Ticket created if needed"],
    benefits: ["24/7 availability", "Instant resolution", "Consistent quality", "Reduced wait times"],
    integrations: ["Zendesk", "Salesforce", "HubSpot"],
    metric: "first-call resolution",
    metricValue: "85%",
  },
  {
    id: "appointments",
    title: "Book Appointments",
    icon: Calendar,
    color: "#8b5cf6",
    description: "Seamlessly schedule meetings, consultations, and appointments while checking availability in real-time.",
    workflow: ["Call received", "Availability checked", "Slot selected", "Calendar updated", "Confirmation sent"],
    benefits: ["Zero double-bookings", "Timezone aware", "Multi-calendar sync", "Automated reminders"],
    integrations: ["Google Calendar", "Calendly", "Outlook"],
    metric: "booking completion",
    metricValue: "94%",
  },
  {
    id: "orders",
    title: "Manage Orders",
    icon: Package,
    color: "#ec4899",
    description: "Handle order inquiries, track shipments, process returns, and update customers on their purchase status.",
    workflow: ["Order inquiry", "Status retrieved", "Information shared", "Action taken", "Customer updated"],
    benefits: ["Real-time tracking", "Instant updates", "Easy modifications", "Return processing"],
    integrations: ["Shopify", "WooCommerce", "Odoo"],
    metric: "query resolution",
    metricValue: "92%",
  },
  {
    id: "leads",
    title: "Qualify Leads",
    icon: Target,
    color: "#10b981",
    description: "Engage prospects, ask qualifying questions, score leads, and route hot opportunities to your sales team.",
    workflow: ["Lead calls in", "Needs assessed", "Questions asked", "Lead scored", "Sales notified"],
    benefits: ["24/7 lead capture", "Consistent qualification", "Instant routing", "Higher conversion"],
    integrations: ["HubSpot", "Salesforce", "Pipedrive"],
    metric: "lead qualification",
    metricValue: "3x faster",
  },
  {
    id: "reminders",
    title: "Send Reminders",
    icon: Bell,
    color: "#f59e0b",
    description: "Proactively reach out for appointment reminders, payment due dates, and important notifications.",
    workflow: ["Trigger event", "Contact initiated", "Message delivered", "Response captured", "Action logged"],
    benefits: ["Reduced no-shows", "Timely payments", "Personal touch", "Automated follow-up"],
    integrations: ["Twilio", "Gmail", "SMS Gateway"],
    metric: "reminder success",
    metricValue: "97%",
  },
  {
    id: "feedback",
    title: "Collect Feedback",
    icon: MessageSquare,
    color: "#06b6d4",
    description: "Gather customer feedback, conduct surveys, and capture insights through natural conversations.",
    workflow: ["Survey triggered", "Call placed", "Questions asked", "Responses captured", "Insights analyzed"],
    benefits: ["Higher response rates", "Richer insights", "Real-time data", "Sentiment analysis"],
    integrations: ["Typeform", "Google Sheets", "Analytics"],
    metric: "response rate",
    metricValue: "68%",
  },
];

const SolutionExplorer = () => {
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSelectSolution = (id: string) => {
    if (id === selectedSolution) {
      setSelectedSolution(null);
      return;
    }
    setIsAnimating(true);
    setTimeout(() => {
      setSelectedSolution(id);
      setIsAnimating(false);
    }, 300);
  };

  const activeSolution = SOLUTIONS.find((s) => s.id === selectedSolution);

  return (
    <section className="relative py-32 bg-[#08090a]">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6 border border-cyan-500/20">
              <Sparkles className="w-4 h-4" />
              Solution Explorer
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              What do you want to{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                achieve
              </span>
              ?
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Select a goal to see how AskLena transforms your voice operations
            </p>
          </div>
        </ScrollReveal>

        {/* Solution Tiles - Honeycomb Layout */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16">
          {SOLUTIONS.map((solution, index) => {
            const Icon = solution.icon;
            const isSelected = selectedSolution === solution.id;
            
            return (
              <ScrollReveal key={solution.id} delay={index * 100}>
                <button
                  onClick={() => handleSelectSolution(solution.id)}
                  className={`group relative w-40 h-40 md:w-48 md:h-48 transition-all duration-500 ${
                    isSelected ? "scale-110 z-10" : "hover:scale-105"
                  }`}
                >
                  {/* Hexagonal shape using clip-path */}
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                    }`}
                    style={{
                      background: `radial-gradient(circle at center, ${solution.color}30, transparent 70%)`,
                      filter: "blur(20px)",
                    }}
                  />
                  
                  <div
                    className={`relative h-full rounded-2xl bg-[#0d0d12]/90 backdrop-blur-sm border transition-all duration-300 flex flex-col items-center justify-center p-6 ${
                      isSelected
                        ? "border-opacity-100 shadow-lg"
                        : "border-white/[0.08] hover:border-opacity-50"
                    }`}
                    style={{
                      borderColor: isSelected ? solution.color : undefined,
                      boxShadow: isSelected ? `0 0 30px ${solution.color}40` : undefined,
                    }}
                  >
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                        isSelected ? "scale-110" : "group-hover:scale-105"
                      }`}
                      style={{
                        backgroundColor: `${solution.color}15`,
                        border: `1px solid ${solution.color}40`,
                      }}
                    >
                      <Icon className="w-7 h-7" style={{ color: solution.color }} />
                    </div>
                    
                    {/* Title */}
                    <span className={`text-sm md:text-base font-medium text-center transition-colors duration-300 ${
                      isSelected ? "text-white" : "text-zinc-400 group-hover:text-white"
                    }`}>
                      {solution.title}
                    </span>

                    {/* Selection indicator */}
                    {isSelected && (
                      <div 
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: solution.color }}
                      />
                    )}
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Expanded Solution Detail */}
        <div
          className={`transition-all duration-500 overflow-hidden ${
            activeSolution && !isAnimating ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {activeSolution && (
            <div 
              className="relative rounded-3xl bg-[#0d0d12]/80 backdrop-blur-xl border p-8 md:p-12"
              style={{ borderColor: `${activeSolution.color}30` }}
            >
              {/* Glow effect */}
              <div 
                className="absolute inset-0 rounded-3xl opacity-20"
                style={{
                  background: `radial-gradient(ellipse at top, ${activeSolution.color}20, transparent 50%)`,
                }}
              />

              <div className="relative z-10 grid md:grid-cols-2 gap-12">
                {/* Left: Description & Demo */}
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div 
                      className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{ 
                        backgroundColor: `${activeSolution.color}15`,
                        border: `1px solid ${activeSolution.color}40`,
                      }}
                    >
                      <activeSolution.icon className="w-8 h-8" style={{ color: activeSolution.color }} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                      {activeSolution.title}
                    </h3>
                  </div>

                  <p className="text-zinc-400 text-lg mb-8">
                    {activeSolution.description}
                  </p>

                  {/* Workflow visualization */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                      How It Works
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeSolution.workflow.map((step, i) => (
                        <div key={i} className="flex items-center">
                          <span 
                            className="px-3 py-1.5 rounded-full text-sm font-medium"
                            style={{
                              backgroundColor: `${activeSolution.color}15`,
                              color: activeSolution.color,
                            }}
                          >
                            {step}
                          </span>
                          {i < activeSolution.workflow.length - 1 && (
                            <ArrowRight className="w-4 h-4 mx-1 text-zinc-600" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <button 
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: activeSolution.color,
                      boxShadow: `0 0 20px ${activeSolution.color}40`,
                    }}
                  >
                    See Live Demo
                    <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Right: Benefits, Integrations, Metric */}
                <div className="space-y-8">
                  {/* Key Metric */}
                  <div 
                    className="p-6 rounded-2xl"
                    style={{ 
                      backgroundColor: `${activeSolution.color}10`,
                      border: `1px solid ${activeSolution.color}30`,
                    }}
                  >
                    <span className="text-sm text-zinc-500 uppercase tracking-wider">
                      Companies see
                    </span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span 
                        className="text-4xl font-bold"
                        style={{ color: activeSolution.color }}
                      >
                        {activeSolution.metricValue}
                      </span>
                      <span className="text-zinc-400">{activeSolution.metric}</span>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                      Key Benefits
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {activeSolution.benefits.map((benefit, i) => (
                        <div 
                          key={i}
                          className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05]"
                        >
                          <Check className="w-4 h-4" style={{ color: activeSolution.color }} />
                          <span className="text-sm text-zinc-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Integrations */}
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                      Works With
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {activeSolution.integrations.map((integration, i) => (
                        <span 
                          key={i}
                          className="px-4 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-zinc-300"
                        >
                          {integration}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// =====================================================
// INBOUND VS OUTBOUND COMPARISON
// =====================================================

const InboundOutboundSection = () => {
  return (
    <section className="relative py-32 bg-gradient-to-b from-[#08090a] to-[#0a0b10]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Direction
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Whether customers call you or you reach out to them, Lena handles both seamlessly
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Inbound Column */}
          <ScrollReveal delay={100}>
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 -m-4 rounded-3xl bg-cyan-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative h-full rounded-2xl bg-[#0d0d12]/80 backdrop-blur-sm border border-cyan-500/20 p-8 md:p-10 overflow-hidden">
                {/* Visual: Calls flowing in */}
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-20">
                  <div className="relative w-32 h-32">
                    <div className="absolute inset-0 rounded-full bg-cyan-500/30 animate-ping" style={{ animationDuration: '3s' }} />
                    <div className="absolute inset-4 rounded-full bg-cyan-500/40 animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
                    <div className="absolute inset-8 rounded-full bg-cyan-500/50" />
                  </div>
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6">
                    <PhoneIncoming className="w-8 h-8 text-cyan-400" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-2">Inbound</h3>
                  <p className="text-cyan-400 font-medium mb-6">Receive & Respond</p>

                  {/* Description */}
                  <p className="text-zinc-400 mb-8">
                    Handle incoming customer calls with intelligence and empathy. No more hold times, no more frustrated customers.
                  </p>

                  {/* Best for */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                      Best For
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {["Customer Support", "Appointment Booking", "Order Inquiries", "General Questions"].map((item, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm border border-cyan-500/20"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sample scenarios */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03]">
                      <Phone className="w-5 h-5 text-cyan-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-white font-medium">"Hi, I need to check my order status"</p>
                        <p className="text-xs text-zinc-500 mt-1">Lena retrieves order details instantly</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03]">
                      <Calendar className="w-5 h-5 text-cyan-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-white font-medium">"I'd like to schedule an appointment"</p>
                        <p className="text-xs text-zinc-500 mt-1">Lena checks availability and books</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Outbound Column */}
          <ScrollReveal delay={200}>
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 -m-4 rounded-3xl bg-purple-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative h-full rounded-2xl bg-[#0d0d12]/80 backdrop-blur-sm border border-purple-500/20 p-8 md:p-10 overflow-hidden">
                {/* Visual: Calls radiating out */}
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-20">
                  <div className="relative w-32 h-32">
                    <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping" style={{ animationDuration: '2s' }} />
                    <div className="absolute inset-4 rounded-full border-2 border-purple-500/40 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.3s' }} />
                    <div className="absolute inset-8 rounded-full border-2 border-purple-500/50 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.6s' }} />
                    <div className="absolute inset-12 rounded-full bg-purple-500/50" />
                  </div>
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-6">
                    <PhoneOutgoing className="w-8 h-8 text-purple-400" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-2">Outbound</h3>
                  <p className="text-purple-400 font-medium mb-6">Reach & Engage</p>

                  {/* Description */}
                  <p className="text-zinc-400 mb-8">
                    Proactively reach your customers with timely reminders, follow-ups, and important updates at scale.
                  </p>

                  {/* Best for */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                      Best For
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {["Appointment Reminders", "Follow-ups", "Surveys", "Payment Collection"].map((item, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-400 text-sm border border-purple-500/20"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sample scenarios */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03]">
                      <Bell className="w-5 h-5 text-purple-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-white font-medium">"Your appointment is tomorrow at 3pm"</p>
                        <p className="text-xs text-zinc-500 mt-1">Reduces no-shows by 60%</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03]">
                      <MessageSquare className="w-5 h-5 text-purple-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-white font-medium">"Quick feedback on your recent visit?"</p>
                        <p className="text-xs text-zinc-500 mt-1">3x higher response than email</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={300}>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-white/[0.08]">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-medium">
                Or use both together for complete coverage
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// THE CONVERSATION EXPERIENCE
// =====================================================

interface ConversationMessage {
  type: "customer" | "ai";
  text: string;
  action?: string;
  sentiment?: "positive" | "neutral";
}

const CONVERSATION_SCENARIOS: { [key: string]: ConversationMessage[] } = {
  support: [
    { type: "customer", text: "Hi, I received a damaged product in my order" },
    { type: "ai", text: "I'm sorry to hear that. I'll help resolve this right away. Can you tell me your order number?", action: "Intent: Product Issue" },
    { type: "customer", text: "It's ORD-12345" },
    { type: "ai", text: "Found it. I see your order included a ceramic vase. I'm processing a replacement shipment now.", action: "Creating replacement order..." },
    { type: "ai", text: "Done! A new vase will arrive in 2-3 business days. You'll receive tracking by email. Anything else I can help with?", action: "Ticket #4521 created", sentiment: "positive" },
  ],
  appointment: [
    { type: "customer", text: "I'd like to book an appointment for next week" },
    { type: "ai", text: "Happy to help! What type of appointment are you looking for?", action: "Intent: Booking" },
    { type: "customer", text: "A consultation with Dr. Smith" },
    { type: "ai", text: "I have availability on Tuesday at 2pm or Thursday at 10am. Which works better for you?", action: "Checking calendar..." },
    { type: "customer", text: "Tuesday at 2pm please" },
    { type: "ai", text: "Perfect! You're booked with Dr. Smith on Tuesday at 2pm. I'll send you a confirmation email with all the details.", action: "Calendar updated", sentiment: "positive" },
  ],
  sales: [
    { type: "customer", text: "I'm interested in learning more about your enterprise plan" },
    { type: "ai", text: "Great choice! The enterprise plan is perfect for scaling businesses. May I ask about your current team size?", action: "Intent: Sales Inquiry" },
    { type: "customer", text: "We have about 50 customer service agents" },
    { type: "ai", text: "Excellent. For a team that size, our enterprise plan can save you up to 40% on operational costs. Shall I connect you with our solutions team for a personalized demo?", action: "Lead score: Hot" },
    { type: "customer", text: "Yes, that would be great" },
    { type: "ai", text: "Perfect! I've scheduled a call with Sarah from our solutions team for tomorrow at 11am. You'll receive a calendar invite shortly.", action: "Demo scheduled • Sales notified", sentiment: "positive" },
  ],
};

const ConversationExperience = () => {
  const [activeScenario, setActiveScenario] = useState("support");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [displayedMessages, setDisplayedMessages] = useState<ConversationMessage[]>([]);
  const [callTimer, setCallTimer] = useState(0);

  const scenarios = [
    { id: "support", label: "Support Call", icon: Headphones },
    { id: "appointment", label: "Appointment", icon: Calendar },
    { id: "sales", label: "Sales Inquiry", icon: Target },
  ];

  useEffect(() => {
    if (!isPlaying) return;

    const messages = CONVERSATION_SCENARIOS[activeScenario];
    if (currentMessageIndex >= messages.length) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedMessages((prev) => [...prev, messages[currentMessageIndex]]);
      setCurrentMessageIndex((prev) => prev + 1);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isPlaying, currentMessageIndex, activeScenario]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCallTimer((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePlay = () => {
    setDisplayedMessages([]);
    setCurrentMessageIndex(0);
    setCallTimer(0);
    setIsPlaying(true);
  };

  const handleScenarioChange = (id: string) => {
    setActiveScenario(id);
    setDisplayedMessages([]);
    setCurrentMessageIndex(0);
    setCallTimer(0);
    setIsPlaying(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section className="relative py-32 bg-[#08090a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] opacity-20"
          style={{
            background: "radial-gradient(ellipse at center, rgba(6,182,212,0.1), transparent 60%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-sm font-medium mb-6 border border-purple-500/20">
              <Activity className="w-4 h-4" />
              Live Demo
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              The Conversation{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Watch how Lena handles real conversations in real-time
            </p>
          </div>
        </ScrollReveal>

        {/* Main Demo Interface */}
        <ScrollReveal delay={100}>
          <div className="relative">
            {/* Holographic border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-sm" />
            
            <div className="relative rounded-3xl bg-[#0d0d12]/95 backdrop-blur-xl border border-white/[0.1] overflow-hidden">
              {/* Header with scanlines */}
              <div className="relative px-6 py-4 border-b border-white/[0.08] bg-gradient-to-r from-cyan-500/5 to-purple-500/5">
                <div className="absolute inset-0 opacity-30" style={{
                  backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
                }} />
                
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-sm text-zinc-400">LIVE DEMO</span>
                    </div>
                    <div className="h-4 w-px bg-white/[0.1]" />
                    <span className="text-sm font-mono text-cyan-400">{formatTime(callTimer)}</span>
                  </div>
                  
                  {/* Scenario selector */}
                  <div className="flex items-center gap-2">
                    {scenarios.map((scenario) => {
                      const Icon = scenario.icon;
                      return (
                        <button
                          key={scenario.id}
                          onClick={() => handleScenarioChange(scenario.id)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                            activeScenario === scenario.id
                              ? "bg-white/[0.1] text-white"
                              : "text-zinc-500 hover:text-white hover:bg-white/[0.05]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="hidden sm:inline">{scenario.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Three-panel layout */}
              <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
                {/* Left: Customer's view */}
                <div className="p-6">
                  <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Customer
                  </h4>
                  <div className="space-y-4">
                    {displayedMessages
                      .filter((m) => m.type === "customer")
                      .map((msg, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 animate-fadeIn"
                        >
                          <p className="text-sm text-white">{msg.text}</p>
                        </div>
                      ))}
                    {displayedMessages.length === 0 && (
                      <div className="text-center py-8 text-zinc-600 text-sm">
                        Press play to start the demo
                      </div>
                    )}
                  </div>
                </div>

                {/* Center: AI Processing */}
                <div className="p-6 bg-gradient-to-b from-purple-500/5 to-transparent">
                  <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Bot className="w-4 h-4" />
                    Lena AI
                  </h4>
                  <div className="space-y-4">
                    {displayedMessages
                      .filter((m) => m.type === "ai")
                      .map((msg, i) => (
                        <div key={i} className="animate-fadeIn">
                          {msg.action && (
                            <div className="mb-2 flex items-center gap-2 text-xs text-purple-400">
                              <Activity className="w-3 h-3" />
                              {msg.action}
                            </div>
                          )}
                          <div 
                            className={`p-4 rounded-xl ${
                              msg.sentiment === "positive" 
                                ? "bg-green-500/10 border border-green-500/20" 
                                : "bg-purple-500/10 border border-purple-500/20"
                            }`}
                          >
                            <p className="text-sm text-white">{msg.text}</p>
                          </div>
                        </div>
                      ))}
                    {isPlaying && currentMessageIndex < CONVERSATION_SCENARIOS[activeScenario].length && (
                      <div className="flex items-center gap-2 text-sm text-zinc-500">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                          <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                          <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                        Processing...
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Actions taken */}
                <div className="p-6">
                  <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Actions
                  </h4>
                  <div className="space-y-3">
                    {displayedMessages
                      .filter((m) => m.type === "ai" && m.action)
                      .map((msg, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/[0.05] animate-fadeIn"
                        >
                          <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                            <Check className="w-4 h-4 text-green-400" />
                          </div>
                          <span className="text-sm text-zinc-300">{msg.action}</span>
                        </div>
                      ))}
                    {displayedMessages.filter((m) => m.action).length === 0 && (
                      <div className="text-center py-8 text-zinc-600 text-sm">
                        Actions will appear here
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer with play button */}
              <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-center gap-4">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    isPlaying
                      ? "bg-white/[0.05] text-zinc-500 cursor-not-allowed"
                      : "bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-5 h-5" />
                      Playing...
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Start Demo
                    </>
                  )}
                </button>
                <button className="px-6 py-3 rounded-full bg-white/[0.05] border border-white/[0.1] text-white font-semibold hover:bg-white/[0.08] transition-all duration-300">
                  Try It Yourself
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

// =====================================================
// RESULTS SHOWCASE - Transformation Stories
// =====================================================

interface TransformationStory {
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: { metric: string; value: string }[];
  timeline: string;
}

const TRANSFORMATION_STORIES: TransformationStory[] = [
  {
    company: "Healthcare Provider",
    industry: "Healthcare",
    challenge: "Long wait times and missed appointment reminders leading to 30% no-show rate",
    solution: "Inbound booking + outbound reminders with multi-language support",
    results: [
      { metric: "No-show rate", value: "8%" },
      { metric: "Wait time", value: "-90%" },
      { metric: "Patient satisfaction", value: "96%" },
    ],
    timeline: "3 months",
  },
  {
    company: "E-commerce Brand",
    industry: "Retail",
    challenge: "Overwhelmed support team during peak seasons with 48hr response times",
    solution: "24/7 AI support for order tracking, returns, and product questions",
    results: [
      { metric: "Response time", value: "<30s" },
      { metric: "Resolution rate", value: "85%" },
      { metric: "Cost savings", value: "$2.4M" },
    ],
    timeline: "2 months",
  },
  {
    company: "SaaS Startup",
    industry: "Technology",
    challenge: "Sales team spending 60% of time on unqualified leads",
    solution: "AI-powered lead qualification with instant sales handoff",
    results: [
      { metric: "Qualified leads", value: "+180%" },
      { metric: "Sales productivity", value: "+45%" },
      { metric: "Pipeline value", value: "+$3.2M" },
    ],
    timeline: "6 weeks",
  },
  {
    company: "Financial Services",
    industry: "Finance",
    challenge: "Compliance requirements making support training expensive and slow",
    solution: "AI agents trained on compliance protocols with real-time auditing",
    results: [
      { metric: "Training cost", value: "-75%" },
      { metric: "Compliance rate", value: "100%" },
      { metric: "Call handling", value: "+200%" },
    ],
    timeline: "4 months",
  },
];

const ResultsShowcase = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative py-32 bg-gradient-to-b from-[#0a0b10] to-[#08090a]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 text-pink-400 text-sm font-medium mb-6 border border-pink-500/20">
                <TrendingUp className="w-4 h-4" />
                Success Stories
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                Transformation{" "}
                <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                  Results
                </span>
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => scroll("left")}
                className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-white hover:bg-white/[0.1] transition-all duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-white hover:bg-white/[0.1] transition-all duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Horizontal scroll of stories */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {TRANSFORMATION_STORIES.map((story, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="flex-shrink-0 w-[350px] md:w-[400px] snap-center">
                <div className="h-full rounded-2xl bg-[#0d0d12]/80 backdrop-blur-sm border border-white/[0.08] p-8 hover:border-white/[0.15] transition-all duration-300 group">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{story.company}</h3>
                      <span className="text-sm text-zinc-500">{story.industry}</span>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                      {story.timeline}
                    </div>
                  </div>

                  {/* Challenge */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      Challenge
                    </h4>
                    <p className="text-sm text-zinc-400">{story.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      Solution
                    </h4>
                    <p className="text-sm text-zinc-300">{story.solution}</p>
                  </div>

                  {/* Results */}
                  <div className="pt-6 border-t border-white/[0.08]">
                    <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                      Results
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      {story.results.map((result, i) => (
                        <div key={i} className="text-center">
                          <div className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                            {result.value}
                          </div>
                          <div className="text-xs text-zinc-500 mt-1">{result.metric}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// =====================================================
// INTEGRATION FLOWS
// =====================================================

interface IntegrationFlow {
  trigger: string;
  steps: string[];
  tools: string[];
  color: string;
}

const INTEGRATION_FLOWS: IntegrationFlow[] = [
  {
    trigger: "Appointment booked",
    steps: ["Added to Google Calendar", "Confirmation sent via Gmail", "Reminder scheduled"],
    tools: ["Google Calendar", "Gmail", "Twilio"],
    color: "#00f0ff",
  },
  {
    trigger: "Order inquiry",
    steps: ["Looked up in Shopify", "Status retrieved", "Customer notified"],
    tools: ["Shopify", "SMS Gateway", "CRM"],
    color: "#8b5cf6",
  },
  {
    trigger: "Lead qualified",
    steps: ["Created in HubSpot", "Sales team notified", "Follow-up scheduled"],
    tools: ["HubSpot", "Slack", "Calendar"],
    color: "#ec4899",
  },
];

const IntegrationFlows = () => {
  const [activeFlow, setActiveFlow] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFlow((prev) => (prev + 1) % INTEGRATION_FLOWS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-32 bg-[#08090a]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6 border border-cyan-500/20">
              <Globe className="w-4 h-4" />
              Connected Workflows
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Seamless{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Integrations
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Every conversation triggers automated workflows across your favorite tools
            </p>
          </div>
        </ScrollReveal>

        {/* Flow visualization */}
        <ScrollReveal delay={100}>
          <div className="relative rounded-3xl bg-[#0d0d12]/80 backdrop-blur-sm border border-white/[0.08] p-8 md:p-12 overflow-hidden">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
              backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }} />

            {/* Flow selector */}
            <div className="relative flex flex-wrap justify-center gap-4 mb-12">
              {INTEGRATION_FLOWS.map((flow, i) => (
                <button
                  key={i}
                  onClick={() => setActiveFlow(i)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFlow === i
                      ? "text-white shadow-lg"
                      : "text-zinc-500 hover:text-white bg-white/[0.03] border border-white/[0.05]"
                  }`}
                  style={activeFlow === i ? {
                    backgroundColor: `${flow.color}20`,
                    borderColor: `${flow.color}40`,
                    boxShadow: `0 0 20px ${flow.color}20`,
                  } : {}}
                >
                  {flow.trigger}
                </button>
              ))}
            </div>

            {/* Active flow visualization */}
            <div className="relative">
              {/* Starting point: Customer calls */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                {/* Customer */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center mb-2">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-sm text-zinc-500">Customer calls</span>
                </div>

                <ArrowRight className="w-6 h-6 text-zinc-600 rotate-90 md:rotate-0" />

                {/* Lena processes */}
                <div className="flex flex-col items-center">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-2 animate-pulse"
                    style={{
                      backgroundColor: `${INTEGRATION_FLOWS[activeFlow].color}15`,
                      border: `2px solid ${INTEGRATION_FLOWS[activeFlow].color}40`,
                      boxShadow: `0 0 30px ${INTEGRATION_FLOWS[activeFlow].color}30`,
                    }}
                  >
                    <Bot className="w-9 h-9" style={{ color: INTEGRATION_FLOWS[activeFlow].color }} />
                  </div>
                  <span className="text-sm text-zinc-500">Lena AI</span>
                </div>

                <ArrowRight className="w-6 h-6 text-zinc-600 rotate-90 md:rotate-0" />

                {/* Action steps */}
                <div className="flex flex-col md:flex-row items-center gap-4">
                  {INTEGRATION_FLOWS[activeFlow].steps.map((step, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div 
                        className="px-5 py-3 rounded-xl transition-all duration-500"
                        style={{
                          backgroundColor: `${INTEGRATION_FLOWS[activeFlow].color}10`,
                          border: `1px solid ${INTEGRATION_FLOWS[activeFlow].color}30`,
                        }}
                      >
                        <span className="text-sm text-white whitespace-nowrap">{step}</span>
                      </div>
                      {i < INTEGRATION_FLOWS[activeFlow].steps.length - 1 && (
                        <ArrowRight className="w-4 h-4 hidden md:block" style={{ color: INTEGRATION_FLOWS[activeFlow].color }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools used */}
              <div className="mt-12 flex justify-center">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-sm text-zinc-500">Powered by:</span>
                  {INTEGRATION_FLOWS[activeFlow].tools.map((tool, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-white/[0.05] text-sm text-white">
                      {tool}
                    </span>
                  ))}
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
// BUILD YOUR SOLUTION - Configurator
// =====================================================

const BuildYourSolution = () => {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    goal: "",
    type: "",
    integrations: [] as string[],
    volume: "",
  });

  const goals = [
    { id: "support", label: "Customer Support", icon: Headphones },
    { id: "sales", label: "Sales & Lead Gen", icon: Target },
    { id: "operations", label: "Operations", icon: Building2 },
  ];

  const types = [
    { id: "inbound", label: "Inbound", description: "Receive calls" },
    { id: "outbound", label: "Outbound", description: "Make calls" },
    { id: "both", label: "Both", description: "Full coverage" },
  ];

  const integrations = [
    "Google Calendar", "Salesforce", "HubSpot", "Shopify", "Zendesk", "Slack"
  ];

  const volumes = [
    { id: "starter", label: "< 1,000 mins/mo", price: "$500" },
    { id: "growth", label: "1,000 - 10,000 mins/mo", price: "$2,500" },
    { id: "scale", label: "10,000+ mins/mo", price: "Custom" },
  ];

  const handleIntegrationToggle = (integration: string) => {
    setSelections((prev) => ({
      ...prev,
      integrations: prev.integrations.includes(integration)
        ? prev.integrations.filter((i) => i !== integration)
        : [...prev.integrations, integration],
    }));
  };

  const isStepComplete = () => {
    switch (step) {
      case 1: return !!selections.goal;
      case 2: return !!selections.type;
      case 3: return selections.integrations.length > 0;
      case 4: return !!selections.volume;
      default: return false;
    }
  };

  return (
    <section className="relative py-32 bg-gradient-to-b from-[#08090a] to-[#0d0d12]">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-[800px] h-[600px] opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, rgba(139,92,246,0.1), transparent 60%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-sm font-medium mb-6 border border-purple-500/20">
              <Sparkles className="w-4 h-4" />
              Personalized Solution
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Build Your{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Solution
              </span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Answer a few questions to get a personalized recommendation
            </p>
          </div>
        </ScrollReveal>

        {/* Progress indicator */}
        <ScrollReveal delay={100}>
          <div className="flex items-center justify-center gap-2 mb-12">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    step >= s
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                      : "bg-white/[0.05] text-zinc-500"
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div 
                    className={`w-12 h-0.5 transition-all duration-300 ${
                      step > s ? "bg-gradient-to-r from-purple-500 to-pink-500" : "bg-white/[0.1]"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Step content */}
        <ScrollReveal delay={200}>
          <div className="rounded-3xl bg-[#0d0d12]/80 backdrop-blur-xl border border-white/[0.08] p-8 md:p-12">
            {/* Step 1: Goal */}
            {step === 1 && (
              <div>
                <h3 className="text-xl font-bold text-white mb-6">What's your primary goal?</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {goals.map((goal) => {
                    const Icon = goal.icon;
                    const isSelected = selections.goal === goal.id;
                    return (
                      <button
                        key={goal.id}
                        onClick={() => setSelections((prev) => ({ ...prev, goal: goal.id }))}
                        className={`p-6 rounded-xl border transition-all duration-300 ${
                          isSelected
                            ? "bg-purple-500/10 border-purple-500/50"
                            : "bg-white/[0.02] border-white/[0.08] hover:border-white/[0.15]"
                        }`}
                      >
                        <Icon className={`w-8 h-8 mb-4 ${isSelected ? "text-purple-400" : "text-zinc-500"}`} />
                        <span className={`font-medium ${isSelected ? "text-white" : "text-zinc-400"}`}>
                          {goal.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Type */}
            {step === 2 && (
              <div>
                <h3 className="text-xl font-bold text-white mb-6">What type of calls?</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {types.map((type) => {
                    const isSelected = selections.type === type.id;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setSelections((prev) => ({ ...prev, type: type.id }))}
                        className={`p-6 rounded-xl border text-left transition-all duration-300 ${
                          isSelected
                            ? "bg-purple-500/10 border-purple-500/50"
                            : "bg-white/[0.02] border-white/[0.08] hover:border-white/[0.15]"
                        }`}
                      >
                        <span className={`block font-medium text-lg mb-1 ${isSelected ? "text-white" : "text-zinc-400"}`}>
                          {type.label}
                        </span>
                        <span className="text-sm text-zinc-500">{type.description}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Integrations */}
            {step === 3 && (
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Which tools do you use?</h3>
                <div className="flex flex-wrap gap-3">
                  {integrations.map((integration) => {
                    const isSelected = selections.integrations.includes(integration);
                    return (
                      <button
                        key={integration}
                        onClick={() => handleIntegrationToggle(integration)}
                        className={`px-5 py-3 rounded-full border transition-all duration-300 ${
                          isSelected
                            ? "bg-purple-500/10 border-purple-500/50 text-white"
                            : "bg-white/[0.02] border-white/[0.08] text-zinc-400 hover:border-white/[0.15]"
                        }`}
                      >
                        {integration}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Volume */}
            {step === 4 && (
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Estimated monthly volume?</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {volumes.map((volume) => {
                    const isSelected = selections.volume === volume.id;
                    return (
                      <button
                        key={volume.id}
                        onClick={() => setSelections((prev) => ({ ...prev, volume: volume.id }))}
                        className={`p-6 rounded-xl border text-left transition-all duration-300 ${
                          isSelected
                            ? "bg-purple-500/10 border-purple-500/50"
                            : "bg-white/[0.02] border-white/[0.08] hover:border-white/[0.15]"
                        }`}
                      >
                        <span className={`block font-medium mb-1 ${isSelected ? "text-white" : "text-zinc-400"}`}>
                          {volume.label}
                        </span>
                        <span className="text-sm text-purple-400">Est. {volume.price}/mo</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.08]">
              {step > 1 ? (
                <button
                  onClick={() => setStep((prev) => prev - 1)}
                  className="px-6 py-3 rounded-full text-zinc-400 hover:text-white transition-colors"
                >
                  Back
                </button>
              ) : (
                <div />
              )}
              
              {step < 4 ? (
                <button
                  onClick={() => setStep((prev) => prev + 1)}
                  disabled={!isStepComplete()}
                  className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                    isStepComplete()
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                      : "bg-white/[0.05] text-zinc-500 cursor-not-allowed"
                  }`}
                >
                  Continue
                </button>
              ) : (
                <button
                  disabled={!isStepComplete()}
                  className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                    isStepComplete()
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                      : "bg-white/[0.05] text-zinc-500 cursor-not-allowed"
                  }`}
                >
                  Get Your Custom Demo
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// MAIN PAGE COMPONENT
// =====================================================

export default function Solutions() {
  return (
    <div className="min-h-screen bg-[#08090a] text-white">
      <Navigation />
      <HeroSection />
      <SolutionExplorer />
      <InboundOutboundSection />
      <ConversationExperience />
      <ResultsShowcase />
      <IntegrationFlows />
      <BuildYourSolution />
      <Footer />
    </div>
  );
}
