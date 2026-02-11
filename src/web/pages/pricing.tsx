import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Check,
  ArrowRight,
  ChevronDown,
  Shield,
  Zap,
  Users,
  Clock,
  Globe,
  Phone,
  CreditCard,
  Calendar,
  Sparkles,
  TrendingUp,
  Calculator,
  Lock,
  DollarSign,
  BarChart3,
  Layers,
  Award,
  Star,
  MessageCircle,
  Headphones,
  X,
  AlertTriangle,
  Hourglass,
  Package,
  Gift,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Brain,
  Mic,
  Server,
  Heart,
  Target,
  Cpu,
  Wifi,
  Settings,
  Wrench,
} from "lucide-react";

// =====================================================
// SCROLL REVEAL COMPONENT
// =====================================================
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
// ANIMATED COUNTER COMPONENT
// =====================================================
const AnimatedCounter = ({
  value,
  prefix = "",
  suffix = "",
  duration = 1200,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(value * eased));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          animate();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
};

// =====================================================
// HOURGLASS MONEY DRAIN VISUALIZATION
// =====================================================
const HourglassVisualization = () => {
  const [sandLevel, setSandLevel] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSandLevel(prev => (prev >= 100 ? 0 : prev + 2));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-48 h-72 mx-auto">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-soft-pink/20 blur-[60px] animate-pulse-subtle" />
      
      {/* Hourglass frame */}
      <svg viewBox="0 0 100 150" className="w-full h-full relative z-10">
        {/* Top frame */}
        <rect x="15" y="5" width="70" height="6" rx="2" fill="url(#frameGradient)" />
        {/* Bottom frame */}
        <rect x="15" y="139" width="70" height="6" rx="2" fill="url(#frameGradient)" />
        
        {/* Glass outline */}
        <path
          d="M20 11 L20 55 L50 75 L50 75 L80 55 L80 11"
          fill="none"
          stroke="url(#glassStroke)"
          strokeWidth="2"
        />
        <path
          d="M20 139 L20 95 L50 75 L50 75 L80 95 L80 139"
          fill="none"
          stroke="url(#glassStroke)"
          strokeWidth="2"
        />
        
        {/* Top sand (decreasing) */}
        <clipPath id="topClip">
          <path d="M22 13 L22 53 L50 72 L78 53 L78 13 Z" />
        </clipPath>
        <rect
          x="22"
          y={13 + (sandLevel * 0.6)}
          width="56"
          height={60 - (sandLevel * 0.6)}
          fill="url(#sandGradient)"
          clipPath="url(#topClip)"
          className="transition-all duration-100"
        />
        
        {/* Bottom sand (increasing) */}
        <clipPath id="bottomClip">
          <path d="M22 137 L22 97 L50 78 L78 97 L78 137 Z" />
        </clipPath>
        <rect
          x="22"
          y={137 - (sandLevel * 0.6)}
          width="56"
          height={sandLevel * 0.6}
          fill="url(#sandGradient)"
          clipPath="url(#bottomClip)"
          className="transition-all duration-100"
        />
        
        {/* Falling stream */}
        <rect
          x="48"
          y="72"
          width="4"
          height="8"
          fill="url(#sandGradient)"
          className={sandLevel > 10 && sandLevel < 90 ? "opacity-100" : "opacity-0"}
          style={{ transition: "opacity 0.3s" }}
        />
        
        {/* Money symbols flowing */}
        {[0, 1, 2].map((i) => (
          <text
            key={i}
            x="50"
            y={85 + ((sandLevel * 0.5 + i * 20) % 50)}
            textAnchor="middle"
            fill="#ec4899"
            fontSize="8"
            className="opacity-60"
            style={{
              transform: `translateY(${Math.sin(sandLevel * 0.1 + i) * 3}px)`,
            }}
          >
            $
          </text>
        ))}
        
        <defs>
          <linearGradient id="frameGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="glassStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
          </linearGradient>
          <linearGradient id="sandGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Floating dollar particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-soft-pink/40 text-lg font-bold animate-float-down"
            style={{
              left: `${20 + i * 12}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${2 + i * 0.3}s`,
            }}
          >
            $
          </div>
        ))}
      </div>
    </div>
  );
};

