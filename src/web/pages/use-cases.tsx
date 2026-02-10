import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import { 
  Phone, 
  Calendar, 
  HelpCircle, 
  ShoppingCart, 
  Users, 
  FileText,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Zap,
  Clock,
  DollarSign,
  Target,
  TrendingUp,
  Activity,
  Cpu,
  Database,
  Radio,
  Shield,
  Settings,
  BarChart2,
  GitBranch,
  ChevronDown,
  ChevronUp
} from "lucide-react";

// ============================================
// DATA FLOW HERO VISUALIZATION
// ============================================
const DataFlowHero = () => {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden min-h-[90vh] flex items-center">
      {/* Deep space background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-void to-void" />
      
      {/* Animated data streams flowing across */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main pipeline tube */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pipeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="20%" stopColor="#00f0ff" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.15" />
              <stop offset="80%" stopColor="#ec4899" stopOpacity="0.1" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          {/* Central pipeline path */}
          <path 
            d="M-100,50% Q25%,30% 50%,50% T110%,50%" 
            fill="none" 
            stroke="url(#pipeGradient)" 
            strokeWidth="60"
            className="opacity-30"
          />
        </svg>
        
        {/* Flowing data particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="data-particle absolute w-2 h-2 rounded-full"
            style={{
              left: '-20px',
              top: `${40 + Math.sin(i * 0.5) * 15}%`,
              background: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
              boxShadow: `0 0 10px ${i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899'}`,
              animation: `dataFlow 4s linear infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
        
        {/* Pipeline processing nodes */}
        <div className="absolute top-[45%] left-[15%] pipeline-node">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan/5 border border-cyan/30 flex items-center justify-center backdrop-blur-sm">
            <Radio className="w-6 h-6 text-cyan animate-pulse" />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-cyan/60 whitespace-nowrap">INPUT</span>
        </div>
        
        <div className="absolute top-[35%] left-[35%] pipeline-node" style={{ animationDelay: '0.3s' }}>
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-purple/20 to-purple/5 border border-purple/30 flex items-center justify-center backdrop-blur-sm">
            <Cpu className="w-8 h-8 text-purple animate-pulse" />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-purple/60 whitespace-nowrap">PROCESS</span>
        </div>
        
        <div className="absolute top-[45%] left-[55%] pipeline-node" style={{ animationDelay: '0.6s' }}>
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-pink/20 to-pink/5 border border-pink/30 flex items-center justify-center backdrop-blur-sm">
            <Database className="w-8 h-8 text-pink animate-pulse" />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-pink/60 whitespace-nowrap">ANALYZE</span>
        </div>
        
        <div className="absolute top-[38%] right-[18%] pipeline-node" style={{ animationDelay: '0.9s' }}>
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan/5 border border-cyan/30 flex items-center justify-center backdrop-blur-sm">
            <Zap className="w-6 h-6 text-cyan animate-pulse" />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-cyan/60 whitespace-nowrap">ACTION</span>
        </div>
        
        {/* Connecting lines between nodes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <defs>
            <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="lineGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <line x1="19%" y1="47%" x2="33%" y2="40%" stroke="url(#lineGrad1)" strokeWidth="2" strokeDasharray="5 5" className="animate-dash" />
          <line x1="42%" y1="40%" x2="53%" y2="50%" stroke="url(#lineGrad2)" strokeWidth="2" strokeDasharray="5 5" className="animate-dash" />
          <line x1="62%" y1="50%" x2="78%" y2="43%" stroke="url(#lineGrad3)" strokeWidth="2" strokeDasharray="5 5" className="animate-dash" />
        </svg>
      </div>
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-purple/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] bg-pink/8 rounded-full blur-[100px]" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
        {/* Pipeline badge */}
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass border border-purple/30 mb-8 animate-fade-in">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-purple animate-pulse" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 rounded-full bg-pink animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>
          <span className="text-sm font-medium text-foreground/80 tracking-wider">VOICE AI PIPELINE</span>
          <GitBranch className="w-4 h-4 text-purple" />
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="text-foreground">Intelligent </span>
          <span className="gradient-text">Voice Processing</span>
          <br />
          <span className="text-foreground/80 text-3xl md:text-4xl lg:text-5xl">Pipeline Architecture</span>
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Watch your voice data flow through our advanced AI pipeline—from input to action in milliseconds. 
          Every interaction optimized, every response intelligent.
        </p>

        {/* Pipeline stats */}
        <div className="flex flex-wrap justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          {[
            { icon: Radio, value: "1M+", label: "Daily Inputs", color: "cyan" },
            { icon: Cpu, value: "<200ms", label: "Processing", color: "purple" },
            { icon: Activity, value: "99.9%", label: "Throughput", color: "pink" },
            { icon: Zap, value: "40+", label: "Languages", color: "cyan" },
          ].map((stat, i) => (
            <div key={i} className="relative group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan/20 via-purple/20 to-pink/20 blur opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative px-6 py-4 glass rounded-2xl border border-white/10 flex items-center gap-4 hover:border-cyan/30 transition-colors">
                <div className={`w-10 h-10 rounded-lg bg-${stat.color}/20 flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}`} />
                </div>
                <div className="text-left">
                  <span className="text-xl font-bold gradient-text-cyan block">{stat.value}</span>
                  <span className="text-xs text-foreground/50">{stat.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent" />
    </section>
  );
};

// ============================================
// PIPELINE MODULE CARDS
// ============================================
const USE_CASES = [
  {
    icon: Phone,
    title: "Inbound Call Processing",
    description: "Automatically capture, route, and process incoming voice data through intelligent classification and response generation.",
    benefits: [
      "24/7 availability without staffing costs",
      "Zero hold times for customers",
      "Intelligent routing based on intent",
      "Seamless human handoff protocols",
    ],
    stats: { value: 85, label: "Resolution Rate" },
    status: "ACTIVE",
    moduleId: "ICM-001",
    color: "cyan",
    inputType: "Voice Stream",
    outputType: "Action + Response"
  },
  {
    icon: Calendar,
    title: "Scheduling Pipeline",
    description: "Transform appointment requests into confirmed bookings with automated calendar sync and smart conflict resolution.",
    benefits: [
      "Real-time availability checking",
      "Multi-timezone intelligence",
      "Automated confirmations",
      "Conflict resolution AI",
    ],
    stats: { value: 60, label: "No-show Reduction" },
    status: "ACTIVE",
    moduleId: "SCH-002",
    color: "purple",
    inputType: "Request Data",
    outputType: "Calendar Events"
  },
  {
    icon: HelpCircle,
    title: "Support Resolution Engine",
    description: "Process support queries through knowledge base matching, sentiment analysis, and intelligent response synthesis.",
    benefits: [
      "Instant query resolution",
      "Consistent quality output",
      "Multi-language processing",
      "Full conversation logging",
    ],
    stats: { value: 40, label: "Cost Reduction" },
    status: "ACTIVE",
    moduleId: "SRE-003",
    color: "pink",
    inputType: "Query Stream",
    outputType: "Resolution Data"
  },
  {
    icon: ShoppingCart,
    title: "Order Management Module",
    description: "Real-time order tracking, modification processing, and returns handling through natural voice interfaces.",
    benefits: [
      "Live status tracking",
      "Modification processing",
      "Returns automation",
      "Upsell detection",
    ],
    stats: { value: 75, label: "Faster Updates" },
    status: "ACTIVE",
    moduleId: "OMM-004",
    color: "cyan",
    inputType: "Order Queries",
    outputType: "Status + Actions"
  },
  {
    icon: Users,
    title: "Lead Qualification System",
    description: "Intelligent lead scoring and qualification through conversational data extraction and CRM integration.",
    benefits: [
      "24/7 lead capture",
      "Consistent qualification",
      "Priority routing",
      "Profile generation",
    ],
    stats: { value: 150, label: "More Leads" },
    status: "ACTIVE",
    moduleId: "LQS-005",
    color: "purple",
    inputType: "Prospect Data",
    outputType: "Scored Leads"
  },
  {
    icon: FileText,
    title: "Feedback Analysis Unit",
    description: "Voice survey processing with real-time sentiment extraction and automated insight generation.",
    benefits: [
      "Higher response rates",
      "Deep qualitative insights",
      "Sentiment scoring",
      "Auto-generated reports",
    ],
    stats: { value: 300, label: "More Completion" },
    status: "ACTIVE",
    moduleId: "FAU-006",
    color: "pink",
    inputType: "Voice Feedback",
    outputType: "Analytics Data"
  },
];

const PipelineModuleCard = ({ useCase, index }: { useCase: typeof USE_CASES[0]; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  const colorClasses = {
    cyan: {
      border: 'border-cyan/30 group-hover:border-cyan/60',
      bg: 'from-cyan/10 to-cyan/5',
      glow: 'shadow-[0_0_30px_rgba(0,240,255,0.2)]',
      text: 'text-cyan',
      led: 'bg-cyan',
      port: 'border-cyan/50 bg-cyan/20'
    },
    purple: {
      border: 'border-purple/30 group-hover:border-purple/60',
      bg: 'from-purple/10 to-purple/5',
      glow: 'shadow-[0_0_30px_rgba(139,92,246,0.2)]',
      text: 'text-purple',
      led: 'bg-purple',
      port: 'border-purple/50 bg-purple/20'
    },
    pink: {
      border: 'border-pink/30 group-hover:border-pink/60',
      bg: 'from-pink/10 to-pink/5',
      glow: 'shadow-[0_0_30px_rgba(236,72,153,0.2)]',
      text: 'text-pink',
      led: 'bg-pink',
      port: 'border-pink/50 bg-pink/20'
    }
  };
  
  const colors = colorClasses[useCase.color as keyof typeof colorClasses];
  
  return (
    <div
      ref={cardRef}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`
      }}
    >
      {/* Input port - left side */}
      <div className={`absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-12 rounded-r-lg border-2 ${colors.port} flex flex-col items-center justify-center gap-1 transition-all ${isHovered ? 'scale-110' : ''}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${colors.led} ${isHovered ? 'animate-pulse' : ''}`} />
        <div className={`w-1.5 h-1.5 rounded-full ${colors.led} ${isHovered ? 'animate-pulse' : ''}`} style={{ animationDelay: '0.2s' }} />
      </div>
      
      {/* Output port - right side */}
      <div className={`absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-4 h-12 rounded-l-lg border-2 ${colors.port} flex flex-col items-center justify-center gap-1 transition-all ${isHovered ? 'scale-110' : ''}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${colors.led} ${isHovered ? 'animate-pulse' : ''}`} />
        <div className={`w-1.5 h-1.5 rounded-full ${colors.led} ${isHovered ? 'animate-pulse' : ''}`} style={{ animationDelay: '0.2s' }} />
      </div>
      
      {/* Main card */}
      <div className={`relative overflow-hidden rounded-2xl transition-all duration-500 ${isHovered ? colors.glow : ''}`}>
        {/* Circuit pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id={`circuit-${index}`} patternUnits="userSpaceOnUse" width="40" height="40">
                <path d="M0 20h40M20 0v40" stroke="currentColor" strokeWidth="0.5" fill="none" />
                <circle cx="20" cy="20" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#circuit-${index})`} className={colors.text} />
          </svg>
        </div>
        
        {/* Holographic preview shimmer */}
        <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] ${isHovered ? 'animate-shimmer-slide' : ''}`} />
        
        {/* Glass background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} backdrop-blur-xl`} />
        
        {/* Card content */}
        <div className={`relative p-6 md:p-8 border-2 ${colors.border} rounded-2xl transition-colors`}>
          {/* Header with module ID and status */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              {/* Module icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                <useCase.icon className={`w-7 h-7 ${colors.text}`} />
              </div>
              
              {/* Module info */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-mono ${colors.text}`}>{useCase.moduleId}</span>
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/20 border border-green-500/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-green-400">{useCase.status}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold">{useCase.title}</h3>
              </div>
            </div>
            
            {/* Stats display */}
            <div className={`text-right px-4 py-2 rounded-lg bg-white/5 border border-white/10`}>
              <div className={`text-2xl font-bold ${colors.text}`}>{useCase.stats.value}%</div>
              <div className="text-[10px] text-foreground/50 uppercase tracking-wider">{useCase.stats.label}</div>
            </div>
          </div>
          
          {/* I/O indicators */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
              <span className="text-[10px] text-foreground/40 uppercase block mb-1">Input</span>
              <span className="text-xs font-mono text-foreground/70">{useCase.inputType}</span>
            </div>
            <ArrowRight className={`w-4 h-4 ${colors.text} flex-shrink-0`} />
            <div className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
              <span className="text-[10px] text-foreground/40 uppercase block mb-1">Output</span>
              <span className="text-xs font-mono text-foreground/70">{useCase.outputType}</span>
            </div>
          </div>
          
          {/* Description */}
          <p className="text-foreground/60 text-sm mb-6 leading-relaxed">
            {useCase.description}
          </p>
          
          {/* Benefits */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {useCase.benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-foreground/70">
                <Check className={`w-3.5 h-3.5 ${colors.text} flex-shrink-0`} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
          
          {/* CTA */}
          <button className={`flex items-center gap-2 ${colors.text} hover:opacity-80 transition-opacity font-medium text-sm group/btn`}>
            View Module Details
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// PROCESSING PIPELINE VISUALIZATION
// ============================================
const PIPELINE_STAGES = [
  { id: "input", title: "Input", description: "Voice data captured", icon: Radio, color: "cyan" },
  { id: "analysis", title: "Analysis", description: "NLP processing", icon: Cpu, color: "purple" },
  { id: "decision", title: "Decision", description: "Intent classification", icon: GitBranch, color: "pink" },
  { id: "action", title: "Action", description: "Response generation", icon: Zap, color: "cyan" },
  { id: "output", title: "Output", description: "Result delivered", icon: Target, color: "purple" },
];

const ProcessingPipeline = () => {
  const [activeStage, setActiveStage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isVisible]);
  
  const colorMap = {
    cyan: { border: 'border-cyan', bg: 'bg-cyan', text: 'text-cyan', glow: 'shadow-[0_0_20px_rgba(0,240,255,0.5)]' },
    purple: { border: 'border-purple', bg: 'bg-purple', text: 'text-purple', glow: 'shadow-[0_0_20px_rgba(139,92,246,0.5)]' },
    pink: { border: 'border-pink', bg: 'bg-pink', text: 'text-pink', glow: 'shadow-[0_0_20px_rgba(236,72,153,0.5)]' },
  };
  
  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple/30 mb-6">
            <Activity className="w-4 h-4 text-purple" />
            <span className="text-sm font-medium text-foreground/80">PROCESSING PIPELINE</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Data Flow <span className="gradient-text">Architecture</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Follow the journey of voice data through our intelligent processing pipeline
          </p>
        </div>
        
        {/* Pipeline visualization */}
        <div className="relative">
          {/* Pipe/tube background */}
          <div className="hidden md:block absolute top-1/2 left-8 right-8 h-3 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan/10 via-purple/10 to-pink/10 border border-white/5" />
          
          {/* Animated flow inside pipe */}
          <div className="hidden md:block absolute top-1/2 left-8 h-3 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan via-purple to-pink overflow-hidden"
               style={{ 
                 width: `${((activeStage + 1) / PIPELINE_STAGES.length) * 100}%`,
                 transition: 'width 0.5s ease-out'
               }}>
            <div className="absolute inset-0 animate-flow-shimmer" />
          </div>
          
          {/* Flowing particles inside pipe */}
          {isVisible && Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="hidden md:block absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/50"
              style={{
                left: '32px',
                animation: `pipeFlow 3s ease-in-out infinite`,
                animationDelay: `${i * 0.6}s`,
                boxShadow: '0 0 10px rgba(255,255,255,0.5)'
              }}
            />
          ))}
          
          {/* Stage nodes */}
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
            {PIPELINE_STAGES.map((stage, index) => {
              const colors = colorMap[stage.color as keyof typeof colorMap];
              const isActive = index === activeStage;
              const isPast = index < activeStage;
              
              return (
                <div
                  key={stage.id}
                  className={`relative flex flex-col items-center text-center transition-all duration-500 cursor-pointer
                    ${isActive ? 'scale-110 z-10' : isPast ? 'opacity-80' : 'opacity-40'}`}
                  onClick={() => setActiveStage(index)}
                >
                  {/* Node */}
                  <div className={`relative w-20 h-20 mb-4 transition-all duration-300 ${isActive ? colors.glow : ''}`}>
                    {/* Pulsing outer ring */}
                    {isActive && (
                      <div className={`absolute inset-0 rounded-2xl ${colors.border} border-2 animate-ping opacity-30`} />
                    )}
                    
                    {/* Main node */}
                    <div className={`relative w-full h-full rounded-2xl flex items-center justify-center transition-all duration-300
                      ${isActive || isPast ? `bg-gradient-to-br from-${stage.color}/20 to-${stage.color}/5 ${colors.border} border-2` : 'bg-surface border border-white/10'}`}>
                      {isPast && !isActive ? (
                        <Check className={`w-8 h-8 ${colors.text}`} />
                      ) : (
                        <stage.icon className={`w-8 h-8 ${isActive || isPast ? colors.text : 'text-foreground/50'}`} />
                      )}
                    </div>
                    
                    {/* Data flow indicator */}
                    {isActive && (
                      <div className={`absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full ${colors.bg} animate-pulse`} />
                    )}
                  </div>
                  
                  {/* Label */}
                  <h4 className={`text-lg font-semibold mb-1 ${isActive ? colors.text : 'text-foreground'}`}>
                    {stage.title}
                  </h4>
                  <p className="text-xs text-foreground/50">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Current stage detail */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="glass-card rounded-2xl p-6 border border-white/10 text-center">
            <div className="text-xs text-foreground/50 uppercase tracking-wider mb-2">Currently Processing</div>
            <div className="text-xl font-semibold gradient-text">{PIPELINE_STAGES[activeStage].title} Stage</div>
            <p className="text-foreground/60 mt-2">{PIPELINE_STAGES[activeStage].description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// MISSION LOGS (TESTIMONIALS)
// ============================================
const MISSION_LOGS = [
  {
    id: "ML-2024-001",
    classification: "SUCCESS",
    date: "2024.01.15",
    quote: "AskLena transformed our customer support. We now handle 3x the call volume with half the staff, and customer satisfaction has never been higher.",
    author: "Sarah Chen",
    role: "VP of Customer Success",
    company: "TechFlow Inc.",
    initials: "SC",
    sector: "ENTERPRISE"
  },
  {
    id: "ML-2024-002",
    classification: "SUCCESS",
    date: "2024.02.20",
    quote: "The appointment scheduling feature alone saved us $50K annually. Patients love the natural conversation experience.",
    author: "Dr. Michael Roberts",
    role: "Practice Manager",
    company: "Westside Medical",
    initials: "MR",
    sector: "HEALTHCARE"
  },
  {
    id: "ML-2024-003",
    classification: "SUCCESS",
    date: "2024.03.08",
    quote: "Our lead qualification process is now 24/7. We're capturing opportunities that would have been lost to voicemail before.",
    author: "James Wilson",
    role: "Sales Director",
    company: "GrowthMax",
    initials: "JW",
    sector: "SALES"
  },
  {
    id: "ML-2024-004",
    classification: "SUCCESS",
    date: "2024.03.22",
    quote: "Implementation was seamless. Within a week, Lena was handling 80% of our inbound calls autonomously.",
    author: "Amanda Torres",
    role: "Operations Lead",
    company: "Nexus Retail",
    initials: "AT",
    sector: "RETAIL"
  },
  {
    id: "ML-2024-005",
    classification: "SUCCESS",
    date: "2024.04.10",
    quote: "The ROI was clear within the first month. We've reduced call center costs by 45% while improving satisfaction scores.",
    author: "David Park",
    role: "CEO",
    company: "FastShip Logistics",
    initials: "DP",
    sector: "LOGISTICS"
  },
];

const MissionLogs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const next = () => setCurrentIndex((prev) => (prev + 1) % MISSION_LOGS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + MISSION_LOGS.length) % MISSION_LOGS.length);
  
  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, []);
  
  const log = MISSION_LOGS[currentIndex];
  
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Scanlines overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.1) 1px, rgba(255,255,255,0.1) 2px)'
      }} />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
      
      <div className="relative max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan/30 mb-6">
            <Shield className="w-4 h-4 text-cyan" />
            <span className="text-sm font-medium text-foreground/80 font-mono">MISSION LOGS</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Deployment <span className="gradient-text">Reports</span>
          </h2>
          <p className="text-foreground/60 text-lg">
            Classified field reports from active AskLena deployments
          </p>
        </div>
        
        {/* Mission Log Card */}
        <div className="relative">
          <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
            {/* Header bar */}
            <div className="px-6 py-4 bg-gradient-to-r from-cyan/10 via-transparent to-transparent border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-cyan">{log.id}</span>
                <div className="w-px h-4 bg-white/20" />
                <span className="text-xs font-mono text-foreground/50">{log.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`px-2 py-1 rounded text-[10px] font-mono ${log.classification === 'SUCCESS' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'}`}>
                  {log.classification}
                </div>
                <div className="px-2 py-1 rounded text-[10px] font-mono bg-purple/20 text-purple border border-purple/30">
                  {log.sector}
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-8 md:p-12">
              {/* Quote with redacted style accents */}
              <div className="relative mb-8">
                <div className="absolute -top-2 -left-2 text-6xl text-cyan/20 font-serif select-none">"</div>
                <blockquote className="text-lg md:text-xl text-foreground/80 leading-relaxed pl-8 font-light italic">
                  {log.quote}
                </blockquote>
                <div className="absolute -bottom-4 right-0 text-6xl text-cyan/20 font-serif select-none">"</div>
              </div>
              
              {/* Author with holographic avatar */}
              <div className="flex items-center gap-4 mt-8">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan/50 to-purple/50 blur animate-pulse" />
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-cyan/30 to-purple/30 flex items-center justify-center text-lg font-bold border border-white/20">
                    {log.initials}
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-lg">{log.author}</p>
                  <p className="text-sm text-foreground/50">{log.role}</p>
                  <p className="text-sm text-cyan font-mono">{log.company}</p>
                </div>
              </div>
            </div>
            
            {/* Footer with classification stamp effect */}
            <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex items-center justify-between">
              <div className="text-xs text-foreground/40 font-mono">
                VERIFIED DEPLOYMENT REPORT
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-foreground/40">{currentIndex + 1} / {MISSION_LOGS.length}</span>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center hover:border-cyan/30 hover:bg-white/5 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex gap-2">
              {MISSION_LOGS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-cyan' : 'bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
            
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center hover:border-cyan/30 hover:bg-white/5 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// SYSTEM DIAGNOSTICS COMPARISON
// ============================================
const DIAGNOSTIC_DATA = [
  { metric: "Response Latency", before: 180, after: 5, unit: "sec", icon: Clock, maxVal: 180 },
  { metric: "Resolution Rate", before: 45, after: 85, unit: "%", icon: Target, maxVal: 100 },
  { metric: "Cost Efficiency", before: 8.50, after: 1.20, unit: "$/call", icon: DollarSign, maxVal: 10 },
  { metric: "User Satisfaction", before: 62, after: 94, unit: "%", icon: TrendingUp, maxVal: 100 },
];

const SystemDiagnostics = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink/5 to-transparent" />
      
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-pink/30 mb-6">
            <BarChart2 className="w-4 h-4 text-pink" />
            <span className="text-sm font-medium text-foreground/80 font-mono">SYSTEM DIAGNOSTICS</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Performance <span className="gradient-text">Analysis</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Real-time comparison: Legacy systems vs. AskLena Voice AI pipeline
          </p>
        </div>
        
        {/* Diagnostics panel */}
        <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
          {/* Panel header */}
          <div className="px-6 py-4 bg-gradient-to-r from-pink/10 via-transparent to-transparent border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Settings className="w-5 h-5 text-pink animate-spin-slow" />
              <span className="text-sm font-mono text-foreground/80">DIAGNOSTIC_PANEL_v2.1</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-foreground/30" />
                <span className="text-xs text-foreground/50">LEGACY</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan" />
                <span className="text-xs text-cyan">LENA AI</span>
              </div>
            </div>
          </div>
          
          {/* Metrics */}
          <div className="p-6 md:p-8 space-y-8">
            {DIAGNOSTIC_DATA.map((item, index) => {
              const beforePercent = (item.before / item.maxVal) * 100;
              const afterPercent = (item.after / item.maxVal) * 100;
              const improvement = item.metric.includes('Latency') || item.metric.includes('Cost')
                ? Math.round((1 - item.after / item.before) * 100)
                : Math.round((item.after / item.before - 1) * 100);
              
              return (
                <div 
                  key={index}
                  className="relative"
                  onMouseEnter={() => setHoveredMetric(index)}
                  onMouseLeave={() => setHoveredMetric(null)}
                >
                  {/* Metric header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink/20 to-purple/20 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-pink" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{item.metric}</h4>
                        <span className="text-xs text-foreground/50 font-mono">Unit: {item.unit}</span>
                      </div>
                    </div>
                    
                    {/* Improvement badge */}
                    <div className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                      item.metric.includes('Latency') || item.metric.includes('Cost')
                        ? 'bg-green-500/20 border border-green-500/30'
                        : 'bg-cyan/20 border border-cyan/30'
                    }`}>
                      <TrendingUp className={`w-4 h-4 ${
                        item.metric.includes('Latency') || item.metric.includes('Cost')
                          ? 'text-green-400'
                          : 'text-cyan'
                      }`} />
                      <span className={`text-sm font-semibold ${
                        item.metric.includes('Latency') || item.metric.includes('Cost')
                          ? 'text-green-400'
                          : 'text-cyan'
                      }`}>
                        {improvement}% {item.metric.includes('Latency') || item.metric.includes('Cost') ? 'reduction' : 'increase'}
                      </span>
                    </div>
                  </div>
                  
                  {/* Gauges */}
                  <div className="space-y-3">
                    {/* Before (Legacy) */}
                    <div className="flex items-center gap-4">
                      <span className="w-20 text-xs text-foreground/50 shrink-0">Legacy</span>
                      <div className="flex-1 h-6 bg-white/5 rounded-lg overflow-hidden relative">
                        <div 
                          className="h-full bg-gradient-to-r from-foreground/30 to-foreground/20 rounded-lg transition-all duration-1000 ease-out"
                          style={{ 
                            width: isVisible ? `${beforePercent}%` : '0%',
                            transitionDelay: `${index * 150}ms`
                          }}
                        />
                        {/* Value marker */}
                        <div 
                          className="absolute top-1/2 -translate-y-1/2 transition-all duration-1000 ease-out"
                          style={{ 
                            left: isVisible ? `calc(${beforePercent}% - 30px)` : '0%',
                            transitionDelay: `${index * 150}ms`
                          }}
                        >
                          <span className="text-xs font-mono text-foreground/60 bg-void/80 px-2 py-0.5 rounded">
                            {item.unit === '$/call' ? `$${item.before}` : `${item.before}${item.unit === '%' ? '%' : item.unit}`}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* After (Lena) */}
                    <div className="flex items-center gap-4">
                      <span className="w-20 text-xs text-cyan font-medium shrink-0">Lena AI</span>
                      <div className="flex-1 h-6 bg-white/5 rounded-lg overflow-hidden relative">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan to-cyan/60 rounded-lg transition-all duration-1000 ease-out"
                          style={{ 
                            width: isVisible ? `${afterPercent}%` : '0%',
                            transitionDelay: `${index * 150 + 200}ms`,
                            boxShadow: hoveredMetric === index ? '0 0 20px rgba(0,240,255,0.5)' : '0 0 10px rgba(0,240,255,0.2)'
                          }}
                        />
                        {/* Value marker */}
                        <div 
                          className="absolute top-1/2 -translate-y-1/2 transition-all duration-1000 ease-out"
                          style={{ 
                            left: isVisible ? `calc(${afterPercent}% - 30px)` : '0%',
                            transitionDelay: `${index * 150 + 200}ms`
                          }}
                        >
                          <span className="text-xs font-mono text-cyan bg-void/80 px-2 py-0.5 rounded border border-cyan/30">
                            {item.unit === '$/call' ? `$${item.after}` : `${item.after}${item.unit === '%' ? '%' : item.unit}`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Panel footer */}
          <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex items-center justify-between">
            <div className="text-xs text-foreground/40 font-mono">
              Last updated: {new Date().toISOString().split('T')[0]}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-green-400 font-mono">SYSTEMS NOMINAL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// CTA SECTION
// ============================================
const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-void via-deep to-void" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 via-purple/5 to-pink/5" />
      
      {/* Flowing particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
            boxShadow: `0 0 6px ${i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899'}`,
            animation: `particle-float ${3 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="glass-card rounded-3xl p-12 md:p-16 border border-white/10">
          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-8 relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan/30 to-purple/30 animate-pulse" />
            <div className="absolute inset-1 rounded-xl bg-surface flex items-center justify-center">
              <GitBranch className="w-8 h-8 text-cyan" />
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Deploy Your{' '}
            <span className="gradient-text">Voice AI Pipeline</span>?
          </h2>
          <p className="text-foreground/60 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Join thousands of companies processing millions of voice interactions through AskLena's intelligent pipeline. 
            Setup takes minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="glow-button px-10 py-5 rounded-full text-lg font-semibold text-void flex items-center gap-3 group">
              <span>Initialize Pipeline</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="px-10 py-5 rounded-full glass border border-white/10 text-lg font-semibold hover:border-cyan/30 hover:bg-white/5 transition-all flex items-center gap-3">
              <Phone className="w-5 h-5 text-cyan" />
              <span>Request Demo</span>
            </button>
          </div>
          
          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-foreground/40 text-sm">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-cyan" /> 14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-cyan" /> No credit card required
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-cyan" /> Cancel anytime
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// MAIN PAGE COMPONENT
// ============================================
const UseCases = () => {
  return (
    <div className="min-h-screen bg-void page-transition-enter">
      <Navigation />
      
      <main id="main-content">
        {/* Data Flow Hero */}
        <DataFlowHero />

        {/* Pipeline Modules Grid */}
        <section className="py-24" aria-labelledby="modules-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan/30 mb-6">
                <Cpu className="w-4 h-4 text-cyan" />
                <span className="text-sm font-medium text-foreground/80 font-mono">PIPELINE MODULES</span>
              </div>
              <h2 id="modules-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Voice Processing <span className="gradient-text">Modules</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Modular pipeline components designed for enterprise voice automation
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 md:gap-10">
              {USE_CASES.map((useCase, index) => (
                <PipelineModuleCard key={index} useCase={useCase} index={index} />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* Processing Pipeline */}
        <ProcessingPipeline />
        
        <div className="section-divider" aria-hidden="true" />
        
        {/* System Diagnostics Comparison */}
        <SystemDiagnostics />

        <div className="section-divider" aria-hidden="true" />

        {/* Mission Logs (Testimonials) */}
        <MissionLogs />

        <div className="section-divider" aria-hidden="true" />

        {/* CTA Section */}
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default UseCases;
