import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Play,
  Clock,
  Users,
  TrendingUp,
  Headphones,
  Calendar,
  ShoppingCart,
  MessageCircle,
  Globe,
  Zap,
  Shield,
  Heart,
  Phone,
  Check,
  ChevronDown,
  Building2,
  Briefcase,
  GraduationCap,
  Truck,
  CreditCard,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  Lock,
  FileCheck,
  Eye,
  Server,
  Sparkles,
} from "lucide-react";

// =====================================================
// UTILITY HOOKS & COMPONENTS
// =====================================================

const useAnimatedCounter = (target: number, duration = 2000, decimals = 0) => {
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
              setCount(decimals > 0 ? parseFloat(start.toFixed(decimals)) : Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, hasAnimated, decimals]);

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
// 1. OPENING CINEMATIC HERO
// Human + AI in Perfect Harmony
// =====================================================

const CinematicHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep atmospheric background */}
      <div className="absolute inset-0 bg-[#050507]">
        {/* Subtle radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.03)_0%,transparent_70%)]" />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/20 animate-float-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[70vh]">
          
          {/* Left: Human Voice Visualization */}
          <ScrollReveal className="relative flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Warm organic waves - human voice */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
                {/* Outer flowing wave */}
                <path
                  d="M100,20 Q140,50 100,100 Q60,150 100,180"
                  fill="none"
                  stroke="url(#humanGradient1)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="animate-wave-flow-1"
                />
                <path
                  d="M80,30 Q120,60 80,100 Q40,140 80,170"
                  fill="none"
                  stroke="url(#humanGradient1)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="animate-wave-flow-2"
                  opacity="0.7"
                />
                <path
                  d="M120,25 Q160,55 120,100 Q80,145 120,175"
                  fill="none"
                  stroke="url(#humanGradient2)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="animate-wave-flow-3"
                  opacity="0.5"
                />
                
                {/* Core warm glow */}
                <circle cx="100" cy="100" r="40" fill="url(#humanCore)" className="animate-pulse-warm" />
                <circle cx="100" cy="100" r="25" fill="url(#humanCoreInner)" />
                
                <defs>
                  <linearGradient id="humanGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#fb923c" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="humanGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
                  </linearGradient>
                  <radialGradient id="humanCore">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="humanCoreInner">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#f97316" stopOpacity="0.2" />
                  </radialGradient>
                </defs>
              </svg>
              
              {/* Human label */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8">
                <span className="text-xs uppercase tracking-[0.3em] text-amber-400/60 font-medium">Human</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Center: Harmony Point - where they meet */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block z-20">
            <div className="relative w-32 h-32">
              {/* Blending visualization */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-500/10 via-purple-500/10 to-cyan-500/10 animate-pulse-harmony blur-xl" />
              <div className="absolute inset-4 rounded-full border border-white/10 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="w-6 h-6 text-white/60 mx-auto mb-1" />
                  <span className="text-[10px] text-white/40 uppercase tracking-wider">Harmony</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: AI Voice Visualization */}
          <ScrollReveal delay={200} className="relative flex justify-center lg:justify-start">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Cool geometric patterns - AI voice */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
                {/* Geometric precision lines */}
                <polygon
                  points="100,30 130,50 130,90 100,110 70,90 70,50"
                  fill="none"
                  stroke="url(#aiGradient1)"
                  strokeWidth="1.5"
                  className="animate-ai-rotate"
                  style={{ transformOrigin: '100px 70px' }}
                />
                <polygon
                  points="100,90 140,115 140,165 100,190 60,165 60,115"
                  fill="none"
                  stroke="url(#aiGradient2)"
                  strokeWidth="1"
                  opacity="0.6"
                  className="animate-ai-rotate-reverse"
                  style={{ transformOrigin: '100px 140px' }}
                />
                
                {/* Connection nodes */}
                {[[100, 30], [130, 50], [130, 90], [100, 110], [70, 90], [70, 50]].map(([x, y], i) => (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="3"
                    fill="#06b6d4"
                    className="animate-pulse"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
                
                {/* Core cool glow */}
                <circle cx="100" cy="100" r="35" fill="url(#aiCore)" className="animate-pulse-cool" />
                <circle cx="100" cy="100" r="20" fill="url(#aiCoreInner)" />
                
                {/* Data flow lines */}
                <line x1="100" y1="30" x2="100" y2="100" stroke="url(#aiGradient1)" strokeWidth="1" strokeDasharray="4 4" className="animate-data-flow" />
                
                <defs>
                  <linearGradient id="aiGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="aiGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
                  </linearGradient>
                  <radialGradient id="aiCore">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="aiCoreInner">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
                  </radialGradient>
                </defs>
              </svg>
              
              {/* AI label */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8">
                <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 font-medium">AI</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Hero Text Content */}
        <div className="text-center mt-8 lg:mt-0">
          <ScrollReveal delay={300}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-tight text-white mb-4">
              Human <span className="text-white/40">+</span> AI
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-white/60 mb-8">
              In Perfect Harmony
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={500}>
            <p className="text-zinc-500 text-lg max-w-xl mx-auto mb-12">
              Voice AI that doesn't replace human connection—it amplifies it.
            </p>
          </ScrollReveal>

          {/* CTAs */}
          <ScrollReveal delay={600}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="group px-8 py-4 bg-white text-[#050507] font-medium rounded-full flex items-center gap-3 hover:bg-white/90 transition-all duration-300">
                Experience the Difference
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-white/10 text-white/80 font-medium rounded-full flex items-center gap-3 hover:bg-white/5 hover:border-white/20 transition-all duration-300">
                <Play className="w-4 h-4" />
                Watch Demo
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll indicator */}
        <ScrollReveal delay={800} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-zinc-600">
            <span className="text-xs uppercase tracking-widest">Explore</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 2. THE PROBLEM WE SOLVE - Story Section
// =====================================================

const ProblemSolutionStory = () => {
  const [activeView, setActiveView] = useState<'old' | 'new'>('old');

  return (
    <section className="py-32 relative overflow-hidden bg-[#050507]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 mb-4 block">The Transformation</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Customer Service, Reimagined
          </h2>
        </ScrollReveal>

        {/* Toggle Switch */}
        <ScrollReveal delay={100} className="flex justify-center mb-12">
          <div className="inline-flex bg-white/[0.03] border border-white/[0.06] rounded-full p-1">
            <button
              onClick={() => setActiveView('old')}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeView === 'old'
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              The Old Way
            </button>
            <button
              onClick={() => setActiveView('new')}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeView === 'new'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              With AskLena
            </button>
          </div>
        </ScrollReveal>

        {/* Comparison Content */}
        <div className="relative">
          {/* Old Way */}
          <div className={`transition-all duration-500 ${activeView === 'old' ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Clock,
                  title: "Endless Wait Times",
                  description: "Customers stuck on hold for 15+ minutes, frustration building with every passing second.",
                  stat: "15+ min",
                  color: "red"
                },
                {
                  icon: Users,
                  title: "Overwhelmed Teams",
                  description: "Support agents juggling multiple calls, unable to give each customer the attention they deserve.",
                  stat: "300%",
                  statLabel: "burnout rate",
                  color: "red"
                },
                {
                  icon: TrendingUp,
                  title: "Rising Costs",
                  description: "Scaling support means hiring more people, training, infrastructure—costs spiral out of control.",
                  stat: "$25+",
                  statLabel: "per interaction",
                  color: "red"
                }
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 100}>
                  <div className="p-8 rounded-2xl bg-red-500/[0.03] border border-red-500/10 hover:border-red-500/20 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6">
                      <item.icon className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-3">{item.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-6">{item.description}</p>
                    <div className="pt-4 border-t border-red-500/10">
                      <span className="text-2xl font-light text-red-400">{item.stat}</span>
                      {item.statLabel && <span className="text-xs text-zinc-600 ml-2">{item.statLabel}</span>}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* New Way */}
          <div className={`transition-all duration-500 ${activeView === 'new' ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Zap,
                  title: "Instant Response",
                  description: "Customers connected immediately, 24/7. No more waiting, no more frustration.",
                  stat: "<1s",
                  color: "cyan"
                },
                {
                  icon: Heart,
                  title: "Happy Teams",
                  description: "AI handles routine queries, letting your team focus on complex, meaningful interactions.",
                  stat: "85%",
                  statLabel: "satisfaction",
                  color: "cyan"
                },
                {
                  icon: TrendingUp,
                  title: "Dramatic Savings",
                  description: "Handle 10x the volume at a fraction of the cost. Scale instantly, pay only for what you use.",
                  stat: "$0.50",
                  statLabel: "per minute",
                  color: "cyan"
                }
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 100}>
                  <div className="p-8 rounded-2xl bg-cyan-500/[0.03] border border-cyan-500/10 hover:border-cyan-500/20 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6">
                      <item.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-3">{item.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-6">{item.description}</p>
                    <div className="pt-4 border-t border-cyan-500/10">
                      <span className="text-2xl font-light text-cyan-400">{item.stat}</span>
                      {item.statLabel && <span className="text-xs text-zinc-600 ml-2">{item.statLabel}</span>}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// 3. THE VOICE EXPERIENCE - Interactive Demo Journey
// =====================================================

const VoiceExperienceJourney = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const steps = [
    {
      id: 0,
      title: "Customer Calls",
      description: "A customer dials in with a question about their order status.",
      visual: "call",
      transcript: '"Hi, I\'m calling about my order #45782..."'
    },
    {
      id: 1,
      title: "Lena Understands",
      description: "Natural language processing identifies intent and retrieves context in milliseconds.",
      visual: "process",
      transcript: "Intent: Order Status | Customer: John D. | Order: #45782 | Status: In Transit"
    },
    {
      id: 2,
      title: "Instant Response",
      description: "Lena responds naturally, with the exact information the customer needs.",
      visual: "respond",
      transcript: '"Hi John! Your order #45782 is currently in transit and will arrive tomorrow by 5 PM."'
    },
    {
      id: 3,
      title: "Action Taken",
      description: "Automatically sends tracking link, updates CRM, logs interaction—seamlessly.",
      visual: "action",
      transcript: "✓ SMS sent with tracking link\n✓ CRM updated\n✓ Interaction logged"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, steps.length]);

  return (
    <section className="py-32 relative bg-gradient-to-b from-[#050507] via-[#070709] to-[#050507]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-purple-400/60 mb-4 block">The Experience</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            See It In Action
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            Follow a real customer journey—from first ring to resolution in seconds.
          </p>
        </ScrollReveal>

        {/* Journey Timeline */}
        <ScrollReveal delay={200}>
          <div className="relative mb-12">
            {/* Progress Line */}
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-white/[0.05]">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              />
            </div>

            {/* Steps */}
            <div className="relative flex justify-between">
              {steps.map((step, i) => (
                <button
                  key={step.id}
                  onClick={() => { setActiveStep(i); setIsAutoPlaying(false); }}
                  className="flex flex-col items-center group"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    i <= activeStep 
                      ? 'bg-gradient-to-br from-cyan-500 to-purple-500 text-white' 
                      : 'bg-white/[0.03] border border-white/[0.06] text-zinc-600'
                  }`}>
                    <span className="text-sm font-medium">{i + 1}</span>
                  </div>
                  <span className={`mt-3 text-xs uppercase tracking-wider transition-colors ${
                    i === activeStep ? 'text-white' : 'text-zinc-600'
                  }`}>
                    {step.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Active Step Content */}
        <ScrollReveal delay={300}>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Visualization */}
            <div className="relative h-80 rounded-2xl bg-white/[0.02] border border-white/[0.06] overflow-hidden">
              {/* Call visualization */}
              {activeStep === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-green-500/20 animate-ping-slow" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Phone className="w-10 h-10 text-green-400" />
                    </div>
                  </div>
                </div>
              )}

              {/* Processing visualization */}
              {activeStep === 1 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-32 h-32">
                    {/* Neural network nodes */}
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      {[[50, 20], [20, 50], [80, 50], [35, 80], [65, 80]].map(([x, y], i) => (
                        <g key={i}>
                          <circle cx={x} cy={y} r="6" fill="rgba(139,92,246,0.3)" className="animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                          <circle cx={x} cy={y} r="3" fill="#8b5cf6" />
                          <line x1="50" y1="50" x2={x} y2={y} stroke="rgba(139,92,246,0.3)" strokeWidth="1" />
                        </g>
                      ))}
                      <circle cx="50" cy="50" r="8" fill="#8b5cf6" className="animate-pulse" />
                    </svg>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-purple-400">Processing...</div>
                  </div>
                </div>
              )}

              {/* Response visualization */}
              {activeStep === 2 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-1">
                    {[...Array(16)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1.5 rounded-full bg-cyan-400 animate-voice-bar"
                        style={{
                          height: `${20 + Math.sin((i / 16) * Math.PI) * 40}px`,
                          animationDelay: `${i * 0.05}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Action visualization */}
              {activeStep === 3 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="space-y-4">
                    {['SMS Sent', 'CRM Updated', 'Logged'].map((action, i) => (
                      <div 
                        key={action}
                        className="flex items-center gap-3 px-6 py-3 rounded-lg bg-green-500/10 border border-green-500/20 animate-fade-in-up"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      >
                        <Check className="w-5 h-5 text-green-400" />
                        <span className="text-white">{action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Latency display */}
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06]">
                <span className="text-xs text-zinc-500">Latency: </span>
                <span className="text-xs text-cyan-400 font-mono">187ms</span>
              </div>
            </div>

            {/* Content */}
            <div>
              <h3 className="text-2xl font-medium text-white mb-4">{steps[activeStep].title}</h3>
              <p className="text-zinc-400 mb-6">{steps[activeStep].description}</p>
              
              {/* Transcript */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] font-mono text-sm">
                <div className="text-zinc-500 text-xs mb-2">// Transcript</div>
                <div className="text-cyan-400 whitespace-pre-line">{steps[activeStep].transcript}</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 4. GLOBAL IMPACT - World Map Visualization
// =====================================================

const GlobalImpactSection = () => {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const conversationsCounter = useAnimatedCounter(2847, 3000);

  const regions = [
    { name: "North America", x: 25, y: 35, calls: "2.4M", languages: ["English", "Spanish", "French"] },
    { name: "Europe", x: 52, y: 30, calls: "1.8M", languages: ["German", "French", "Italian", "Spanish"] },
    { name: "Asia Pacific", x: 75, y: 45, calls: "3.2M", languages: ["Japanese", "Mandarin", "Korean", "Hindi"] },
    { name: "Latin America", x: 30, y: 65, calls: "890K", languages: ["Spanish", "Portuguese"] },
    { name: "Middle East", x: 58, y: 45, calls: "420K", languages: ["Arabic", "Hebrew", "Turkish"] },
  ];

  const languages = [
    "English", "Spanish", "Mandarin", "Japanese", "German", "French", "Portuguese", "Korean",
    "Arabic", "Hindi", "Italian", "Dutch", "Russian", "Polish", "Turkish", "Vietnamese",
    "Thai", "Indonesian", "Greek", "Czech"
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-[#050507]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 mb-4 block">Global Reach</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Conversations Worldwide
          </h2>
        </ScrollReveal>

        {/* Map Visualization */}
        <ScrollReveal delay={200}>
          <div className="relative h-[500px] rounded-3xl bg-white/[0.01] border border-white/[0.04] overflow-hidden">
            {/* Simplified world map using dots */}
            <div className="absolute inset-0">
              {/* Grid pattern */}
              <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: `radial-gradient(circle at center, rgba(6,182,212,0.5) 1px, transparent 1px)`,
                backgroundSize: '30px 30px',
              }} />
              
              {/* Region nodes */}
              {regions.map((region) => (
                <div
                  key={region.name}
                  className="absolute group cursor-pointer"
                  style={{ left: `${region.x}%`, top: `${region.y}%`, transform: 'translate(-50%, -50%)' }}
                  onMouseEnter={() => setHoveredRegion(region.name)}
                  onMouseLeave={() => setHoveredRegion(null)}
                >
                  {/* Pulse effect */}
                  <div className="absolute inset-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
                    <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping-slow" />
                  </div>
                  
                  {/* Node */}
                  <div className={`relative w-4 h-4 rounded-full transition-all duration-300 ${
                    hoveredRegion === region.name 
                      ? 'bg-cyan-400 scale-150 shadow-lg shadow-cyan-500/50' 
                      : 'bg-cyan-500/60'
                  }`} />
                  
                  {/* Tooltip */}
                  <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-4 px-4 py-3 rounded-xl bg-[#0a0a0f] border border-cyan-500/20 transition-all duration-300 whitespace-nowrap z-20 ${
                    hoveredRegion === region.name ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
                  }`}>
                    <div className="text-white font-medium mb-1">{region.name}</div>
                    <div className="text-cyan-400 text-sm">{region.calls} calls/month</div>
                    <div className="text-zinc-500 text-xs mt-1">{region.languages.slice(0, 2).join(", ")}...</div>
                  </div>
                </div>
              ))}

              {/* Connection lines between regions */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {regions.map((r1, i) => 
                  regions.slice(i + 1).map((r2, j) => (
                    <line
                      key={`${i}-${j}`}
                      x1={`${r1.x}%`}
                      y1={`${r1.y}%`}
                      x2={`${r2.x}%`}
                      y2={`${r2.y}%`}
                      stroke="rgba(6,182,212,0.1)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  ))
                )}
              </svg>
            </div>

            {/* Live counter */}
            <div className="absolute bottom-6 left-6 px-6 py-4 rounded-xl bg-black/50 backdrop-blur-sm border border-white/[0.06]">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Conversations happening now</div>
              <div className="text-3xl font-light text-cyan-400" ref={conversationsCounter.ref}>
                {conversationsCounter.count.toLocaleString()}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Language Cloud */}
        <ScrollReveal delay={400}>
          <div className="mt-12 text-center">
            <div className="text-sm text-zinc-500 mb-6">Supporting 40+ languages including:</div>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {languages.map((lang, i) => (
                <span
                  key={lang}
                  className="px-4 py-2 rounded-full bg-white/[0.02] border border-white/[0.04] text-sm text-zinc-400 hover:border-cyan-500/30 hover:text-white transition-all duration-300"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {lang}
                </span>
              ))}
              <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-sm text-cyan-400">
                +20 more
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 5. THE ECOSYSTEM - Business Integration Visualization
// =====================================================

const EcosystemSection = () => {
  const [activeDepartment, setActiveDepartment] = useState<string | null>(null);

  const departments = [
    { 
      id: 'sales',
      name: 'Sales', 
      icon: Briefcase, 
      color: 'cyan',
      integrations: ['Salesforce', 'HubSpot', 'Calendly'],
      useCase: 'Qualify leads, schedule demos, follow up automatically'
    },
    { 
      id: 'support',
      name: 'Support', 
      icon: Headphones, 
      color: 'purple',
      integrations: ['Zendesk', 'Intercom', 'Freshdesk'],
      useCase: 'Handle tickets, answer FAQs, escalate intelligently'
    },
    { 
      id: 'hr',
      name: 'HR', 
      icon: Users, 
      color: 'pink',
      integrations: ['Workday', 'BambooHR', 'Greenhouse'],
      useCase: 'Screen candidates, schedule interviews, onboard new hires'
    },
    { 
      id: 'operations',
      name: 'Operations', 
      icon: Truck, 
      color: 'blue',
      integrations: ['Shopify', 'Odoo', 'SAP'],
      useCase: 'Track orders, manage inventory, coordinate logistics'
    },
  ];

  return (
    <section className="py-32 relative bg-gradient-to-b from-[#050507] via-[#060608] to-[#050507]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-purple-400/60 mb-4 block">Integration</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Your Business Ecosystem
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            AskLena connects every department to the tools they already use.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative">
            {/* Central Hub */}
            <div className="flex justify-center mb-16">
              <div className="relative w-32 h-32">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 animate-pulse-glow" />
                <div className="absolute inset-2 rounded-full bg-[#0a0a0f] border border-white/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-white">LENA</div>
                    <div className="text-[10px] text-cyan-400 uppercase tracking-wider">Core</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Department Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {departments.map((dept, i) => {
                const isActive = activeDepartment === dept.id;
                const colorClasses = {
                  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400' },
                  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400' },
                  pink: { bg: 'bg-pink-500/10', border: 'border-pink-500/30', text: 'text-pink-400' },
                  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
                }[dept.color];

                return (
                  <ScrollReveal key={dept.id} delay={i * 100}>
                    <div
                      className={`relative p-6 rounded-2xl bg-white/[0.02] border transition-all duration-300 cursor-pointer ${
                        isActive ? `${colorClasses.border} ${colorClasses.bg}` : 'border-white/[0.04] hover:border-white/[0.08]'
                      }`}
                      onMouseEnter={() => setActiveDepartment(dept.id)}
                      onMouseLeave={() => setActiveDepartment(null)}
                    >
                      {/* Connection line to center */}
                      <div className={`absolute -top-8 left-1/2 w-px h-8 transition-colors duration-300 ${
                        isActive ? colorClasses.bg.replace('/10', '/50') : 'bg-white/[0.06]'
                      }`} />

                      <div className={`w-12 h-12 rounded-xl ${colorClasses.bg} flex items-center justify-center mb-4`}>
                        <dept.icon className={`w-6 h-6 ${colorClasses.text}`} />
                      </div>

                      <h3 className="text-lg font-medium text-white mb-2">{dept.name}</h3>
                      <p className="text-sm text-zinc-500 mb-4">{dept.useCase}</p>

                      {/* Integrations */}
                      <div className="flex flex-wrap gap-2">
                        {dept.integrations.map((int) => (
                          <span key={int} className="px-2 py-1 rounded-md bg-white/[0.03] text-xs text-zinc-400">
                            {int}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 6. TRUST CENTER - Vault Visualization
// =====================================================

const TrustCenterSection = () => {
  const certifications = [
    { name: "ISO 27001", description: "Information Security Management" },
    { name: "SOC 2", description: "Service Organization Control" },
    { name: "GDPR", description: "EU Data Protection" },
    { name: "HIPAA", description: "Healthcare Privacy" },
    { name: "CCPA", description: "California Consumer Privacy" },
    { name: "PCI DSS", description: "Payment Card Security" },
  ];

  const securityFeatures = [
    { icon: Lock, text: "End-to-end encryption" },
    { icon: Server, text: "Data residency options" },
    { icon: Eye, text: "Audit logging" },
    { icon: Shield, text: "Zero-trust architecture" },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-[#050507]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 mb-4 block">Security</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Trust Center
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            Enterprise-grade security that protects your data and your customers.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Vault Visualization */}
          <ScrollReveal>
            <div className="relative h-[400px] flex items-center justify-center">
              {/* Vault door frame */}
              <div className="relative w-64 h-80 rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.08] overflow-hidden">
                {/* Vault opening effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-transparent" />
                
                {/* Certifications inside */}
                <div className="absolute inset-4 flex flex-wrap gap-3 justify-center items-center p-4">
                  {certifications.map((cert, i) => (
                    <div
                      key={cert.name}
                      className="w-20 h-20 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/[0.06] flex items-center justify-center text-center p-2 hover:scale-110 transition-transform duration-300 cursor-default group"
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <div>
                        <FileCheck className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                        <span className="text-[10px] text-white font-medium">{cert.name}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Lock mechanism */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-32 bg-gradient-to-b from-zinc-700 via-zinc-600 to-zinc-700 rounded-l-sm">
                  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <div className="absolute top-2/4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-green-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
                  <div className="absolute top-3/4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-green-400 animate-pulse" style={{ animationDelay: '0.6s' }} />
                </div>
              </div>

              {/* Security score */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-green-500/10 border border-green-500/30">
                <span className="text-green-400 font-medium">Security Score: A+</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Security Features */}
          <ScrollReveal delay={200}>
            <div className="space-y-6">
              <h3 className="text-2xl font-medium text-white mb-8">Enterprise Protection</h3>
              
              {securityFeatures.map((feature, i) => (
                <div 
                  key={feature.text}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-cyan-500/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-white">{feature.text}</span>
                  <Check className="w-5 h-5 text-green-400 ml-auto" />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// 7. SUCCESS STORIES - Transformation Stories
// =====================================================

const SuccessStoriesSection = () => {
  const [activeStory, setActiveStory] = useState(0);

  const stories = [
    {
      company: "HealthFirst Clinic",
      industry: "Healthcare",
      icon: Stethoscope,
      quote: "AskLena transformed how we handle patient inquiries. Our team now focuses on care, not calls.",
      before: { metric: "15 min", label: "avg wait time" },
      after: { metric: "<30 sec", label: "avg wait time" },
      result: "95% patient satisfaction"
    },
    {
      company: "FastShip Logistics",
      industry: "Logistics",
      icon: Truck,
      quote: "We went from drowning in tracking calls to having AI handle 80% automatically.",
      before: { metric: "500+", label: "daily calls/agent" },
      after: { metric: "100", label: "daily calls/agent" },
      result: "60% cost reduction"
    },
    {
      company: "EduPath University",
      industry: "Education",
      icon: GraduationCap,
      quote: "International students can now get answers in their native language, 24/7.",
      before: { metric: "5", label: "languages supported" },
      after: { metric: "40+", label: "languages supported" },
      result: "3x enrollment growth"
    },
  ];

  return (
    <section className="py-32 relative bg-gradient-to-b from-[#050507] via-[#060608] to-[#050507]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-purple-400/60 mb-4 block">Results</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Transformation Stories
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          {/* Navigation */}
          <div className="flex justify-center gap-2 mb-12">
            {stories.map((story, i) => (
              <button
                key={story.company}
                onClick={() => setActiveStory(i)}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  activeStory === i
                    ? 'bg-white text-[#050507]'
                    : 'bg-white/[0.03] text-zinc-400 hover:text-white'
                }`}
              >
                {story.industry}
              </button>
            ))}
          </div>

          {/* Story Card */}
          <div className="relative">
            {stories.map((story, i) => (
              <div
                key={story.company}
                className={`transition-all duration-500 ${
                  activeStory === i ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
                }`}
              >
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  {/* Quote side */}
                  <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                        <story.icon className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{story.company}</div>
                        <div className="text-sm text-zinc-500">{story.industry}</div>
                      </div>
                    </div>
                    
                    <blockquote className="text-xl text-white/80 mb-6 leading-relaxed">
                      "{story.quote}"
                    </blockquote>
                    
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-medium">{story.result}</span>
                    </div>
                  </div>

                  {/* Metrics side */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 rounded-2xl bg-red-500/[0.03] border border-red-500/10 text-center">
                      <div className="text-xs text-red-400/60 uppercase tracking-wider mb-2">Before</div>
                      <div className="text-3xl font-light text-red-400 mb-1">{story.before.metric}</div>
                      <div className="text-sm text-zinc-500">{story.before.label}</div>
                    </div>
                    <div className="p-6 rounded-2xl bg-cyan-500/[0.03] border border-cyan-500/10 text-center">
                      <div className="text-xs text-cyan-400/60 uppercase tracking-wider mb-2">After</div>
                      <div className="text-3xl font-light text-cyan-400 mb-1">{story.after.metric}</div>
                      <div className="text-sm text-zinc-500">{story.after.label}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel dots */}
          <div className="flex justify-center gap-2 mt-8">
            {stories.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveStory(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeStory === i ? 'bg-white w-8' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 8. PRICING PREVIEW - ROI Calculator Teaser
// =====================================================

const PricingPreviewSection = () => {
  const [minutes, setMinutes] = useState(10000);
  const savingsCounter = useAnimatedCounter(Math.round(minutes * 0.75 * 0.5), 1500);

  const humanCost = minutes * 0.75; // $0.75 per minute (human agent)
  const aiCost = minutes * 0.50; // $0.50 per minute (AI)
  const savings = humanCost - aiCost;

  return (
    <section className="py-32 relative overflow-hidden bg-[#050507]">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 mb-4 block">Value</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            See Your Savings
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Simple, transparent pricing at $0.50 per minute. No hidden fees.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
            {/* Slider */}
            <div className="mb-8">
              <label className="text-sm text-zinc-400 mb-4 block">Monthly call minutes</label>
              <div className="relative">
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1000"
                  value={minutes}
                  onChange={(e) => setMinutes(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/[0.06] rounded-full appearance-none cursor-pointer slider-premium"
                />
                <div className="mt-4 text-center">
                  <span className="text-3xl font-light text-white">{minutes.toLocaleString()}</span>
                  <span className="text-zinc-500 ml-2">minutes/month</span>
                </div>
              </div>
            </div>

            {/* Cost comparison */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 rounded-xl bg-red-500/[0.03] border border-red-500/10 text-center">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Human Agents</div>
                <div className="text-2xl font-light text-red-400">${humanCost.toLocaleString()}</div>
              </div>
              <div className="p-4 rounded-xl bg-cyan-500/[0.03] border border-cyan-500/10 text-center">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">With AskLena</div>
                <div className="text-2xl font-light text-cyan-400">${aiCost.toLocaleString()}</div>
              </div>
              <div className="p-4 rounded-xl bg-green-500/[0.05] border border-green-500/20 text-center">
                <div className="text-xs text-green-400/60 uppercase tracking-wider mb-2">You Save</div>
                <div className="text-2xl font-bold text-green-400">${savings.toLocaleString()}</div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <a 
                href="/pricing" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#050507] font-medium rounded-full hover:bg-white/90 transition-all duration-300"
              >
                View Full Pricing
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 9. FINAL CTA - Begin Your Journey
// =====================================================

const FinalCTASection = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Atmospheric background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-[#070709] to-[#050507]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05)_0%,transparent_60%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Begin Your Journey
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Join thousands of businesses transforming customer conversations with AI.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-full flex items-center gap-3 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300">
              <Play className="w-5 h-5" />
              Try It Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border border-white/10 text-white font-medium rounded-full flex items-center gap-3 hover:bg-white/5 hover:border-white/20 transition-all duration-300">
              <MessageCircle className="w-5 h-5" />
              Talk to Us
            </button>
          </div>
        </ScrollReveal>

        {/* Trust badges */}
        <ScrollReveal delay={400}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-zinc-600">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span className="text-sm">SOC 2 Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              <span className="text-sm">HIPAA Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span className="text-sm">40+ Languages</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span className="text-sm">99.9% Uptime</span>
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

export default function Index() {
  return (
    <div className="min-h-screen bg-[#050507]">
      <Navigation />
      
      {/* 1. Opening Cinematic Hero */}
      <CinematicHero />
      
      {/* 2. The Problem We Solve */}
      <ProblemSolutionStory />
      
      {/* 3. The Voice Experience */}
      <VoiceExperienceJourney />
      
      {/* 4. Global Impact */}
      <GlobalImpactSection />
      
      {/* 5. The Ecosystem */}
      <EcosystemSection />
      
      {/* 6. Trust Center */}
      <TrustCenterSection />
      
      {/* 7. Success Stories */}
      <SuccessStoriesSection />
      
      {/* 8. Pricing Preview */}
      <PricingPreviewSection />
      
      {/* 9. Final CTA */}
      <FinalCTASection />
      
      <Footer />
    </div>
  );
}
