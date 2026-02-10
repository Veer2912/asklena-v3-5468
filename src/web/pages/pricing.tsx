import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Check, ArrowRight, Zap, Building2, Crown, Calculator, TrendingUp, Shield, Settings, Users, ChevronDown, DollarSign, Phone, Cpu, Mic, Server, Headphones, Target, Rocket, Star, Sparkles, Activity, Gauge } from "lucide-react";
import { useState, useEffect, useRef } from "react";

// Energy stream particles for hero
const ENERGY_PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 3,
  duration: 2 + Math.random() * 2,
  size: 2 + Math.random() * 4,
}));

// Animated counter for ROI calculator
const AnimatedValue = ({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const prevValue = useRef(0);

  useEffect(() => {
    const startValue = prevValue.current;
    const endValue = value;
    const duration = 800;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      setDisplayValue(Math.round(startValue + (endValue - startValue) * easeOut));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        prevValue.current = endValue;
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span className="tabular-nums font-mono">
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  );
};

// Animated donut segment
const DonutSegment = ({ 
  percentage, 
  color, 
  rotation, 
  delay,
  label,
  value 
}: { 
  percentage: number; 
  color: string; 
  rotation: number; 
  delay: number;
  label: string;
  value: number;
}) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  const circumference = 2 * Math.PI * 80;
  const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;

  return (
    <g ref={ref as any} className="transition-all duration-1000" style={{ transform: `rotate(${rotation}deg)`, transformOrigin: '100px 100px' }}>
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke={color}
        strokeWidth="24"
        strokeDasharray={animated ? strokeDasharray : `0 ${circumference}`}
        strokeLinecap="round"
        className="transition-all duration-1000 ease-out"
        style={{ filter: `drop-shadow(0 0 8px ${color})` }}
      />
    </g>
  );
};

const PLANS = [
  {
    name: "Standard",
    icon: Zap,
    subtitle: "ALLOCATION UNIT S-01",
    description: "Entry-level power allocation for emerging operations",
    pricePerMin: 0.50,
    popular: false,
    energyLevel: 60,
    features: [
      { text: "Pay only for what you use", included: true },
      { text: "All 40+ languages included", included: true },
      { text: "Real-time analytics dashboard", included: true },
      { text: "Standard API access", included: true },
      { text: "Email & chat support", included: true },
      { text: "99.5% uptime SLA", included: true },
      { text: "Custom voice cloning", included: false },
      { text: "Dedicated infrastructure", included: false },
      { text: "Custom integrations", included: false },
    ],
    accentColor: "#00f0ff",
    glowColor: "rgba(0, 240, 255, 0.5)",
    cta: "Initialize Unit",
  },
  {
    name: "Volume",
    icon: Building2,
    subtitle: "ALLOCATION UNIT V-02",
    description: "High-capacity reactor for scaled deployments",
    pricePerMin: null,
    popular: true,
    energyLevel: 85,
    features: [
      { text: "Volume-based discounts", included: true },
      { text: "Priority API access", included: true },
      { text: "Advanced analytics & reporting", included: true },
      { text: "Dedicated success manager", included: true },
      { text: "Priority phone support", included: true },
      { text: "99.9% uptime SLA", included: true },
      { text: "Custom voice cloning", included: true },
      { text: "Dedicated infrastructure", included: false },
      { text: "Custom integrations", included: false },
    ],
    accentColor: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.5)",
    cta: "Request Access",
  },
  {
    name: "Enterprise",
    icon: Crown,
    subtitle: "ALLOCATION UNIT E-03",
    description: "Maximum output reactor for elite operations",
    pricePerMin: null,
    popular: false,
    energyLevel: 100,
    features: [
      { text: "Bespoke pricing structure", included: true },
      { text: "Unlimited API calls", included: true },
      { text: "Custom analytics & BI integration", included: true },
      { text: "Dedicated support team", included: true },
      { text: "24/7 phone & video support", included: true },
      { text: "Custom SLA guarantee", included: true },
      { text: "Multiple custom voices", included: true },
      { text: "Dedicated infrastructure", included: true },
      { text: "Custom integrations", included: true },
    ],
    accentColor: "#ec4899",
    glowColor: "rgba(236, 72, 153, 0.5)",
    cta: "Engage Command",
  },
];

const COST_BREAKDOWN = [
  { name: "Voice Transport", cost: 0.015, icon: Phone, color: "#00f0ff", percentage: 3 },
  { name: "Speech Recognition", cost: 0.015, icon: Mic, color: "#3b82f6", percentage: 3 },
  { name: "AI Processing", cost: 0.03, icon: Cpu, color: "#8b5cf6", percentage: 6 },
  { name: "Platform", cost: 0.07, icon: Server, color: "#6366f1", percentage: 14 },
  { name: "Voice Generation", cost: 0.12, icon: Mic, color: "#ec4899", percentage: 24 },
  { name: "Service & Support", cost: 0.25, icon: Headphones, color: "#f97316", percentage: 50 },
];