// =====================================================
// VALUE COMPARISON VISUALIZATION
// =====================================================
const ComparisonCard = ({
  side,
  title,
  subtitle,
  icon: Icon,
  items,
  accentColor,
  isNegative,
}: {
  side: "left" | "right";
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  items: { label: string; value: string }[];
  accentColor: string;
  isNegative?: boolean;
}) => {
  return (
    <div
      className={`relative p-8 rounded-3xl border transition-all duration-500 group ${
        isNegative
          ? "bg-gradient-to-b from-red-950/20 to-transparent border-red-500/20 hover:border-red-500/40"
          : "bg-gradient-to-b from-cyan-950/20 to-transparent border-soft-cyan/20 hover:border-soft-cyan/40"
      }`}
    >
      {/* Background glow */}
      <div
        className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl ${
          isNegative ? "bg-red-500/5" : "bg-soft-cyan/5"
        }`}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
              isNegative ? "bg-red-500/20" : "bg-soft-cyan/20"
            }`}
          >
            <Icon
              className={`w-7 h-7 ${isNegative ? "text-red-400" : "text-soft-cyan"}`}
            />
          </div>
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className={`text-sm ${isNegative ? "text-red-400/70" : "text-soft-cyan/70"}`}>
              {subtitle}
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-xl ${
                isNegative ? "bg-red-500/5" : "bg-soft-cyan/5"
              }`}
            >
              <span className="text-sm text-foreground/60">{item.label}</span>
              <span
                className={`text-sm font-semibold ${
                  isNegative ? "text-red-400" : "text-soft-cyan"
                }`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// =====================================================
// INCLUDED FEATURE CHECK ITEM
// =====================================================
const IncludedFeature = ({
  label,
  delay,
}: {
  label: string;
  delay: number;
}) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`flex items-center gap-3 transition-all duration-500 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      }`}
    >
      <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
        <Check className="w-3.5 h-3.5 text-emerald-400" />
      </div>
      <span className="text-foreground/80">{label}</span>
    </div>
  );
};

// =====================================================
// ROI CALCULATOR SLIDER
// =====================================================
const CalculatorSlider = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  formatValue,
  icon: Icon,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  formatValue: (value: number) => string;
  icon: React.ComponentType<{ className?: string }>;
}) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="mb-8 last:mb-0">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-soft-purple/20 flex items-center justify-center">
            <Icon className="w-5 h-5 text-soft-purple" />
          </div>
          <label className="text-sm text-foreground/70 font-medium">{label}</label>
        </div>
        <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-soft-cyan/10 to-soft-purple/10 border border-white/10">
          <span className="text-lg font-bold gradient-text-soft">{formatValue(value)}</span>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 right-0 flex items-center pointer-events-none">
          <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-soft-cyan via-soft-purple to-soft-pink transition-all duration-200"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative w-full h-3 appearance-none bg-transparent cursor-pointer z-10"
        />
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-xs text-foreground/30">{formatValue(min)}</span>
        <span className="text-xs text-foreground/30">{formatValue(max)}</span>
      </div>
    </div>
  );
};

// =====================================================
// VALUE BOX ITEM (UNBOXING EFFECT)
// =====================================================
const ValueBoxItem = ({
  icon: Icon,
  label,
  description,
  color,
  delay,
  isRevealed,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
  color: string;
  delay: number;
  isRevealed: boolean;
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isRevealed) {
      const timer = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(timer);
    }
  }, [isRevealed, delay]);

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl border backdrop-blur-sm transition-all duration-700 ${
        visible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-95"
      }`}
      style={{
        background: `linear-gradient(135deg, ${color}10 0%, transparent 100%)`,
        borderColor: `${color}30`,
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground/90">{label}</h4>
        <p className="text-xs text-foreground/50 truncate">{description}</p>
      </div>
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
          visible ? "scale-100 opacity-100" : "scale-0 opacity-0"
        }`}
        style={{
          backgroundColor: `${color}20`,
          transitionDelay: `${delay + 200}ms`,
        }}
      >
        <Check className="w-4 h-4" style={{ color }} />
      </div>
    </div>
  );
};

// =====================================================
// GUARANTEE CARD
// =====================================================
const GuaranteeCard = ({
  icon: Icon,
  title,
  description,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  color: string;
}) => (
  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 group">
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
      style={{ backgroundColor: `${color}15` }}
    >
      <Icon className="w-7 h-7" style={{ color }} />
    </div>
    <h4 className="font-semibold mb-2">{title}</h4>
    <p className="text-sm text-foreground/50">{description}</p>
  </div>
);

// =====================================================
// FAQ ACCORDION ITEM
// =====================================================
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
}) => {
  return (
    <div className="border-b border-white/5 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <span className="text-foreground/90 font-medium group-hover:text-soft-cyan transition-colors pr-4">
          {question}
        </span>
        <div
          className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            isOpen ? "bg-soft-cyan/20 rotate-180" : "group-hover:bg-white/10"
          }`}
        >
          <ChevronDown
            className={`w-4 h-4 ${isOpen ? "text-soft-cyan" : "text-foreground/40"}`}
          />
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isOpen ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-foreground/60 text-sm leading-relaxed pr-12">{answer}</p>
      </div>
    </div>
  );
};

