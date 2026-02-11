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
  PhoneIncoming,
  PhoneOutgoing,
  Bot,
  Activity,
  Languages,
  Mic,
  Radio,
  Settings,
  Layers,
  ArrowDownRight,
  ArrowUpRight,
  Star,
  CheckCircle2,
  Plug,
  Cog,
  Rocket,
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
// 1. CINEMATIC HERO - "The Future of Conversation"
// Two energy streams (Human + AI) intertwining
// =====================================================

const CinematicHero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep atmospheric background */}
      <div className="absolute inset-0 bg-[#030305]">
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(6,182,212,0.03)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_30%_40%,rgba(249,115,22,0.02)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_70%_60%,rgba(6,182,212,0.02)_0%,transparent_50%)]" />
        
        {/* Floating conversation fragments */}
        {[
          { text: "How can I help?", x: 15, y: 25, delay: 0 },
          { text: "Booking confirmed", x: 78, y: 30, delay: 2 },
          { text: "Thank you!", x: 22, y: 70, delay: 4 },
          { text: "Processing...", x: 72, y: 65, delay: 3 },
          { text: "Connected", x: 85, y: 45, delay: 1 },
        ].map((fragment, i) => (
          <div
            key={i}
            className="absolute text-[10px] text-white/10 font-mono tracking-wider animate-float-fragment"
            style={{
              left: `${fragment.x}%`,
              top: `${fragment.y}%`,
              animationDelay: `${fragment.delay}s`,
            }}
          >
            {fragment.text}
          </div>
        ))}
        
        {/* Soft particles */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-0.5 rounded-full animate-float-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: i % 2 === 0 ? 'rgba(249,115,22,0.3)' : 'rgba(6,182,212,0.3)',
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${8 + Math.random() * 6}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-12">
        {/* Central Visualization - Two streams intertwining */}
        <ScrollReveal className="flex justify-center mb-8">
          <div 
            className="relative w-[500px] h-[300px] md:w-[600px] md:h-[350px]"
            style={{
              transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            <svg className="w-full h-full" viewBox="0 0 600 350" preserveAspectRatio="xMidYMid meet">
              <defs>
                {/* Human gradient - warm colors */}
                <linearGradient id="humanStream" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#fb923c" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.3" />
                </linearGradient>
                
                {/* AI gradient - cool colors */}
                <linearGradient id="aiStream" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
                </linearGradient>

                {/* Blend gradient where they meet */}
                <linearGradient id="blendGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.5" />
                </linearGradient>

                {/* Glow filters */}
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Human voice stream - flowing from left */}
              <g className="animate-stream-human" filter="url(#glow)">
                <path
                  d="M50,175 Q150,120 250,175 Q350,230 450,175"
                  fill="none"
                  stroke="url(#humanStream)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="animate-wave-flow-1"
                />
                <path
                  d="M70,175 Q170,100 270,175 Q370,250 470,175"
                  fill="none"
                  stroke="url(#humanStream)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.5"
                  className="animate-wave-flow-2"
                />
              </g>

              {/* AI voice stream - flowing from right */}
              <g className="animate-stream-ai" filter="url(#glow)">
                <path
                  d="M550,175 Q450,230 350,175 Q250,120 150,175"
                  fill="none"
                  stroke="url(#aiStream)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="animate-wave-flow-3"
                />
                <path
                  d="M530,175 Q430,250 330,175 Q230,100 130,175"
                  fill="none"
                  stroke="url(#aiStream)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.5"
                  className="animate-wave-flow-4"
                />
              </g>

              {/* Central infinity/harmony point */}
              <g transform="translate(300, 175)">
                {/* Outer glow rings */}
                <circle cx="0" cy="0" r="50" fill="none" stroke="url(#blendGradient)" strokeWidth="1" opacity="0.2" className="animate-pulse-ring" />
                <circle cx="0" cy="0" r="35" fill="none" stroke="url(#blendGradient)" strokeWidth="1" opacity="0.3" className="animate-pulse-ring-delay" />
                
                {/* Core blend point */}
                <circle cx="0" cy="0" r="20" fill="rgba(139,92,246,0.1)" className="animate-pulse-core" />
                <circle cx="0" cy="0" r="10" fill="rgba(139,92,246,0.2)" />
                <circle cx="0" cy="0" r="4" fill="rgba(255,255,255,0.6)" />
              </g>

              {/* Labels */}
              <text x="80" y="280" fill="rgba(249,115,22,0.5)" fontSize="11" fontFamily="monospace" className="uppercase tracking-widest">Human</text>
              <text x="480" y="280" fill="rgba(6,182,212,0.5)" fontSize="11" fontFamily="monospace" className="uppercase tracking-widest">AI</text>
            </svg>
          </div>
        </ScrollReveal>

        {/* Hero Text Content */}
        <div className="text-center">
          <ScrollReveal delay={200}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight text-white mb-4">
              Conversations That Feel
              <span className="block mt-2 bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Human</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={300}>
            <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              AI voice agents that listen, understand, and act—24/7 in 40+ languages
            </p>
          </ScrollReveal>

          {/* CTAs */}
          <ScrollReveal delay={400}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-400 text-[#030305] font-semibold rounded-full flex items-center gap-3 hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5">
                Experience Live Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-white/10 text-white/80 font-medium rounded-full flex items-center gap-3 hover:bg-white/5 hover:border-white/20 transition-all duration-300">
                <Play className="w-4 h-4" />
                See How It Works
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll indicator */}
        <ScrollReveal delay={600} className="absolute bottom-8 left-1/2 -translate-x-1/2">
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
// 2. AGENT SHOWCASE - "Meet Your AI Agents"
// Inbound vs Outbound with interactive demos
// =====================================================

const AgentShowcase = () => {
  const [activeAgent, setActiveAgent] = useState<'inbound' | 'outbound'>('inbound');
  const [selectedIndustry, setSelectedIndustry] = useState('healthcare');
  const [selectedCampaign, setSelectedCampaign] = useState('reminder');
  const [isCallActive, setIsCallActive] = useState(false);
  const [callStep, setCallStep] = useState(0);

  const industries = [
    { id: 'healthcare', name: 'Healthcare', icon: Stethoscope },
    { id: 'ecommerce', name: 'E-commerce', icon: ShoppingCart },
    { id: 'finance', name: 'Finance', icon: CreditCard },
    { id: 'logistics', name: 'Logistics', icon: Truck },
  ];

  const campaigns = [
    { id: 'reminder', name: 'Appointment Reminder', icon: Calendar },
    { id: 'followup', name: 'Sales Follow-up', icon: TrendingUp },
    { id: 'survey', name: 'Customer Survey', icon: MessageCircle },
    { id: 'payment', name: 'Payment Reminder', icon: CreditCard },
  ];

  const inboundUseCases = ['Customer Support', 'Appointment Booking', 'Order Status', 'FAQ Handling', 'Tech Support'];
  const outboundUseCases = ['Appointment Reminders', 'Lead Follow-up', 'Payment Collection', 'Customer Surveys', 'Re-engagement'];

  const simulateCall = () => {
    setIsCallActive(true);
    setCallStep(0);
    const steps = [0, 1, 2, 3];
    steps.forEach((step, index) => {
      setTimeout(() => setCallStep(step), index * 1500);
    });
    setTimeout(() => setIsCallActive(false), 6000);
  };

  return (
    <section className="py-24 relative bg-[#030305]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.03)_0%,transparent_60%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 mb-4 block">AI Agents</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Meet Your AI Agents
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Two powerful agents designed for every communication need
          </p>
        </ScrollReveal>

        {/* Agent Toggle */}
        <ScrollReveal delay={100} className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-white/[0.03] border border-white/[0.06]">
            <button
              onClick={() => setActiveAgent('inbound')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeAgent === 'inbound'
                  ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              <PhoneIncoming className="w-4 h-4" />
              Inbound Agent
            </button>
            <button
              onClick={() => setActiveAgent('outbound')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeAgent === 'outbound'
                  ? 'bg-gradient-to-r from-purple-500/20 to-violet-500/20 text-purple-400 border border-purple-500/30'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              <PhoneOutgoing className="w-4 h-4" />
              Outbound Agent
            </button>
          </div>
        </ScrollReveal>

        {/* Agent Panels */}
        <div className="relative min-h-[600px]">
          {/* Inbound Agent Panel */}
          <div className={`transition-all duration-500 ${activeAgent === 'inbound' ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}>
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Left: Info */}
              <ScrollReveal delay={200}>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-green-500/[0.03] to-emerald-500/[0.02] border border-green-500/10">
                  {/* Visual: Phone ringing animation */}
                  <div className="flex items-center justify-center mb-8">
                    <div className="relative">
                      <div className="absolute inset-0 w-24 h-24 rounded-full bg-green-500/20 animate-ping-slow" />
                      <div className="relative w-24 h-24 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                        <PhoneIncoming className="w-10 h-10 text-green-400 animate-pulse" />
                      </div>
                      {/* Incoming arrow */}
                      <ArrowDownRight className="absolute -top-2 -right-2 w-6 h-6 text-green-400" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-medium text-white mb-3 text-center">
                    Inbound Agent
                  </h3>
                  <p className="text-zinc-400 text-center mb-8">
                    Never miss a call. Handles incoming customer calls instantly—support, bookings, inquiries.
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                      { value: '<200ms', label: 'Response' },
                      { value: '24/7', label: 'Availability' },
                      { value: '∞', label: 'Concurrent' },
                    ].map((metric) => (
                      <div key={metric.label} className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                        <div className="text-lg font-semibold text-green-400">{metric.value}</div>
                        <div className="text-xs text-zinc-500">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Use Cases */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {inboundUseCases.map((useCase) => (
                      <span key={useCase} className="px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-xs text-green-400">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Right: Demo */}
              <ScrollReveal delay={300}>
                <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
                  <h4 className="text-sm uppercase tracking-wider text-zinc-500 mb-4">Live Demo Interface</h4>
                  
                  {/* Industry Selector */}
                  <div className="mb-6">
                    <label className="text-xs text-zinc-500 mb-2 block">Select Industry</label>
                    <div className="grid grid-cols-4 gap-2">
                      {industries.map((industry) => (
                        <button
                          key={industry.id}
                          onClick={() => setSelectedIndustry(industry.id)}
                          className={`p-3 rounded-xl border transition-all duration-300 ${
                            selectedIndustry === industry.id
                              ? 'bg-green-500/10 border-green-500/30 text-green-400'
                              : 'bg-white/[0.02] border-white/[0.04] text-zinc-400 hover:border-white/[0.1]'
                          }`}
                        >
                          <industry.icon className="w-5 h-5 mx-auto mb-1" />
                          <div className="text-[10px] truncate">{industry.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Call Simulation */}
                  <div className="p-6 rounded-2xl bg-[#050507] border border-white/[0.04] mb-6">
                    {/* Status Indicators */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isCallActive ? 'bg-green-500 animate-pulse' : 'bg-zinc-600'}`} />
                        <span className="text-xs text-zinc-400">{isCallActive ? 'Call Active' : 'Ready'}</span>
                      </div>
                      <div className="text-xs text-zinc-600 font-mono">Latency: 187ms</div>
                    </div>

                    {/* Waveform */}
                    <div className="flex items-center justify-center gap-0.5 h-16 mb-4">
                      {[...Array(32)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-1 rounded-full transition-all duration-150 ${
                            isCallActive ? 'bg-green-400' : 'bg-zinc-700'
                          }`}
                          style={{
                            height: isCallActive 
                              ? `${15 + Math.sin((i / 32) * Math.PI + callStep * 2) * 35}px` 
                              : '8px',
                          }}
                        />
                      ))}
                    </div>

                    {/* Call Steps */}
                    {isCallActive && (
                      <div className="space-y-2">
                        {[
                          { step: 0, text: 'Call received from +1 (555) 123-4567...' },
                          { step: 1, text: `Intent detected: ${selectedIndustry === 'healthcare' ? 'Appointment inquiry' : 'Customer support'}` },
                          { step: 2, text: 'Generating response...' },
                          { step: 3, text: '✓ Response delivered successfully' },
                        ].filter(s => s.step <= callStep).map((s) => (
                          <div key={s.step} className="text-xs text-zinc-400 font-mono animate-fade-in">
                            {s.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={simulateCall}
                    disabled={isCallActive}
                    className={`w-full py-3 rounded-xl font-medium transition-all duration-300 ${
                      isCallActive
                        ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
                        : 'bg-green-500 text-white hover:bg-green-400'
                    }`}
                  >
                    {isCallActive ? 'Simulating Call...' : 'Simulate Inbound Call'}
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Outbound Agent Panel */}
          <div className={`transition-all duration-500 ${activeAgent === 'outbound' ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}>
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Left: Info */}
              <ScrollReveal delay={200}>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-500/[0.03] to-violet-500/[0.02] border border-purple-500/10">
                  {/* Visual: Calls radiating out */}
                  <div className="flex items-center justify-center mb-8">
                    <div className="relative">
                      {/* Radiating circles */}
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute inset-0 w-24 h-24 rounded-full border border-purple-500/30"
                          style={{
                            transform: `scale(${1 + i * 0.5})`,
                            opacity: 0.3 - i * 0.1,
                            animation: `ping 2s cubic-bezier(0, 0, 0.2, 1) infinite`,
                            animationDelay: `${i * 0.3}s`,
                          }}
                        />
                      ))}
                      <div className="relative w-24 h-24 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                        <PhoneOutgoing className="w-10 h-10 text-purple-400" />
                      </div>
                      {/* Outgoing arrows */}
                      <ArrowUpRight className="absolute -top-2 -right-2 w-6 h-6 text-purple-400" />
                      <ArrowUpRight className="absolute -bottom-2 -left-2 w-6 h-6 text-purple-400 rotate-180" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-medium text-white mb-3 text-center">
                    Outbound Agent
                  </h3>
                  <p className="text-zinc-400 text-center mb-8">
                    Proactive outreach. Initiates calls for follow-ups, reminders, sales, and surveys.
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                      { value: '10K+', label: 'Concurrent' },
                      { value: '95%', label: 'Connect Rate' },
                      { value: 'Smart', label: 'Retry Logic' },
                    ].map((metric) => (
                      <div key={metric.label} className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                        <div className="text-lg font-semibold text-purple-400">{metric.value}</div>
                        <div className="text-xs text-zinc-500">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Use Cases */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {outboundUseCases.map((useCase) => (
                      <span key={useCase} className="px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs text-purple-400">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Right: Demo */}
              <ScrollReveal delay={300}>
                <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06]">
                  <h4 className="text-sm uppercase tracking-wider text-zinc-500 mb-4">Campaign Interface</h4>
                  
                  {/* Campaign Selector */}
                  <div className="mb-6">
                    <label className="text-xs text-zinc-500 mb-2 block">Campaign Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {campaigns.map((campaign) => (
                        <button
                          key={campaign.id}
                          onClick={() => setSelectedCampaign(campaign.id)}
                          className={`p-3 rounded-xl border transition-all duration-300 flex items-center gap-2 ${
                            selectedCampaign === campaign.id
                              ? 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                              : 'bg-white/[0.02] border-white/[0.04] text-zinc-400 hover:border-white/[0.1]'
                          }`}
                        >
                          <campaign.icon className="w-4 h-4" />
                          <span className="text-xs">{campaign.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Campaign Preview */}
                  <div className="p-6 rounded-2xl bg-[#050507] border border-white/[0.04] mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-purple-400 uppercase tracking-wider">Campaign Preview</span>
                      <span className="text-xs text-zinc-600">1,247 contacts</span>
                    </div>

                    {/* Campaign Stats */}
                    <div className="space-y-3 mb-4">
                      {[
                        { label: 'Calls Completed', value: 892, max: 1247, color: 'purple' },
                        { label: 'Successfully Connected', value: 847, max: 892, color: 'green' },
                        { label: 'Actions Taken', value: 623, max: 847, color: 'cyan' },
                      ].map((stat) => (
                        <div key={stat.label}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-zinc-400">{stat.label}</span>
                            <span className="text-white">{stat.value}/{stat.max}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/[0.04]">
                            <div 
                              className={`h-full rounded-full bg-${stat.color}-500`}
                              style={{ width: `${(stat.value / stat.max) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Success Rate */}
                    <div className="text-center p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                      <div className="text-2xl font-semibold text-purple-400">73%</div>
                      <div className="text-xs text-zinc-500">Conversion Rate</div>
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="w-full py-3 rounded-xl font-medium bg-purple-500 text-white hover:bg-purple-400 transition-all duration-300">
                    Launch Demo Campaign
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* Try it yourself */}
        <ScrollReveal delay={500} className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/[0.02] border border-white/[0.06]">
            <Phone className="w-4 h-4 text-zinc-400" />
            <span className="text-sm text-zinc-400">Want to experience it yourself?</span>
            <button className="text-sm text-cyan-400 hover:text-cyan-300 font-medium">
              Request a personal demo →
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 3. THE TRANSFORMATION - Before & After
// =====================================================

const TransformationSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsScrolled(true);
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const transformations = [
    { 
      before: { value: '15+ min', label: 'Wait Time' },
      after: { value: '<1 sec', label: 'Wait Time' },
      improvement: '99%',
    },
    { 
      before: { value: '8 hrs', label: 'Availability' },
      after: { value: '24/7', label: 'Availability' },
      improvement: '3x',
    },
    { 
      before: { value: '$25+', label: 'Cost/Interaction' },
      after: { value: '$0.50', label: 'Per Minute' },
      improvement: '60%',
    },
  ];

  const realResults = [
    { company: 'Healthcare Network', metric: '95%', label: 'Patient Satisfaction' },
    { company: 'E-commerce Giant', metric: '60%', label: 'Cost Reduction' },
    { company: 'Financial Services', metric: '3x', label: 'Call Capacity' },
  ];

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-gradient-to-b from-[#030305] via-[#050507] to-[#030305]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-purple-400/60 mb-4 block">Results</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            The Transformation
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Real businesses. Real results. See the difference AI voice agents make.
          </p>
        </ScrollReveal>

        {/* Before vs After Visual */}
        <ScrollReveal delay={200}>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Before */}
            <div className={`relative p-8 rounded-3xl border transition-all duration-1000 ${
              isScrolled 
                ? 'bg-red-500/[0.02] border-red-500/20 opacity-60 scale-95' 
                : 'bg-red-500/[0.05] border-red-500/30'
            }`}>
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30">
                <span className="text-xs text-red-400 uppercase tracking-wider">Before</span>
              </div>
              
              <div className="mt-8 space-y-6">
                {/* Frustrated customer illustration */}
                <div className="flex items-center justify-center">
                  <div className="relative w-32 h-32">
                    <div className="absolute inset-0 rounded-full bg-red-500/10 flex items-center justify-center">
                      <Clock className="w-12 h-12 text-red-400/60" />
                    </div>
                    {/* Waiting dots */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-red-400/40 animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pain points */}
                <div className="space-y-3">
                  {['Long hold times frustrate customers', 'Limited hours mean missed calls', 'High costs limit scaling'].map((point, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-red-400/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400/60" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* After */}
            <div className={`relative p-8 rounded-3xl border transition-all duration-1000 ${
              isScrolled 
                ? 'bg-cyan-500/[0.05] border-cyan-500/30 scale-105' 
                : 'bg-cyan-500/[0.02] border-cyan-500/10'
            }`}>
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
                <span className="text-xs text-cyan-400 uppercase tracking-wider">After</span>
              </div>
              
              <div className="mt-8 space-y-6">
                {/* Happy connection illustration */}
                <div className="flex items-center justify-center">
                  <div className="relative w-32 h-32">
                    <div className="absolute inset-0 rounded-full bg-cyan-500/10 flex items-center justify-center">
                      <Zap className="w-12 h-12 text-cyan-400" />
                    </div>
                    {/* Success pulse */}
                    <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping-slow" />
                  </div>
                </div>

                {/* Benefits */}
                <div className="space-y-3">
                  {['Instant response, zero wait time', 'Always available, never miss a call', 'Scale infinitely at fixed cost'].map((point, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-cyan-400/80">
                      <Check className="w-4 h-4 text-cyan-400" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Metrics Comparison */}
        <ScrollReveal delay={400}>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {transformations.map((t, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-xs text-red-400/60 uppercase mb-1">Before</div>
                    <div className="text-xl text-red-400/60 line-through">{t.before.value}</div>
                    <div className="text-xs text-zinc-600">{t.before.label}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-cyan-400/60 uppercase mb-1">After</div>
                    <div className="text-xl text-cyan-400">{t.after.value}</div>
                    <div className="text-xs text-zinc-600">{t.after.label}</div>
                  </div>
                </div>
                <div className="text-center pt-4 border-t border-white/[0.04]">
                  <span className="text-sm text-green-400">↓ {t.improvement} improvement</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Real Results Ticker */}
        <ScrollReveal delay={600}>
          <div className="flex flex-wrap justify-center gap-6">
            {realResults.map((result, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-3 rounded-full bg-white/[0.02] border border-white/[0.04]">
                <span className="text-2xl font-semibold text-cyan-400">{result.metric}</span>
                <div className="text-left">
                  <div className="text-sm text-white">{result.label}</div>
                  <div className="text-xs text-zinc-500">{result.company}</div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 4. LIVING ECOSYSTEM - Integration Visualization
// =====================================================

const LivingEcosystem = () => {
  const [activeRing, setActiveRing] = useState<string | null>(null);

  const coreCapabilities = [
    { id: 'nlu', name: 'NLU', icon: Bot, description: 'Natural Language Understanding' },
    { id: 'voice', name: 'Voice', icon: Mic, description: 'Voice Synthesis & Recognition' },
    { id: 'actions', name: 'Actions', icon: Zap, description: 'Automated Task Execution' },
  ];

  const integrations = [
    { id: 'salesforce', name: 'Salesforce', category: 'CRM' },
    { id: 'hubspot', name: 'HubSpot', category: 'CRM' },
    { id: 'calendly', name: 'Calendly', category: 'Calendar' },
    { id: 'zendesk', name: 'Zendesk', category: 'Helpdesk' },
    { id: 'shopify', name: 'Shopify', category: 'E-commerce' },
    { id: 'twilio', name: 'Twilio', category: 'Voice' },
  ];

  const channels = [
    { id: 'phone', name: 'Phone', icon: Phone },
    { id: 'web', name: 'Web', icon: Globe },
    { id: 'sms', name: 'SMS', icon: MessageCircle },
  ];

  return (
    <section className="py-24 relative bg-[#030305] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.03)_0%,transparent_60%)]" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-purple-400/60 mb-4 block">Ecosystem</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            The Living Ecosystem
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            AskLena integrates seamlessly with your existing tools
          </p>
        </ScrollReveal>

        {/* Orbital Visualization */}
        <ScrollReveal delay={200}>
          <div className="relative h-[500px] flex items-center justify-center">
            {/* Central Hub */}
            <div 
              className="absolute z-30"
              onMouseEnter={() => setActiveRing('core')}
              onMouseLeave={() => setActiveRing(null)}
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 animate-pulse-glow blur-xl" />
                <div className="relative w-28 h-28 rounded-full bg-[#0a0a0f] border-2 border-cyan-500/30 flex flex-col items-center justify-center">
                  <div className="text-lg font-bold text-white">LENA</div>
                  <div className="text-[9px] text-cyan-400 uppercase tracking-wider">Core Engine</div>
                </div>
              </div>
            </div>

            {/* Inner Ring - Core Capabilities */}
            <div className="absolute w-64 h-64 rounded-full border border-dashed border-cyan-500/20 animate-spin-slow" style={{ animationDuration: '30s' }}>
              {coreCapabilities.map((cap, i) => {
                const angle = (i / coreCapabilities.length) * Math.PI * 2 - Math.PI / 2;
                const x = Math.cos(angle) * 128;
                const y = Math.sin(angle) * 128;
                return (
                  <div
                    key={cap.id}
                    className="absolute animate-counter-spin"
                    style={{ 
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                      left: '50%',
                      top: '50%',
                      animationDuration: '30s',
                    }}
                    onMouseEnter={() => setActiveRing(cap.id)}
                    onMouseLeave={() => setActiveRing(null)}
                  >
                    <div className={`w-14 h-14 rounded-xl border flex flex-col items-center justify-center transition-all duration-300 ${
                      activeRing === cap.id 
                        ? 'bg-cyan-500/20 border-cyan-500/50 scale-110' 
                        : 'bg-[#0a0a0f] border-white/10'
                    }`}>
                      <cap.icon className="w-5 h-5 text-cyan-400 mb-0.5" />
                      <span className="text-[8px] text-zinc-400">{cap.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Middle Ring - Integrations */}
            <div className="absolute w-[380px] h-[380px] rounded-full border border-dashed border-purple-500/15 animate-reverse-spin" style={{ animationDuration: '45s' }}>
              {integrations.map((int, i) => {
                const angle = (i / integrations.length) * Math.PI * 2 - Math.PI / 2;
                const x = Math.cos(angle) * 190;
                const y = Math.sin(angle) * 190;
                return (
                  <div
                    key={int.id}
                    className="absolute animate-spin-slow"
                    style={{ 
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                      left: '50%',
                      top: '50%',
                      animationDuration: '45s',
                    }}
                    onMouseEnter={() => setActiveRing(int.id)}
                    onMouseLeave={() => setActiveRing(null)}
                  >
                    <div className={`px-3 py-2 rounded-lg border transition-all duration-300 ${
                      activeRing === int.id 
                        ? 'bg-purple-500/20 border-purple-500/50 scale-110' 
                        : 'bg-[#0a0a0f] border-white/10'
                    }`}>
                      <div className="text-xs text-white">{int.name}</div>
                      <div className="text-[8px] text-zinc-500">{int.category}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Outer Ring - Channels */}
            <div className="absolute w-[480px] h-[480px] rounded-full border border-dashed border-white/5">
              {channels.map((channel, i) => {
                const angle = (i / channels.length) * Math.PI * 2 - Math.PI / 2;
                const x = Math.cos(angle) * 240;
                const y = Math.sin(angle) * 240;
                return (
                  <div
                    key={channel.id}
                    className="absolute"
                    style={{ 
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                      left: '50%',
                      top: '50%',
                    }}
                    onMouseEnter={() => setActiveRing(channel.id)}
                    onMouseLeave={() => setActiveRing(null)}
                  >
                    <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      activeRing === channel.id 
                        ? 'bg-white/10 border-white/30 scale-110' 
                        : 'bg-[#0a0a0f] border-white/10'
                    }`}>
                      <channel.icon className="w-5 h-5 text-zinc-400" />
                    </div>
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-zinc-500 whitespace-nowrap">
                      {channel.name}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Connection lines (decorative) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
                  <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </ScrollReveal>

        {/* Integration count */}
        <ScrollReveal delay={400} className="text-center mt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.02] border border-white/[0.04]">
            <Plug className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-zinc-400">50+ integrations available</span>
            <button className="text-sm text-cyan-400 hover:text-cyan-300">View all →</button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 5. PROOF POINTS - "The Numbers That Matter"
// =====================================================

const ProofPoints = () => {
  const stats = [
    { 
      value: 10, 
      suffix: 'M+', 
      label: 'Conversations',
      description: 'Successfully handled',
      visual: 'bubbles',
      color: 'cyan',
    },
    { 
      value: 40, 
      suffix: '+', 
      label: 'Languages',
      description: 'Global reach',
      visual: 'globe',
      color: 'purple',
    },
    { 
      value: 99.9, 
      suffix: '%', 
      label: 'Uptime',
      description: 'Always reliable',
      visual: 'pulse',
      color: 'green',
    },
    { 
      value: 200, 
      suffix: 'ms', 
      label: 'Latency',
      description: 'Lightning fast',
      visual: 'bolt',
      color: 'amber',
    },
  ];

  return (
    <section className="py-24 relative bg-gradient-to-b from-[#030305] via-[#050507] to-[#030305]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 mb-4 block">Performance</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Numbers That Matter
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const counter = useAnimatedCounter(stat.value, 2000, stat.suffix === '%' ? 1 : 0);
            const colorClasses: Record<string, { bg: string; border: string; text: string }> = {
              cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', text: 'text-cyan-400' },
              purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400' },
              green: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400' },
              amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400' },
            };
            const colors = colorClasses[stat.color];

            return (
              <ScrollReveal key={stat.label} delay={i * 100}>
                <div className={`relative p-6 rounded-2xl ${colors.bg} border ${colors.border} group hover:scale-105 transition-all duration-300`}>
                  {/* Background Visual */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl opacity-20 pointer-events-none">
                    {stat.visual === 'bubbles' && (
                      <div className="absolute inset-0">
                        {[...Array(6)].map((_, j) => (
                          <div
                            key={j}
                            className="absolute w-8 h-8 rounded-full bg-current animate-float-particle"
                            style={{
                              left: `${20 + j * 15}%`,
                              top: `${30 + (j % 2) * 30}%`,
                              animationDelay: `${j * 0.5}s`,
                            }}
                          />
                        ))}
                      </div>
                    )}
                    {stat.visual === 'globe' && (
                      <Globe className="absolute right-4 bottom-4 w-24 h-24 text-current opacity-20" />
                    )}
                    {stat.visual === 'pulse' && (
                      <Activity className="absolute right-4 bottom-4 w-24 h-24 text-current opacity-20" />
                    )}
                    {stat.visual === 'bolt' && (
                      <Zap className="absolute right-4 bottom-4 w-24 h-24 text-current opacity-20" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="relative z-10" ref={counter.ref}>
                    <div className={`text-4xl font-light ${colors.text} mb-2`}>
                      {stat.suffix === 'ms' ? '<' : ''}{counter.count}{stat.suffix}
                    </div>
                    <div className="text-white font-medium mb-1">{stat.label}</div>
                    <div className="text-xs text-zinc-500">{stat.description}</div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// =====================================================
// 6. TRUST & SECURITY - Vault Visualization
// =====================================================

const TrustSecurity = () => {
  const certifications = [
    { name: 'SOC 2', description: 'Service Organization Control' },
    { name: 'HIPAA', description: 'Healthcare Compliance' },
    { name: 'GDPR', description: 'EU Data Protection' },
    { name: 'ISO 27001', description: 'Security Management' },
    { name: 'PCI DSS', description: 'Payment Security' },
    { name: 'CCPA', description: 'CA Privacy Rights' },
  ];

  const securityLayers = [
    { name: 'Encryption', description: 'AES-256 at rest & in transit' },
    { name: 'Access Control', description: 'Role-based permissions' },
    { name: 'Audit Logging', description: 'Complete activity tracking' },
    { name: 'Data Residency', description: 'Regional data centers' },
  ];

  return (
    <section className="py-24 relative bg-[#030305]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-green-400/60 mb-4 block">Security</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Enterprise-Grade Security
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Your data is protected by multiple layers of industry-leading security
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Shield Visualization */}
          <ScrollReveal delay={200}>
            <div className="relative flex justify-center">
              <div className="relative">
                {/* Outer security rings */}
                {securityLayers.map((layer, i) => (
                  <div
                    key={layer.name}
                    className="absolute rounded-full border border-dashed border-green-500/20 flex items-center justify-center"
                    style={{
                      width: `${180 + i * 50}px`,
                      height: `${180 + i * 50}px`,
                      left: `${-(i * 25)}px`,
                      top: `${-(i * 25)}px`,
                    }}
                  >
                    <span 
                      className="absolute text-[8px] text-green-400/40 uppercase tracking-wider whitespace-nowrap"
                      style={{
                        transform: `rotate(${-30 + i * 20}deg)`,
                        top: '10px',
                      }}
                    >
                      {layer.name}
                    </span>
                  </div>
                ))}

                {/* Central shield */}
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/5 rounded-2xl rotate-45" />
                  <div className="relative z-10 text-center">
                    <Shield className="w-16 h-16 text-green-400 mx-auto mb-2" />
                    <div className="text-xs text-green-400 uppercase tracking-wider">Protected</div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Certifications & Features */}
          <div>
            <ScrollReveal delay={300}>
              <h3 className="text-xl font-medium text-white mb-6">Certifications</h3>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {certifications.map((cert) => (
                  <div 
                    key={cert.name}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-green-500/30 transition-all duration-300 group"
                  >
                    <div className="text-sm font-semibold text-white mb-1">{cert.name}</div>
                    <div className="text-[10px] text-zinc-500 leading-tight">{cert.description}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <h3 className="text-xl font-medium text-white mb-6">Security Features</h3>
              <div className="space-y-3">
                {securityLayers.map((layer, i) => (
                  <div key={layer.name} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-400" />
                    </div>
                    <div>
                      <div className="text-sm text-white">{layer.name}</div>
                      <div className="text-xs text-zinc-500">{layer.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// 7. GETTING STARTED - 3 Step Journey
// =====================================================

const GettingStarted = () => {
  const steps = [
    {
      number: 1,
      title: 'Connect',
      description: 'Plug into your existing systems in minutes. We integrate with 50+ platforms.',
      icon: Plug,
      color: 'cyan',
      time: '5 min',
    },
    {
      number: 2,
      title: 'Configure',
      description: 'Train your AI agent with your brand voice, FAQs, and business rules.',
      icon: Cog,
      color: 'purple',
      time: '1 hour',
    },
    {
      number: 3,
      title: 'Launch',
      description: 'Go live and watch your AI handle calls while you focus on growth.',
      icon: Rocket,
      color: 'green',
      time: 'Instant',
    },
  ];

  return (
    <section className="py-24 relative bg-gradient-to-b from-[#030305] via-[#050507] to-[#030305]">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 mb-4 block">Get Started</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Your Journey Begins
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            From signup to live calls in under an hour
          </p>
        </ScrollReveal>

        {/* Timeline Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-green-500/20 hidden lg:block" />

          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              const colorClasses: Record<string, { bg: string; border: string; text: string }> = {
                cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400' },
                purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400' },
                green: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400' },
              };
              const colors = colorClasses[step.color];

              return (
                <ScrollReveal key={step.number} delay={i * 150}>
                  <div className="relative text-center">
                    {/* Step number bubble */}
                    <div className={`relative z-10 mx-auto w-16 h-16 rounded-full ${colors.bg} border ${colors.border} flex items-center justify-center mb-6`}>
                      <step.icon className={`w-7 h-7 ${colors.text}`} />
                    </div>

                    {/* Time estimate */}
                    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${colors.bg} border ${colors.border} mb-4`}>
                      <Clock className={`w-3 h-3 ${colors.text}`} />
                      <span className={`text-xs ${colors.text}`}>{step.time}</span>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-medium text-white mb-3">
                      <span className={`${colors.text} mr-2`}>{step.number}.</span>
                      {step.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal delay={500} className="text-center mt-16">
          <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-400 text-[#030305] font-semibold rounded-full flex items-center gap-3 mx-auto hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5">
            Start Your Journey
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// 8. FINAL CTA - "Ready to revolutionize?"
// =====================================================

const FinalCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Atmospheric background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030305] via-[#060608] to-[#030305]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(6,182,212,0.05)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_30%_70%,rgba(139,92,246,0.03)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Ready to transform your
            <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              customer conversations?
            </span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Join thousands of businesses already using AI voice agents to deliver exceptional customer experiences
          </p>
        </ScrollReveal>

        {/* Two Paths */}
        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="group px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-full flex items-center gap-3 hover:shadow-xl hover:shadow-green-500/25 transition-all duration-300">
              <PhoneIncoming className="w-5 h-5" />
              Try Inbound Agent
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-violet-500 text-white font-semibold rounded-full flex items-center gap-3 hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300">
              <PhoneOutgoing className="w-5 h-5" />
              Try Outbound Agent
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </ScrollReveal>

        {/* Trust Elements */}
        <ScrollReveal delay={400}>
          <div className="flex flex-wrap items-center justify-center gap-6 text-zinc-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span className="text-sm">14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-zinc-500" />
              <span className="text-sm line-through">No credit card</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-sm">Setup in 5 minutes</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Social Proof */}
        <ScrollReveal delay={500}>
          <div className="mt-16 pt-8 border-t border-white/[0.04]">
            <p className="text-xs text-zinc-600 mb-4">Trusted by innovative teams at</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
              {['Fortune 500 Healthcare', 'Top E-commerce', 'Leading Finance', 'Global Logistics'].map((company) => (
                <span key={company} className="text-sm text-zinc-500">{company}</span>
              ))}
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
    <div className="min-h-screen bg-[#030305]">
      <Navigation />
      
      {/* 1. Cinematic Hero - Two energy streams */}
      <CinematicHero />
      
      {/* 2. Agent Showcase - Inbound vs Outbound */}
      <AgentShowcase />
      
      {/* 3. The Transformation - Before & After */}
      <TransformationSection />
      
      {/* 4. Living Ecosystem - Integration vis */}
      <LivingEcosystem />
      
      {/* 5. Proof Points - Stats */}
      <ProofPoints />
      
      {/* 6. Trust & Security */}
      <TrustSecurity />
      
      {/* 7. Getting Started - 3 Steps */}
      <GettingStarted />
      
      {/* 8. Final CTA */}
      <FinalCTA />
      
      <Footer />
    </div>
  );
}