const PRICING_FAQS = [
  {
    question: "How does the per-minute pricing work?",
    answer: "You're billed based on actual conversation time in minutes. A 2-minute call costs $1.00 at our standard rate. We round to the nearest second and bill monthly with detailed usage reports.",
  },
  {
    question: "Are there any hidden fees or setup costs?",
    answer: "No hidden fees. The per-minute rate includes everything: AI processing, voice generation, speech recognition, and platform access. Enterprise plans may have one-time setup fees for custom integrations.",
  },
  {
    question: "What qualifies for volume pricing?",
    answer: "Organizations using more than 50,000 minutes per month qualify for volume discounts. Contact our sales team to discuss your expected usage and get a custom quote.",
  },
  {
    question: "Can I switch between plans?",
    answer: "Yes, you can upgrade or change plans anytime. If you're on Standard and your usage grows, we'll proactively reach out about volume pricing to ensure you're getting the best rate.",
  },
  {
    question: "What's included in the free trial?",
    answer: "The 14-day free trial includes 500 minutes of usage, full platform access, all integrations, and support. No credit card required to start.",
  },
  {
    question: "How does billing work for enterprise?",
    answer: "Enterprise customers receive custom invoicing terms—monthly, quarterly, or annual. We offer flexible payment terms and can work with procurement requirements.",
  },
];

const ENTERPRISE_FEATURES = [
  {
    icon: Settings,
    title: "Bespoke Development",
    description: "Custom AI models trained on your specific use cases, industry terminology, and brand voice.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Tuning",
    description: "Ongoing optimization based on call analytics, feedback loops, and evolving business needs.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II, HIPAA, PCI DSS compliance with dedicated infrastructure and audit logs.",
  },
  {
    icon: Users,
    title: "White-Glove Support",
    description: "Dedicated success team, quarterly business reviews, and 24/7 priority support.",
  },
];