// =====================================================
// COST BREAKDOWN PIE CHART
// =====================================================
const CostBreakdownChart = () => {
  const breakdown = [
    { label: "AI Processing", percentage: 30, color: "#8b5cf6" },
    { label: "Voice Infrastructure", percentage: 20, color: "#06b6d4" },
    { label: "Platform & Security", percentage: 20, color: "#ec4899" },
    { label: "Support & Success", percentage: 20, color: "#10b981" },
    { label: "R&D & Innovation", percentage: 10, color: "#f59e0b" },
  ];

  return (
    <div className="flex flex-col md:flex-row items-center gap-12">
      {/* Animated Donut Chart */}
      <div className="relative w-56 h-56 flex-shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          {(() => {
            let accumulated = 0;
            return breakdown.map((item, index) => {
              const start = accumulated;
              accumulated += item.percentage;
              const radius = 35;
              const circumference = 2 * Math.PI * radius;
              const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
              const strokeDashoffset = -((start / 100) * circumference);

              return (
                <circle
                  key={item.label}
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="12"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              );
            });
          })()}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text-soft">100%</div>
            <div className="text-xs text-foreground/40">Transparent</div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex-1 space-y-3">
        {breakdown.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
          >
            <div
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-foreground/70 flex-1">{item.label}</span>
            <span className="text-sm font-bold" style={{ color: item.color }}>
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// =====================================================
// MAIN PRICING COMPONENT
// =====================================================
export default function Pricing() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [boxRevealed, setBoxRevealed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // ROI Calculator state
  const [monthlyCallMinutes, setMonthlyCallMinutes] = useState(15000);
  const [avgCallLength, setAvgCallLength] = useState(4);
  const [agentHourlyCost, setAgentHourlyCost] = useState(30);

  // Calculations
  const totalCallHours = (monthlyCallMinutes * avgCallLength) / 60;
  const currentMonthlyCost = totalCallHours * agentHourlyCost;
  const lenaCost = monthlyCallMinutes * 0.5;
  const monthlySavings = Math.max(0, currentMonthlyCost - lenaCost);
  const annualSavings = monthlySavings * 12;
  const paybackDays = lenaCost > 0 && monthlySavings > 0 ? Math.max(1, Math.round((lenaCost / monthlySavings) * 30)) : 1;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBoxRevealed(true);
        }
      },
      { threshold: 0.2 }
    );
    if (boxRef.current) observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  const valueBoxItems = [
    { icon: Cpu, label: "Voice AI Engine", description: "Natural conversation AI", color: "#06b6d4" },
    { icon: Globe, label: "Language Pack", description: "40+ languages included", color: "#8b5cf6" },
    { icon: Layers, label: "Integration Suite", description: "All connectors included", color: "#ec4899" },
    { icon: BarChart3, label: "Analytics Command Center", description: "Real-time insights", color: "#10b981" },
    { icon: Shield, label: "Security Shield", description: "Enterprise compliance", color: "#f59e0b" },
    { icon: Headphones, label: "Support Team Access", description: "24/7 expert help", color: "#6366f1" },
  ];

  const faqs = [
    {
      question: "What counts as a minute?",
      answer: "A minute is counted from the moment the AI agent connects to the call until the call ends. Hold time, transfers, and silence are all included. You're only billed for actual connected minutes.",
    },
    {
      question: "Are there any hidden fees?",
      answer: "Absolutely not. $0.50/minute includes everything: AI processing, voice generation, integrations, analytics, and support. No setup fees for standard accounts, no per-seat licenses, no hidden costs.",
    },
    {
      question: "What if I exceed my estimate?",
      answer: "No problem! We bill based on actual usage at the same rate. There are no overage penalties. You'll receive alerts at 80% and 90% of your typical usage so you're never surprised.",
    },
    {
      question: "How does enterprise pricing work?",
      answer: "Enterprise pricing is volume-based and customized to your needs. Higher volumes unlock significant discounts, plus you get a dedicated success manager, custom SLAs, and priority support.",
    },
    {
      question: "Can I switch plans anytime?",
      answer: "Yes! Start with pay-as-you-go and switch to volume pricing when it makes sense. There are no lock-ins, no contracts, and no penalties. We're confident you'll stay because of value, not obligation.",
    },
    {
      question: "What support is included?",
      answer: "All plans include email support, comprehensive documentation, and community forums. Volume plans add priority support. Enterprise plans include a dedicated success manager and 24/7 phone support.",
    },
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* =====================================================
          HERO - "The Real Cost of Waiting"
          ===================================================== */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated background gradients */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-soft-pink/5 via-transparent to-transparent" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-soft-pink/10 rounded-full blur-[150px] animate-pulse-subtle" />
          <div className="absolute top-40 right-1/4 w-80 h-80 bg-soft-purple/8 rounded-full blur-[120px] animate-float-slow" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text content */}
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-pink/10 border border-soft-pink/20 mb-8">
                <AlertTriangle className="w-4 h-4 text-soft-pink" />
                <span className="text-sm text-soft-pink font-medium">The Hidden Cost</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="block mb-2">Stop Losing Money</span>
                <span className="block text-soft-pink">to Hold Music</span>
              </h1>

              <p className="text-lg md:text-xl text-foreground/60 mb-8 max-w-lg">
                Every minute a customer waits is money walking out the door. 
                What if that time made you money instead?
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-soft-pink/10 to-red-500/10 border border-soft-pink/20">
                  <div className="text-sm text-foreground/50 mb-1">Average business loses</div>
                  <div className="text-2xl font-bold text-soft-pink">$45,000/year</div>
                  <div className="text-xs text-foreground/40">on customer hold times</div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Hourglass visualization */}
            <ScrollReveal delay={200}>
              <HourglassVisualization />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          THE VALUE FLIP - VISUAL COMPARISON
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              The <span className="gradient-text-soft">Transformation</span>
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              See the difference AI-powered support makes
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 relative">
            {/* Center transformation arrow (desktop only) */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-soft-cyan to-soft-purple flex items-center justify-center shadow-lg shadow-soft-cyan/30">
                <ArrowRight className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Left: The Old Way */}
            <ScrollReveal delay={100}>
              <ComparisonCard
                side="left"
                title="Human-Only Support"
                subtitle="The Old Way"
                icon={Users}
                isNegative
                accentColor="#ef4444"
                items={[
                  { label: "Cost per minute", value: "$1.20+" },
                  { label: "Availability", value: "Limited hours" },
                  { label: "Training costs", value: "High ongoing" },
                  { label: "Staff turnover", value: "25-40%/year" },
                  { label: "Scalability", value: "Linear cost" },
                ]}
              />
            </ScrollReveal>

            {/* Right: With Lena */}
            <ScrollReveal delay={200}>
              <ComparisonCard
                side="right"
                title="AI-Powered Support"
                subtitle="With Lena"
                icon={Zap}
                accentColor="#06b6d4"
                items={[
                  { label: "Cost per minute", value: "$0.50" },
                  { label: "Availability", value: "24/7/365" },
                  { label: "Training costs", value: "None" },
                  { label: "Staff turnover", value: "Never" },
                  { label: "Scalability", value: "Infinite" },
                ]}
              />
            </ScrollReveal>
          </div>

          {/* Savings badge */}
          <ScrollReveal delay={400} className="mt-12 text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-soft-cyan/10 border border-emerald-500/20">
              <Sparkles className="w-6 h-6 text-emerald-400" />
              <div className="text-left">
                <div className="text-sm text-foreground/50">Typical savings</div>
                <div className="text-3xl font-bold text-emerald-400">58%+</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          SIMPLE, HONEST PRICING
          ===================================================== */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-soft-cyan/5 rounded-full blur-[250px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Simple, Honest <span className="gradient-text-soft">Pricing</span>
            </h2>
            <p className="text-foreground/60">
              One price. Everything included. No surprises.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="relative">
              {/* Main price card */}
              <div className="p-12 md:p-16 rounded-[2rem] bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/[0.1] backdrop-blur-xl text-center relative overflow-hidden">
                {/* Animated border glow */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-soft-cyan/20 via-soft-purple/20 to-soft-pink/20 opacity-0 hover:opacity-100 transition-opacity duration-700 blur-xl -z-10" />

                {/* Top glow accent */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[100px] bg-gradient-to-b from-soft-cyan/20 to-transparent blur-[60px]" />

                <div className="relative z-10">
                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-7xl md:text-9xl font-black gradient-text-soft">$0.50</span>
                    </div>
                    <span className="text-2xl text-foreground/40 font-medium">per minute</span>
                  </div>

                  {/* What's included grid */}
                  <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-10">
                    {[
                      "Unlimited concurrent calls",
                      "40+ languages included",
                      "All integrations included",
                      "Analytics dashboard",
                      "24/7 support access",
                      "No per-seat fees",
                    ].map((feature, index) => (
                      <IncludedFeature key={feature} label={feature} delay={index * 80} />
                    ))}
                  </div>

                  <p className="text-foreground/40 text-lg mb-10">
                    That's it. Really.
                  </p>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="bg-gradient-to-r from-soft-cyan via-soft-purple to-soft-pink text-white px-12 py-5 rounded-2xl text-base font-bold inline-flex items-center gap-2 hover:shadow-xl hover:shadow-soft-cyan/30 transition-all duration-300 hover:-translate-y-1 group">
                      Start Free Trial
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-10 py-5 rounded-2xl text-base font-semibold border border-white/20 text-white hover:bg-white/5 transition-all duration-300 inline-flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Talk to Sales
                    </button>
                  </div>
                </div>
              </div>

              {/* Volume pricing teaser */}
              <div className="mt-8 text-center">
                <p className="text-foreground/40">
                  High volume?{" "}
                  <a href="#" className="text-soft-cyan hover:text-soft-cyan/80 font-medium transition-colors">
                    Let's talk custom pricing →
                  </a>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          ROI CALCULATOR - "See Your Savings"
          ===================================================== */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-soft-purple/5 rounded-full blur-[250px]" />
        </div>

        <div className="max-w-5xl mx-auto px-6 relative">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-purple/10 border border-soft-purple/20 mb-6">
              <Calculator className="w-4 h-4 text-soft-purple" />
              <span className="text-sm text-soft-purple font-medium">ROI Calculator</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              See Your <span className="gradient-text-soft">Savings</span>
            </h2>
            <p className="text-foreground/60">
              Adjust the sliders to match your business
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-[2rem] p-8 md:p-12 bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] backdrop-blur-xl">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Inputs */}
                <div>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-soft-purple/20 flex items-center justify-center">
                      <Settings className="w-5 h-5 text-soft-purple" />
                    </div>
                    Your Numbers
                  </h3>

                  <CalculatorSlider
                    label="Monthly calls"
                    value={monthlyCallMinutes}
                    onChange={setMonthlyCallMinutes}
                    min={1000}
                    max={100000}
                    step={1000}
                    formatValue={(v) => v.toLocaleString()}
                    icon={Phone}
                  />

                  <CalculatorSlider
                    label="Average call length"
                    value={avgCallLength}
                    onChange={setAvgCallLength}
                    min={1}
                    max={15}
                    formatValue={(v) => `${v} min`}
                    icon={Clock}
                  />

                  <CalculatorSlider
                    label="Current agent hourly cost"
                    value={agentHourlyCost}
                    onChange={setAgentHourlyCost}
                    min={15}
                    max={75}
                    formatValue={(v) => `$${v}/hr`}
                    icon={DollarSign}
                  />
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-emerald-400" />
                    </div>
                    Your Savings
                  </h3>

                  {/* Cost comparison bars */}
                  <div className="mb-8 space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-foreground/60">Current Monthly Cost</span>
                        <span className="text-sm font-bold text-soft-pink">
                          ${Math.round(currentMonthlyCost).toLocaleString()}
                        </span>
                      </div>
                      <div className="h-4 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-soft-pink to-red-500 transition-all duration-500"
                          style={{
                            width: `${Math.min(100, (currentMonthlyCost / Math.max(currentMonthlyCost, lenaCost)) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-foreground/60">Cost with AskLena</span>
                        <span className="text-sm font-bold text-soft-cyan">
                          ${Math.round(lenaCost).toLocaleString()}
                        </span>
                      </div>
                      <div className="h-4 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-soft-cyan to-soft-purple transition-all duration-500"
                          style={{
                            width: `${Math.min(100, (lenaCost / Math.max(currentMonthlyCost, lenaCost)) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Savings highlights */}
                  <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-soft-cyan/10 border border-emerald-500/20 mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-foreground/60">Monthly Savings</span>
                      <Sparkles className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="text-4xl font-black text-emerald-400">
                      ${Math.round(monthlySavings).toLocaleString()}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="text-xs text-foreground/40 mb-1">Annual Savings</div>
                      <div className="text-2xl font-bold text-soft-cyan">
                        ${Math.round(annualSavings).toLocaleString()}
                      </div>
                    </div>
                    <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="text-xs text-foreground/40 mb-1">Payback Period</div>
                      <div className="text-2xl font-bold text-soft-purple">{paybackDays} days</div>
                    </div>
                  </div>

                  {/* Share/Download */}
                  <div className="mt-6 flex gap-3">
                    <button className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-foreground/60 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                      <Share2 className="w-4 h-4" />
                      Share Results
                    </button>
                    <button className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-foreground/60 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          WHAT'S IN THE BOX - VALUE VISUALIZATION
          ===================================================== */}
      <section className="py-24 relative" ref={boxRef}>
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Package className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">Full Package</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              What's in the <span className="gradient-text-soft">Box</span>
            </h2>
            <p className="text-foreground/60">
              Everything you need, nothing you don't
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-4">
            {valueBoxItems.map((item, index) => (
              <ValueBoxItem
                key={item.label}
                {...item}
                delay={index * 150}
                isRevealed={boxRevealed}
              />
            ))}
          </div>

          <ScrollReveal delay={900} className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-soft-cyan/10 to-soft-purple/10 border border-soft-cyan/20">
              <Gift className="w-5 h-5 text-soft-cyan" />
              <span className="text-foreground/70">All included at</span>
              <span className="text-2xl font-bold gradient-text-soft">$0.50/min</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          ENTERPRISE TIER
          ===================================================== */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[200px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative">
          <ScrollReveal>
            <div className="p-10 md:p-14 rounded-[2rem] bg-gradient-to-b from-amber-950/20 to-transparent border border-amber-500/20 relative overflow-hidden">
              {/* Gold accent glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[150px] bg-amber-500/10 blur-[80px]" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/30 to-amber-600/20 flex items-center justify-center">
                    <Award className="w-7 h-7 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold">Enterprise</h3>
                    <p className="text-amber-400/70">Custom solutions for large organizations</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 mb-10">
                  {[
                    { icon: TrendingUp, label: "Volume-based pricing", desc: "Significant discounts at scale" },
                    { icon: Users, label: "Dedicated success manager", desc: "Your personal AI expert" },
                    { icon: Shield, label: "Custom SLA options", desc: "Guaranteed uptime commitments" },
                    { icon: Headphones, label: "Priority support", desc: "24/7 phone and chat" },
                    { icon: Wrench, label: "Custom integrations", desc: "Build what you need" },
                    { icon: Server, label: "On-premise deployment", desc: "Your infrastructure, our AI" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground/90">{item.label}</div>
                        <div className="text-sm text-foreground/50">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full sm:w-auto px-10 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-serene-dark font-bold text-base hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 inline-flex items-center justify-center gap-2 group">
                  Design Your Enterprise Package
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          COST TRANSPARENCY - "Where Your Money Goes"
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Where Your <span className="gradient-text-soft">Money Goes</span>
            </h2>
            <p className="text-foreground/60">
              We believe you deserve to know
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06]">
              <CostBreakdownChart />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          RISK ELIMINATORS
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Zero <span className="gradient-text-soft">Risk</span>
            </h2>
            <p className="text-foreground/60 max-w-lg mx-auto">
              We're confident you'll love it. That's why we've removed every barrier.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <GuaranteeCard
                icon={Calendar}
                title="14-Day Free Trial"
                description="Full access to everything. No strings attached."
                color="#06b6d4"
              />
              <GuaranteeCard
                icon={CreditCard}
                title="No Credit Card"
                description="Start without entering payment info."
                color="#8b5cf6"
              />
              <GuaranteeCard
                icon={X}
                title="Cancel Anytime"
                description="No contracts. No lock-ins. Leave whenever."
                color="#ec4899"
              />
              <GuaranteeCard
                icon={Shield}
                title="Money-Back Guarantee"
                description="Not satisfied? Get a full refund."
                color="#10b981"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          FAQ - REAL QUESTIONS
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Real <span className="gradient-text-soft">Questions</span>
            </h2>
            <p className="text-foreground/60">Everything buyers ask us</p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-[2rem] p-8 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06]">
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

      {/* =====================================================
          FINAL PUSH - "Start Saving Today"
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="relative rounded-[2rem] p-10 md:p-16 overflow-hidden">
              {/* Background effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-soft-cyan/10 via-soft-purple/10 to-soft-pink/10" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-soft-cyan/15 rounded-full blur-[120px]" />
              <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-soft-pink/10 rounded-full blur-[100px]" />

              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-sm text-emerald-400 font-medium">Start Saving Today</span>
                </div>

                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Ready to Transform Your Support?
                </h2>
                <p className="text-foreground/60 mb-10 max-w-xl mx-auto text-lg">
                  Join forward-thinking companies already saving thousands with AskLena
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                  <button className="bg-gradient-to-r from-soft-cyan via-soft-purple to-soft-pink text-white px-12 py-5 rounded-2xl text-base font-bold inline-flex items-center gap-2 hover:shadow-xl hover:shadow-soft-cyan/30 transition-all duration-300 hover:-translate-y-1 group">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="px-10 py-5 rounded-2xl text-base font-semibold border border-white/20 text-white hover:bg-white/5 transition-all duration-300 inline-flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Talk to Sales
                  </button>
                </div>

                {/* Trust badges */}
                <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-2 text-foreground/40 text-sm">
                    <Shield className="w-4 h-4" />
                    <span>SOC 2 Certified</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground/40 text-sm">
                    <Lock className="w-4 h-4" />
                    <span>GDPR Compliant</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground/40 text-sm">
                    <Award className="w-4 h-4" />
                    <span>99.9% Uptime</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground/40 text-sm">
                    <Heart className="w-4 h-4" />
                    <span>5,000+ Happy Customers</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />

      {/* Custom slider styles */}
      <style>{`
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%);
          cursor: pointer;
          border: 3px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 4px 12px rgba(6, 182, 212, 0.4);
          transition: transform 0.2s ease;
        }
        
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.15);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%);
          cursor: pointer;
          border: 3px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 4px 12px rgba(6, 182, 212, 0.4);
          transition: transform 0.2s ease;
        }
        
        input[type="range"]::-moz-range-thumb:hover {
          transform: scale(1.15);
        }
        
        @keyframes float-down {
          0% {
            transform: translateY(-20px);
            opacity: 0;
          }
          20% {
            opacity: 0.6;
          }
          80% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(300px);
            opacity: 0;
          }
        }
        
        .animate-float-down {
          animation: float-down 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