// Pricing FAQ Accordion component
const PricingAccordion = ({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) => (
  <div className="resource-monitor-panel rounded-xl overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan/50"
      aria-expanded={isOpen}
    >
      <span className="font-medium text-foreground pr-4 font-mono text-sm">
        <span className="text-cyan mr-2">&gt;</span>
        {question}
      </span>
      <ChevronDown
        className={`w-5 h-5 text-cyan flex-shrink-0 transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        }`}
        aria-hidden="true"
      />
    </button>
    <div
      className={`accordion-content ${
        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <div className="px-6 pb-5 text-foreground/60 leading-relaxed pl-10">
        {answer}
      </div>
    </div>
  </div>
);

// Energy Level Gauge Component
const EnergyGauge = ({ level, color }: { level: number; color: string }) => {
  const [animatedLevel, setAnimatedLevel] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimatedLevel(level), 200);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="relative h-2 bg-white/10 rounded-full overflow-hidden">
      <div 
        className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
        style={{ 
          width: `${animatedLevel}%`,
          background: `linear-gradient(90deg, ${color}80, ${color})`,
          boxShadow: `0 0 20px ${color}60`
        }}
      />
      {/* Scanning line effect */}
      <div 
        className="absolute inset-y-0 w-8 animate-scan-line"
        style={{ background: `linear-gradient(90deg, transparent, ${color}40, transparent)` }}
      />
    </div>
  );
};

// Power Cell Card Component
const PowerCellCard = ({ plan, index, isAnnual }: { plan: typeof PLANS[0]; index: number; isAnnual: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div
      className={`relative group ${plan.popular ? "md:-mt-6 md:mb-6 z-10" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer glow ring for popular */}
      {plan.popular && (
        <div 
          className="absolute -inset-4 rounded-[2rem] opacity-30 animate-pulse-slow"
          style={{ 
            background: `radial-gradient(ellipse at center, ${plan.accentColor}40 0%, transparent 70%)`,
          }}
        />
      )}
      
      {/* Main container */}
      <div 
        className="relative rounded-2xl overflow-hidden transition-all duration-500"
        style={{
          background: 'linear-gradient(180deg, rgba(18, 18, 26, 0.9) 0%, rgba(10, 10, 15, 0.95) 100%)',
          border: `1px solid ${isHovered ? plan.accentColor : 'rgba(255,255,255,0.1)'}`,
          boxShadow: isHovered ? `0 0 40px ${plan.accentColor}30, inset 0 0 60px ${plan.accentColor}10` : 'none',
        }}
      >
        {/* Top energy bar */}
        <div className="h-1 w-full relative overflow-hidden">
          <div 
            className="absolute inset-0 animate-energy-flow"
            style={{ background: `linear-gradient(90deg, transparent, ${plan.accentColor}, transparent)` }}
          />
        </div>
        
        {/* Popular badge */}
        {plan.popular && (
          <div className="absolute -top-0 left-1/2 -translate-x-1/2 z-20">
            <div 
              className="flex items-center gap-2 px-4 py-1.5 text-xs font-bold uppercase tracking-wider"
              style={{ 
                background: `linear-gradient(135deg, ${plan.accentColor}, ${plan.accentColor}80)`,
                clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
                color: '#0a0a0f'
              }}
            >
              <Sparkles className="w-3 h-3" />
              <span>Overclocked</span>
              <Sparkles className="w-3 h-3" />
            </div>
          </div>
        )}

        <div className={`p-6 ${plan.popular ? 'pt-10' : 'pt-6'}`}>
          {/* Header with reactor icon */}
          <div className="flex items-start gap-4 mb-4">
            <div 
              className="relative w-16 h-16 rounded-xl flex items-center justify-center"
              style={{ background: `${plan.accentColor}15` }}
            >
              {/* Rotating rings */}
              <div 
                className="absolute inset-2 rounded-lg border animate-spin-slow"
                style={{ borderColor: `${plan.accentColor}40` }}
              />
              <div 
                className="absolute inset-3 rounded-lg border animate-spin-reverse-slow"
                style={{ borderColor: `${plan.accentColor}30` }}
              />
              {/* Core icon */}
              <plan.icon 
                className="w-7 h-7 relative z-10" 
                style={{ color: plan.accentColor }}
              />
              {/* Pulsing core */}
              <div 
                className="absolute inset-4 rounded-full animate-pulse-glow"
                style={{ background: `radial-gradient(circle, ${plan.accentColor}40 0%, transparent 70%)` }}
              />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-mono tracking-widest mb-1" style={{ color: plan.accentColor }}>
                {plan.subtitle}
              </p>
              <h3 className="text-2xl font-bold">{plan.name}</h3>
            </div>
          </div>

          <p className="text-foreground/50 text-sm mb-5 min-h-[40px]">
            {plan.description}
          </p>

          {/* Energy Level Display */}
          <div className="mb-5 p-3 rounded-lg bg-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-foreground/60 flex items-center gap-1">
                <Activity className="w-3 h-3" style={{ color: plan.accentColor }} />
                POWER OUTPUT
              </span>
              <span className="text-xs font-mono font-bold" style={{ color: plan.accentColor }}>
                {plan.energyLevel}%
              </span>
            </div>
            <EnergyGauge level={plan.energyLevel} color={plan.accentColor} />
          </div>

          {/* Price Display */}
          <div className="mb-6 p-4 rounded-xl relative overflow-hidden" style={{ background: `${plan.accentColor}08` }}>
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `linear-gradient(${plan.accentColor}20 1px, transparent 1px), linear-gradient(90deg, ${plan.accentColor}20 1px, transparent 1px)`,
              backgroundSize: '20px 20px'
            }} />
            
            {plan.pricePerMin ? (
              <div className="relative">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold font-mono" style={{ color: plan.accentColor }}>
                    ${plan.pricePerMin.toFixed(2)}
                  </span>
                  <span className="text-foreground/50 text-sm">/min</span>
                </div>
                <p className="text-xs text-foreground/40 mt-1 font-mono">
                  {isAnnual ? "ANNUAL_COMMITMENT" : "PAY_AS_YOU_GO"}
                </p>
              </div>
            ) : (
              <div className="relative">
                <div className="text-3xl font-bold font-mono" style={{ color: plan.accentColor }}>CUSTOM</div>
                <p className="text-xs text-foreground/40 mt-1 font-mono">CONTACT_FOR_PRICING</p>
              </div>
            )}
          </div>

          {/* Features with animated checkmarks */}
          <ul className="space-y-2.5 mb-6">
            {plan.features.map((feature, i) => (
              <li
                key={i}
                className={`flex items-start gap-3 text-sm ${
                  feature.included ? "text-foreground/70" : "text-foreground/30"
                }`}
              >
                <div
                  className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${
                    feature.included ? "" : "opacity-30"
                  }`}
                  style={{ 
                    background: feature.included ? `${plan.accentColor}20` : 'rgba(255,255,255,0.05)',
                    border: feature.included ? `1px solid ${plan.accentColor}40` : '1px solid transparent'
                  }}
                >
                  <Check className={`w-3 h-3`} style={{ color: feature.included ? plan.accentColor : undefined }} />
                </div>
                <span className="font-mono text-xs">{feature.text}</span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button
            className="w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group/btn font-mono text-sm"
            style={{
              background: plan.popular 
                ? `linear-gradient(135deg, ${plan.accentColor}, ${plan.accentColor}80)` 
                : 'transparent',
              border: plan.popular ? 'none' : `1px solid ${plan.accentColor}40`,
              color: plan.popular ? '#0a0a0f' : plan.accentColor,
              boxShadow: plan.popular ? `0 0 30px ${plan.accentColor}40` : 'none'
            }}
          >
            <span className="relative z-10">{plan.cta}</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Bottom corner brackets */}
        <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b opacity-30" style={{ borderColor: plan.accentColor }} />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b opacity-30" style={{ borderColor: plan.accentColor }} />
      </div>
    </div>
  );
};

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  
  // ROI Calculator state
  const [monthlyMinutes, setMonthlyMinutes] = useState(10000);
  const [currentAgents, setCurrentAgents] = useState(10);
  const [agentHourlyCost, setAgentHourlyCost] = useState(25);
  const [missionProbability, setMissionProbability] = useState(0);

  // ROI calculations
  const humanMonthlyCost = currentAgents * agentHourlyCost * 160;
  const aiMonthlyCost = monthlyMinutes * 0.50;
  const monthlySavings = humanMonthlyCost - aiMonthlyCost;
  const savingsPercentage = humanMonthlyCost > 0 ? Math.round((monthlySavings / humanMonthlyCost) * 100) : 0;

  // Update mission probability based on savings
  useEffect(() => {
    const targetProbability = Math.min(Math.max(savingsPercentage, 0), 99);
    const timer = setTimeout(() => setMissionProbability(targetProbability), 300);
    return () => clearTimeout(timer);
  }, [savingsPercentage]);

  // 3-year projection data
  const projectionYears = [1, 2, 3];
  const humanCostProjection = projectionYears.map(year => humanMonthlyCost * 12 * year * (1 + 0.05 * (year - 1)));
  const aiCostProjection = projectionYears.map(year => aiMonthlyCost * 12 * year);
  const totalSavings = humanCostProjection.reduce((a, b) => a + b, 0) - aiCostProjection.reduce((a, b) => a + b, 0);

  // Calculate cumulative rotation for donut chart
  let cumulativeRotation = 0;
  const donutSegments = COST_BREAKDOWN.map((item, i) => {
    const rotation = cumulativeRotation;
    cumulativeRotation += (item.percentage / 100) * 360;
    return { ...item, rotation };
  });

  return (
    <div className="min-h-screen bg-void page-transition-enter">
      <Navigation />
      
      <main id="main-content">
        {/* Hero Section - Value Calculator Visualization */}
        <section className="relative pt-32 pb-24 overflow-hidden" aria-label="Pricing hero">
          {/* Animated background grid */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'linear-gradient(rgba(0,240,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
          
          {/* Central processing unit visualization */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-cyan/20 animate-spin-slow" />
            {/* Middle ring */}
            <div className="absolute inset-12 rounded-full border border-purple/20 animate-spin-reverse-slow" />
            {/* Inner ring */}
            <div className="absolute inset-24 rounded-full border border-pink/20 animate-spin-slow" style={{ animationDuration: '30s' }} />
            {/* Core */}
            <div className="absolute inset-32 rounded-full bg-gradient-to-br from-cyan/10 via-purple/10 to-pink/10 animate-pulse-glow" />
          </div>

          {/* Energy stream particles flowing into center */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {ENERGY_PARTICLES.map((particle, i) => (
              <div
                key={i}
                className="absolute animate-energy-stream-down"
                style={{
                  left: particle.left,
                  top: '-20px',
                  width: particle.size,
                  height: particle.size,
                  borderRadius: '50%',
                  background: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
                  boxShadow: `0 0 ${particle.size * 2}px currentColor`,
                  animationDelay: `${particle.delay}s`,
                  animationDuration: `${particle.duration}s`,
                }}
              />
            ))}
          </div>

          {/* Background orbs */}
          <div className="absolute top-40 left-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-3xl animate-float-slow will-change-transform" aria-hidden="true" />
          <div className="absolute top-60 right-1/4 w-80 h-80 bg-purple/5 rounded-full blur-3xl animate-float-medium will-change-transform" aria-hidden="true" />

          <div className="relative max-w-7xl mx-auto px-6 text-center">
            {/* Status badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-8" style={{
              background: 'rgba(0, 240, 255, 0.1)',
              border: '1px solid rgba(0, 240, 255, 0.3)'
            }}>
              <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              <span className="text-xs font-mono text-cyan tracking-widest">RESOURCE ALLOCATION CONSOLE v2.0</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Transparent</span>, Value-Based
              <br />
              <span className="text-foreground">Pricing</span>
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-12 font-mono">
              Pay only for what you use. No setup fees, no hidden costs.
              <br className="hidden md:block" />
              <span className="text-cyan">Flexible solutions that scale with your operations.</span>
            </p>

            {/* Futuristic Billing Toggle */}
            <div className="inline-flex items-center gap-4">
              <div className="flex items-center gap-2 p-1.5 rounded-full relative" style={{
                background: 'rgba(18, 18, 26, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                {/* Sliding indicator */}
                <div
                  className="absolute top-1.5 bottom-1.5 rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: 'calc(50% - 6px)',
                    left: isAnnual ? 'calc(50% + 3px)' : '6px',
                    background: 'linear-gradient(135deg, #00f0ff, #00f0ff80)',
                    boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)',
                  }}
                />
                
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`relative z-10 px-8 py-3 rounded-full text-sm font-mono transition-all duration-300 ${
                    !isAnnual ? "text-void font-bold" : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  MONTHLY
                </button>
                
                <button
                  onClick={() => setIsAnnual(true)}
                  className={`relative z-10 px-8 py-3 rounded-full text-sm font-mono transition-all duration-300 ${
                    isAnnual ? "text-void font-bold" : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  ANNUAL
                </button>
              </div>
              
              {/* Savings badge */}
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-mono transition-all duration-500 ${
                  isAnnual ? "scale-100 opacity-100" : "scale-95 opacity-50"
                }`}
                style={{
                  background: isAnnual ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                  border: `1px solid ${isAnnual ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.1)'}`,
                  boxShadow: isAnnual ? '0 0 20px rgba(16, 185, 129, 0.3)' : 'none',
                }}
              >
                <Rocket className={`w-4 h-4 ${isAnnual ? 'text-emerald-400 animate-bounce' : 'text-foreground/40'}`} />
                <span className={isAnnual ? 'text-emerald-400' : 'text-foreground/40'}>SAVE 20%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards - Resource Allocation Units */}
        <section className="py-12 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {PLANS.map((plan, index) => (
                <PowerCellCard key={index} plan={plan} index={index} isAnnual={isAnnual} />
              ))}
            </div>
          </div>
        </section>

        {/* Cost Breakdown - System Resource Monitor */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
          
          <div className="relative max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{
                background: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid rgba(0, 240, 255, 0.3)'
              }}>
                <Activity className="w-4 h-4 text-cyan" />
                <span className="text-xs font-mono text-cyan tracking-widest">SYSTEM RESOURCE MONITOR</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Goes Into <span className="gradient-text">$0.50/min</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto font-mono">
                Resource allocation breakdown by component
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Animated Donut Chart */}
              <div className="relative flex items-center justify-center">
                <div className="relative w-[280px] h-[280px]">
                  {/* Background glow */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan/10 via-purple/10 to-pink/10 blur-2xl" />
                  
                  {/* SVG Donut */}
                  <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="24"
                    />
                    {/* Segments */}
                    {donutSegments.map((segment, i) => (
                      <DonutSegment
                        key={i}
                        percentage={segment.percentage}
                        color={segment.color}
                        rotation={segment.rotation}
                        delay={i * 150}
                        label={segment.name}
                        value={segment.cost}
                      />
                    ))}
                  </svg>
                  
                  {/* Center display */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs font-mono text-foreground/40 mb-1">TOTAL</span>
                    <span className="text-4xl font-bold font-mono gradient-text">$0.50</span>
                    <span className="text-xs font-mono text-foreground/40 mt-1">/MINUTE</span>
                  </div>
                </div>
              </div>

              {/* Component breakdown panel */}
              <div className="resource-monitor-panel rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                  <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
                  <span className="text-xs font-mono text-foreground/60">LIVE RESOURCE ALLOCATION</span>
                </div>
                
                <div className="space-y-4">
                  {COST_BREAKDOWN.map((item, index) => (
                    <div
                      key={index}
                      className="group flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ background: `${item.color}20` }}
                      >
                        <item.icon className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono text-sm">{item.name}</span>
                          <span className="font-mono text-sm font-bold" style={{ color: item.color }}>
                            ${item.cost.toFixed(3)}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-1000"
                            style={{ 
                              width: `${item.percentage}%`,
                              background: item.color,
                              boxShadow: `0 0 10px ${item.color}`
                            }}
                          />
                        </div>
                      </div>
                      <span className="font-mono text-xs text-foreground/40 w-12 text-right">
                        {item.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ROI Calculator - Mission Planning Console */}
        <section className="py-24 relative">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink/10 rounded-full blur-3xl" />

          <div className="relative max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px solid rgba(139, 92, 246, 0.3)'
              }}>
                <Target className="w-4 h-4 text-purple" />
                <span className="text-xs font-mono text-purple tracking-widest">MISSION PLANNING CONSOLE</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Calculate Your <span className="gradient-text">Savings</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto font-mono">
                Configure mission parameters to project operational savings
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Input Section - Power Allocation Controls */}
              <div className="mission-console-panel rounded-2xl p-6 relative overflow-hidden">
                {/* Corner brackets */}
                <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-purple/40" />
                <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-purple/40" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-purple/40" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-purple/40" />

                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center">
                    <Gauge className="w-6 h-6 text-purple" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Power Allocation</h3>
                    <p className="text-xs font-mono text-foreground/50">Configure operational parameters</p>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Monthly Minutes Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-mono text-foreground/70 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-cyan" />
                        MONTHLY_CALL_MINUTES
                      </label>
                      <span className="font-mono text-cyan text-lg font-bold">{monthlyMinutes.toLocaleString()}</span>
                    </div>
                    <div className="relative">
                      <input
                        type="range"
                        min="1000"
                        max="100000"
                        step="1000"
                        value={monthlyMinutes}
                        onChange={(e) => setMonthlyMinutes(Number(e.target.value))}
                        className="w-full h-3 bg-white/10 rounded-full appearance-none cursor-pointer slider-futuristic"
                      />
                      <div className="flex justify-between text-xs font-mono text-foreground/40 mt-2">
                        <span>1K</span>
                        <span>100K</span>
                      </div>
                    </div>
                  </div>

                  {/* Current Agents Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-mono text-foreground/70 flex items-center gap-2">
                        <Users className="w-4 h-4 text-purple" />
                        HUMAN_AGENTS
                      </label>
                      <span className="font-mono text-purple text-lg font-bold">{currentAgents}</span>
                    </div>
                    <div className="relative">
                      <input
                        type="range"
                        min="1"
                        max="100"
                        value={currentAgents}
                        onChange={(e) => setCurrentAgents(Number(e.target.value))}
                        className="w-full h-3 bg-white/10 rounded-full appearance-none cursor-pointer slider-futuristic-purple"
                      />
                      <div className="flex justify-between text-xs font-mono text-foreground/40 mt-2">
                        <span>1</span>
                        <span>100</span>
                      </div>
                    </div>
                  </div>

                  {/* Hourly Cost Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-mono text-foreground/70 flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-pink" />
                        HOURLY_AGENT_COST
                      </label>
                      <span className="font-mono text-pink text-lg font-bold">${agentHourlyCost}</span>
                    </div>
                    <div className="relative">
                      <input
                        type="range"
                        min="10"
                        max="75"
                        value={agentHourlyCost}
                        onChange={(e) => setAgentHourlyCost(Number(e.target.value))}
                        className="w-full h-3 bg-white/10 rounded-full appearance-none cursor-pointer slider-futuristic-pink"
                      />
                      <div className="flex justify-between text-xs font-mono text-foreground/40 mt-2">
                        <span>$10</span>
                        <span>$75</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Section - Holographic Projections */}
              <div className="space-y-6">
                {/* Cost Comparison */}
                <div className="mission-console-panel rounded-2xl p-6">
                  <h4 className="text-sm font-mono text-foreground/60 mb-6 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan" />
                    COST COMPARISON MATRIX
                  </h4>
                  
                  <div className="space-y-4">
                    {/* Human Cost */}
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-mono text-red-400">HUMAN_TEAM_COST</span>
                        <span className="text-2xl font-bold font-mono text-red-400">
                          <AnimatedValue value={humanMonthlyCost} prefix="$" />
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-red-500/20 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-400 w-full" />
                      </div>
                    </div>

                    {/* AI Cost */}
                    <div className="p-4 rounded-xl bg-cyan/10 border border-cyan/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-mono text-cyan">ASKLENA_AI_COST</span>
                        <span className="text-2xl font-bold font-mono text-cyan">
                          <AnimatedValue value={aiMonthlyCost} prefix="$" />
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-cyan/20 overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-cyan to-cyan/80 transition-all duration-700"
                          style={{ width: `${Math.min((aiMonthlyCost / humanMonthlyCost) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mission Success Probability Gauge */}
                <div className="mission-console-panel rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan/5" />
                  
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-mono text-foreground/60 flex items-center gap-2">
                        <Target className="w-4 h-4 text-emerald-400" />
                        MISSION SUCCESS PROBABILITY
                      </h4>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-mono text-emerald-400">CALCULATING</span>
                      </div>
                    </div>
                    
                    {/* Circular gauge */}
                    <div className="flex items-center gap-6">
                      <div className="relative w-32 h-32">
                        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="8"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="url(#successGradient)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={`${(missionProbability / 100) * 251.2} 251.2`}
                            className="transition-all duration-1000"
                            style={{ filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.5))' }}
                          />
                          <defs>
                            <linearGradient id="successGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#10b981" />
                              <stop offset="100%" stopColor="#00f0ff" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-3xl font-bold font-mono text-emerald-400">
                            {missionProbability}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="text-sm font-mono text-foreground/60 mb-2">MONTHLY_SAVINGS</div>
                        <div className="text-4xl font-bold text-emerald-400 font-mono">
                          <AnimatedValue value={Math.max(monthlySavings, 0)} prefix="$" />
                        </div>
                        <div className="text-sm text-emerald-400/80 font-mono mt-1">
                          {Math.max(savingsPercentage, 0)}% COST_REDUCTION
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Year Projection - Long-Range Tactical Display */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />

          <div className="relative max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{
                background: 'rgba(236, 72, 153, 0.1)',
                border: '1px solid rgba(236, 72, 153, 0.3)'
              }}>
                <TrendingUp className="w-4 h-4 text-pink" />
                <span className="text-xs font-mono text-pink tracking-widest">LONG-RANGE TACTICAL DISPLAY</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                3-Year <span className="gradient-text">Cost Projection</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto font-mono">
                Strategic timeline analysis for operational planning
              </p>
            </div>

            <div className="tactical-display-panel rounded-2xl p-8 relative overflow-hidden">
              {/* Scanning line effect */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent animate-scan-horizontal" />
              </div>
              
              {/* Corner elements */}
              <div className="absolute top-4 left-4 text-xs font-mono text-foreground/30">SECTOR: FINANCE</div>
              <div className="absolute top-4 right-4 text-xs font-mono text-foreground/30">STATUS: PROJECTING</div>

              {/* Chart visualization */}
              <div className="flex items-end justify-center gap-6 md:gap-12 mb-8 h-72 pt-12">
                {projectionYears.map((year, index) => {
                  const humanHeight = (humanCostProjection[index] / Math.max(...humanCostProjection)) * 100;
                  const aiHeight = (aiCostProjection[index] / Math.max(...humanCostProjection)) * 100;
                  
                  return (
                    <div key={year} className="flex flex-col items-center gap-4 flex-1 max-w-[180px]">
                      {/* Year marker */}
                      <div className="text-xs font-mono text-foreground/40 mb-2">T+{year} YEAR</div>
                      
                      <div className="flex items-end gap-3 h-52 w-full">
                        {/* Human cost bar */}
                        <div className="flex-1 flex flex-col items-center group">
                          <div
                            className="w-full rounded-t-lg relative transition-all duration-1000 ease-out cursor-pointer hover:brightness-125"
                            style={{ 
                              height: `${humanHeight}%`,
                              background: 'linear-gradient(180deg, rgba(239, 68, 68, 0.8) 0%, rgba(239, 68, 68, 0.4) 100%)',
                              boxShadow: '0 0 20px rgba(239, 68, 68, 0.3)',
                              minHeight: '20px'
                            }}
                          >
                            {/* Tooltip */}
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                              <div className="glass px-3 py-2 rounded-lg text-center whitespace-nowrap border border-red-500/30">
                                <div className="text-xs font-mono text-red-400">
                                  ${Math.round(humanCostProjection[index]).toLocaleString()}
                                </div>
                              </div>
                            </div>
                            {/* Energy lines */}
                            <div className="absolute inset-0 overflow-hidden rounded-t-lg">
                              <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
                            </div>
                          </div>
                        </div>
                        
                        {/* AI cost bar */}
                        <div className="flex-1 flex flex-col items-center group">
                          <div
                            className="w-full rounded-t-lg relative transition-all duration-1000 ease-out cursor-pointer hover:brightness-125"
                            style={{ 
                              height: `${aiHeight}%`,
                              background: 'linear-gradient(180deg, rgba(0, 240, 255, 0.8) 0%, rgba(0, 240, 255, 0.4) 100%)',
                              boxShadow: '0 0 20px rgba(0, 240, 255, 0.3)',
                              minHeight: '20px'
                            }}
                          >
                            {/* Tooltip */}
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                              <div className="glass px-3 py-2 rounded-lg text-center whitespace-nowrap border border-cyan/30">
                                <div className="text-xs font-mono text-cyan">
                                  ${Math.round(aiCostProjection[index]).toLocaleString()}
                                </div>
                              </div>
                            </div>
                            {/* Energy lines */}
                            <div className="absolute inset-0 overflow-hidden rounded-t-lg">
                              <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <span className="text-foreground/60 text-sm font-mono border-t border-white/10 pt-3 w-full text-center">
                        YEAR {year}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-8 mb-8 py-4 border-y border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded" style={{ background: 'rgba(239, 68, 68, 0.8)' }} />
                  <span className="text-sm font-mono text-foreground/60">HUMAN_TEAM</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded" style={{ background: 'rgba(0, 240, 255, 0.8)' }} />
                  <span className="text-sm font-mono text-foreground/60">ASKLENA_AI</span>
                </div>
              </div>

              {/* Total savings explosion effect */}
              <div className="relative p-8 rounded-xl text-center overflow-hidden" style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(0, 240, 255, 0.1) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.3)'
              }}>
                {/* Animated particles */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 rounded-full animate-explosion-particle"
                    style={{
                      left: '50%',
                      top: '50%',
                      background: i % 2 === 0 ? '#10b981' : '#00f0ff',
                      animationDelay: `${i * 0.1}s`,
                      '--angle': `${i * 30}deg`,
                    } as React.CSSProperties}
                  />
                ))}
                
                <p className="text-sm font-mono text-foreground/60 mb-3">TOTAL 3-YEAR SAVINGS PROJECTION</p>
                <div className="text-5xl md:text-6xl font-bold font-mono">
                  <span className="gradient-text">
                    <AnimatedValue value={Math.round(totalSavings)} prefix="$" />
                  </span>
                </div>
                <p className="text-sm font-mono text-emerald-400 mt-3">MISSION SUCCESS: HIGHLY PROBABLE</p>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Section - Elite Division Access */}
        <section className="py-24 relative">
          <div className="max-w-6xl mx-auto px-6">
            <div className="elite-division-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
              {/* Animated border glow */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 animate-border-glow" style={{
                  background: 'conic-gradient(from 0deg, transparent, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3), transparent)',
                  filter: 'blur(20px)'
                }} />
              </div>
              
              {/* Content background */}
              <div className="absolute inset-[1px] rounded-3xl bg-gradient-to-br from-[#0d0d12] to-[#0a0a0f]" />
              
              {/* Background decorations */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple/10 to-pink/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-cyan/10 to-purple/10 rounded-full blur-3xl" />

              <div className="relative">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-6" style={{
                    background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))',
                    border: '1px solid rgba(139, 92, 246, 0.4)'
                  }}>
                    <Star className="w-5 h-5 text-purple animate-pulse" />
                    <span className="text-sm font-mono font-bold tracking-widest" style={{
                      background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>ELITE DIVISION ACCESS</span>
                    <Star className="w-5 h-5 text-pink animate-pulse" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Built for <span className="gradient-text">Scale</span>
                  </h2>
                  <p className="text-foreground/60 text-lg max-w-2xl mx-auto font-mono">
                    Premium-tier allocation for elite operations with complex requirements
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {ENTERPRISE_FEATURES.map((feature, index) => (
                    <div
                      key={index}
                      className="group p-6 rounded-2xl transition-all duration-300 hover:bg-white/5 relative overflow-hidden"
                      style={{ border: '1px solid rgba(255, 255, 255, 0.05)' }}
                    >
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.1) 0%, transparent 70%)' }}
                      />
                      
                      <div className="relative flex items-start gap-4">
                        <div 
                          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                          style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))' }}
                        >
                          <feature.icon className="w-7 h-7 text-purple group-hover:text-pink transition-colors" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold mb-2 font-mono">{feature.title}</h4>
                          <p className="text-foreground/60 text-sm">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 text-center">
                  <button 
                    className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-mono font-bold text-void transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                      boxShadow: '0 0 40px rgba(139, 92, 246, 0.4)'
                    }}
                  >
                    <span>ENGAGE COMMAND</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing FAQ Section */}
        <section className="py-24 relative" id="pricing-faq" aria-labelledby="pricing-faq-heading">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{
                background: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid rgba(0, 240, 255, 0.3)'
              }}>
                <Calculator className="w-4 h-4 text-cyan" />
                <span className="text-xs font-mono text-cyan tracking-widest">KNOWLEDGE DATABASE</span>
              </div>
              <h2 id="pricing-faq-heading" className="text-3xl md:text-4xl font-bold mb-4">
                Common <span className="gradient-text">Questions</span>
              </h2>
              <p className="text-foreground/60 text-lg font-mono">
                Query the database for pricing intelligence
              </p>
            </div>

            <div className="space-y-3">
              {PRICING_FAQS.map((item, index) => (
                <PricingAccordion
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openFaqIndex === index}
                  onToggle={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden" aria-label="Call to action">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="cta-panel rounded-3xl p-12 relative overflow-hidden">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan/10 via-purple/10 to-pink/10 animate-gradient-shift" aria-hidden="true" />
              
              {/* Grid pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'linear-gradient(rgba(0,240,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.3) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
              }} />
              
              {/* Floating particles */}
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full particle will-change-transform"
                  style={{
                    left: `${10 + i * 10}%`,
                    top: `${20 + (i % 4) * 20}%`,
                    background: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
                    animationDelay: `${i * 0.4}s`,
                  }}
                  aria-hidden="true"
                />
              ))}
              
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to <span className="gradient-text">Initialize</span>?
                </h2>
                <p className="text-foreground/60 text-lg mb-8 max-w-2xl mx-auto font-mono">
                  Begin your 14-day trial sequence. No credit card required.
                  <br />
                  500 minutes included for system testing.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="glow-button px-8 py-4 rounded-full text-base font-mono font-bold text-void flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
                    <span>START TRIAL</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button className="px-8 py-4 rounded-full glass border border-white/10 text-base font-mono font-semibold hover:border-cyan/30 transition-all flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
                    <span>SCHEDULE DEMO</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Custom styles */}
      <style>{`
        /* Energy stream animation */
        @keyframes energy-stream-down {
          0% { 
            transform: translateY(-20px) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(10vh) scale(1);
          }
          90% {
            opacity: 0.8;
            transform: translateY(80vh) scale(0.8);
          }
          100% { 
            transform: translateY(100vh) scale(0);
            opacity: 0;
          }
        }
        
        .animate-energy-stream-down {
          animation: energy-stream-down linear infinite;
        }
        
        /* Energy flow in cards */
        @keyframes energy-flow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-energy-flow {
          animation: energy-flow 2s linear infinite;
        }
        
        /* Spin reverse */
        @keyframes spin-reverse-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        .animate-spin-reverse-slow {
          animation: spin-reverse-slow 25s linear infinite;
        }
        
        /* Pulse slow */
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        /* Scan line */
        @keyframes scan-line {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        
        .animate-scan-line {
          animation: scan-line 2s ease-in-out infinite;
        }
        
        /* Horizontal scan */
        @keyframes scan-horizontal {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        
        .animate-scan-horizontal {
          animation: scan-horizontal 3s ease-in-out infinite;
        }
        
        /* Border glow rotation */
        @keyframes border-glow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .animate-border-glow {
          animation: border-glow 8s linear infinite;
        }
        
        /* Explosion particles */
        @keyframes explosion-particle {
          0% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateX(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateX(100px) scale(0);
            opacity: 0;
          }
        }
        
        .animate-explosion-particle {
          animation: explosion-particle 2s ease-out infinite;
        }
        
        /* Resource monitor panel */
        .resource-monitor-panel {
          background: linear-gradient(180deg, rgba(18, 18, 26, 0.8) 0%, rgba(10, 10, 15, 0.9) 100%);
          border: 1px solid rgba(0, 240, 255, 0.15);
          box-shadow: 0 0 30px rgba(0, 240, 255, 0.05);
        }
        
        /* Mission console panel */
        .mission-console-panel {
          background: linear-gradient(180deg, rgba(18, 18, 26, 0.8) 0%, rgba(10, 10, 15, 0.9) 100%);
          border: 1px solid rgba(139, 92, 246, 0.15);
          box-shadow: 0 0 30px rgba(139, 92, 246, 0.05);
        }
        
        /* Tactical display panel */
        .tactical-display-panel {
          background: linear-gradient(180deg, rgba(18, 18, 26, 0.8) 0%, rgba(10, 10, 15, 0.9) 100%);
          border: 1px solid rgba(236, 72, 153, 0.15);
          box-shadow: 0 0 30px rgba(236, 72, 153, 0.05);
        }
        
        /* Elite division panel */
        .elite-division-panel {
          position: relative;
        }
        
        /* CTA panel */
        .cta-panel {
          background: linear-gradient(180deg, rgba(18, 18, 26, 0.8) 0%, rgba(10, 10, 15, 0.9) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        
        /* Futuristic sliders */
        .slider-futuristic::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #00f0ff 0%, #00c4cc 100%);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.6);
          border: 2px solid rgba(255, 255, 255, 0.2);
          transition: all 0.2s ease;
        }
        
        .slider-futuristic::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 0 25px rgba(0, 240, 255, 0.8);
        }
        
        .slider-futuristic::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #00f0ff 0%, #00c4cc 100%);
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.6);
        }
        
        .slider-futuristic-purple::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.6);
          border: 2px solid rgba(255, 255, 255, 0.2);
          transition: all 0.2s ease;
        }
        
        .slider-futuristic-purple::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 0 25px rgba(139, 92, 246, 0.8);
        }
        
        .slider-futuristic-purple::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.6);
        }
        
        .slider-futuristic-pink::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 15px rgba(236, 72, 153, 0.6);
          border: 2px solid rgba(255, 255, 255, 0.2);
          transition: all 0.2s ease;
        }
        
        .slider-futuristic-pink::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 0 25px rgba(236, 72, 153, 0.8);
        }
        
        .slider-futuristic-pink::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 15px rgba(236, 72, 153, 0.6);
        }
      `}</style>
    </div>
  );
};

export default Pricing;
