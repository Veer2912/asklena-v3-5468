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
  CheckCircle,
  X,
  DollarSign,
  BarChart3,
  Layers,
  Award,
  Star,
  MessageCircle,
  Headphones,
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
// VALUE SCALE HERO VISUALIZATION
// =====================================================
const ValueScaleVisualization = () => {
  const [balanced, setBalanced] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setBalanced(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-80 h-56 mx-auto">
      {/* Central pillar */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-32 bg-gradient-to-b from-soft-cyan/40 to-soft-purple/40 rounded-full" />
      
      {/* Balance beam */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 w-72 h-1 bg-gradient-to-r from-soft-cyan via-soft-purple to-soft-pink rounded-full transition-transform duration-1000 ease-out origin-center"
        style={{ transform: `translateX(-50%) rotate(${balanced ? 0 : -8}deg)` }}
      >
        {/* Left pan - Time */}
        <div 
          className="absolute -left-4 top-0 -translate-y-full flex flex-col items-center transition-all duration-1000"
          style={{ transform: `translateY(${balanced ? '-100%' : '-80%'})` }}
        >
          <div className="w-px h-8 bg-soft-cyan/40" />
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-soft-cyan/20 to-soft-cyan/5 border border-soft-cyan/30 flex items-center justify-center backdrop-blur-sm">
            <Clock className="w-8 h-8 text-soft-cyan" />
          </div>
          <span className="text-xs text-soft-cyan/60 mt-2 font-medium">Time</span>
        </div>
        
        {/* Right pan - Value */}
        <div 
          className="absolute -right-4 top-0 -translate-y-full flex flex-col items-center transition-all duration-1000"
          style={{ transform: `translateY(${balanced ? '-100%' : '-120%'})` }}
        >
          <div className="w-px h-8 bg-soft-purple/40" />
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-soft-purple/20 to-emerald-500/10 border border-emerald-500/30 flex items-center justify-center backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/10 animate-pulse-subtle" />
            <DollarSign className="w-8 h-8 text-emerald-400 relative z-10" />
          </div>
          <span className="text-xs text-emerald-400/80 mt-2 font-medium">Value</span>
        </div>
      </div>
      
      {/* Fulcrum */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-soft-cyan to-soft-purple border border-white/20" />
      
      {/* Glow effects */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-soft-purple/10 rounded-full blur-3xl" />
    </div>
  );
};

// =====================================================
// VALUE STACK BLOCK COMPONENT
// =====================================================
const ValueBlock = ({
  label,
  icon: Icon,
  color,
  delay,
  isVisible,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  delay: number;
  isVisible: boolean;
}) => {
  return (
    <div 
      className={`flex items-center gap-3 p-4 rounded-xl border backdrop-blur-sm transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
      }`}
      style={{ 
        transitionDelay: `${delay}ms`,
        background: `linear-gradient(135deg, ${color}15 0%, transparent 100%)`,
        borderColor: `${color}30`,
      }}
    >
      <div 
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <span className="text-sm font-medium text-foreground/80">{label}</span>
      <Check className="w-4 h-4 ml-auto" style={{ color }} />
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
    <div className="mb-6 last:mb-0">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-soft-cyan" />
          <label className="text-sm text-foreground/70">{label}</label>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
          <span className="text-sm font-semibold text-soft-cyan">{formatValue(value)}</span>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 right-0 flex items-center pointer-events-none">
          <div className="w-full h-2 rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-soft-cyan to-soft-purple transition-all duration-200"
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
          className="relative w-full h-2 appearance-none bg-transparent cursor-pointer z-10"
          style={{
            WebkitAppearance: 'none',
          }}
        />
      </div>
    </div>
  );
};

// =====================================================
// SAVINGS COMPARISON BAR
// =====================================================
const SavingsBar = ({
  label,
  value,
  maxValue,
  color,
  delay,
}: {
  label: string;
  value: number;
  maxValue: number;
  color: string;
  delay: number;
}) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const percentage = (value / maxValue) * 100;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-foreground/60">{label}</span>
        <span className="text-sm font-semibold" style={{ color }}>
          ${value.toLocaleString()}
        </span>
      </div>
      <div className="h-3 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animated ? `${percentage}%` : '0%',
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
};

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
          <ChevronDown className={`w-4 h-4 ${isOpen ? "text-soft-cyan" : "text-foreground/40"}`} />
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isOpen ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-foreground/60 text-sm leading-relaxed pr-12">
          {answer}
        </p>
      </div>
    </div>
  );
};

// =====================================================
// RISK REVERSAL ITEM
// =====================================================
const RiskItem = ({
  icon: Icon,
  label,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  color: string;
}) => (
  <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
    <div 
      className="w-10 h-10 rounded-full flex items-center justify-center"
      style={{ backgroundColor: `${color}15` }}
    >
      <Icon className="w-5 h-5" style={{ color }} />
    </div>
    <span className="text-sm text-foreground/70">{label}</span>
  </div>
);

// =====================================================
// MAIN PRICING COMPONENT
// =====================================================
export default function Pricing() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [valueStackVisible, setValueStackVisible] = useState(false);
  const valueStackRef = useRef<HTMLDivElement>(null);

  // ROI Calculator state
  const [monthlyMinutes, setMonthlyMinutes] = useState(10000);
  const [avgCallDuration, setAvgCallDuration] = useState(5);
  const [currentHourlyCost, setCurrentHourlyCost] = useState(25);

  // Calculations
  const monthlyHours = (monthlyMinutes * avgCallDuration) / 60;
  const currentMonthlyCost = monthlyHours * currentHourlyCost;
  const askLenaMonthlyCost = monthlyMinutes * 0.5;
  const monthlySavings = Math.max(0, currentMonthlyCost - askLenaMonthlyCost);
  const annualSavings = monthlySavings * 12;
  const savingsPercent = currentMonthlyCost > 0 ? Math.round((monthlySavings / currentMonthlyCost) * 100) : 0;
  const paybackDays = askLenaMonthlyCost > 0 ? Math.max(1, Math.round((askLenaMonthlyCost / monthlySavings) * 30)) : 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setValueStackVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (valueStackRef.current) observer.observe(valueStackRef.current);
    return () => observer.disconnect();
  }, []);

  const valueStackItems = [
    { label: "Voice AI Engine", icon: Zap, color: "#06b6d4" },
    { label: "40+ Languages", icon: Globe, color: "#8b5cf6" },
    { label: "24/7 Availability", icon: Clock, color: "#ec4899" },
    { label: "All Integrations", icon: Layers, color: "#10b981" },
    { label: "Analytics Dashboard", icon: BarChart3, color: "#f59e0b" },
    { label: "Dedicated Support", icon: Headphones, color: "#6366f1" },
  ];

  const costBreakdown = [
    { label: "AI Processing", percentage: 6, color: "#8b5cf6" },
    { label: "Voice Generation", percentage: 24, color: "#06b6d4" },
    { label: "Platform", percentage: 14, color: "#ec4899" },
    { label: "Support", percentage: 50, color: "#10b981" },
    { label: "Infrastructure", percentage: 6, color: "#f59e0b" },
  ];

  const faqs = [
    {
      question: "What if I go over my estimate?",
      answer: "No problem! We bill based on actual usage at the same $0.50/minute rate. There are no overage penalties or surprise fees. You'll receive notifications when approaching your typical usage to help you plan.",
    },
    {
      question: "How does billing work?",
      answer: "We bill monthly based on actual minutes used. You'll receive a detailed invoice showing exactly how your minutes were used. Enterprise clients can arrange custom billing cycles.",
    },
    {
      question: "Can I change plans?",
      answer: "Absolutely. You can upgrade or downgrade at any time. For volume discounts or enterprise needs, simply contact our team and we'll adjust your pricing based on your actual usage.",
    },
    {
      question: "What support is included?",
      answer: "All plans include email support with 24-hour response times, comprehensive documentation, and access to our community forums. Volume and Enterprise plans include priority support with faster response times and dedicated success managers.",
    },
    {
      question: "Is there a contract or commitment?",
      answer: "No long-term contracts required. Our standard plan is month-to-month with no minimum commitment. Cancel anytime. Enterprise clients can choose annual contracts for additional discounts.",
    },
    {
      question: "How accurate is the ROI calculator?",
      answer: "Our calculator provides estimates based on typical customer scenarios. Actual savings vary based on call complexity, resolution rates, and specific use cases. We're happy to provide a detailed analysis for your specific situation.",
    },
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* =====================================================
          HERO - "What's Your Time Worth?"
          ===================================================== */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Ambient background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-soft-cyan/5 via-transparent to-transparent" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-soft-cyan/8 rounded-full blur-[150px] animate-pulse-subtle" />
          <div className="absolute top-40 right-1/4 w-80 h-80 bg-soft-purple/8 rounded-full blur-[120px] animate-float-slow" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-cyan/10 border border-soft-cyan/20 mb-8">
              <Clock className="w-4 h-4 text-soft-cyan" />
              <span className="text-sm text-soft-cyan font-medium">Value Story</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="block mb-2">What's Your</span>
              <span className="block gradient-text-soft">Time Worth?</span>
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto mb-12">
              Stop spending on wait times. Start investing in conversations.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <ValueScaleVisualization />
          </ScrollReveal>

          <ScrollReveal delay={400} className="mt-12">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="px-6 py-3 rounded-xl bg-soft-pink/10 border border-soft-pink/20">
                <span className="text-soft-pink text-sm">Average business loses</span>
                <span className="text-soft-pink font-bold text-lg ml-2">$45,000/year</span>
                <span className="text-soft-pink/60 text-sm ml-1">on hold times</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          THE VALUE EQUATION
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Value <span className="gradient-text-soft">Equation</span>
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              Understanding why voice AI delivers exponential returns
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Hours Saved */}
            <ScrollReveal delay={100}>
              <div className="p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] text-center group hover:border-soft-cyan/20 transition-colors">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-soft-cyan/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="w-8 h-8 text-soft-cyan" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Hours Saved</h3>
                <p className="text-foreground/50 text-sm mb-4">
                  Every minute on hold = wasted revenue. AI responds instantly, 24/7.
                </p>
                <div className="text-3xl font-bold text-soft-cyan">
                  <AnimatedCounter value={2400} suffix="+" />
                </div>
                <span className="text-xs text-foreground/40">hours/year reclaimed</span>
              </div>
            </ScrollReveal>

            {/* Calls Handled */}
            <ScrollReveal delay={200}>
              <div className="p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] text-center group hover:border-soft-purple/20 transition-colors">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-soft-purple/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-8 h-8 text-soft-purple" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Calls Handled</h3>
                <p className="text-foreground/50 text-sm mb-4">
                  1 AI = unlimited concurrent calls. No staffing limits ever.
                </p>
                <div className="text-3xl font-bold text-soft-purple">∞</div>
                <span className="text-xs text-foreground/40">concurrent capacity</span>
              </div>
            </ScrollReveal>

            {/* Happy Customers */}
            <ScrollReveal delay={300}>
              <div className="p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] text-center group hover:border-emerald-500/20 transition-colors">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Star className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Happy Customers</h3>
                <p className="text-foreground/50 text-sm mb-4">
                  Instant response = higher satisfaction. Every time.
                </p>
                <div className="text-3xl font-bold text-emerald-400">
                  <AnimatedCounter value={94} suffix="%" />
                </div>
                <span className="text-xs text-foreground/40">satisfaction rate</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          SIMPLE PRICING
          ===================================================== */}
      <section className="py-24 relative">
        {/* Background accent */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-soft-cyan/5 rounded-full blur-[200px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, Transparent <span className="gradient-text-soft">Pricing</span>
            </h2>
            <p className="text-foreground/60">
              One price. No hidden fees. No per-seat licenses.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="relative">
              {/* Main price card */}
              <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] backdrop-blur-xl text-center relative overflow-hidden">
                {/* Subtle glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-soft-cyan/10 blur-[80px]" />
                
                <div className="relative z-10">
                  {/* Price */}
                  <div className="mb-6">
                    <span className="text-7xl md:text-8xl font-bold gradient-text-soft">$0.50</span>
                    <span className="text-2xl text-foreground/40 ml-2">/minute</span>
                  </div>

                  {/* Comparison */}
                  <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-8">
                    <span className="text-foreground/40 text-sm line-through">$1.20+ for human agents</span>
                    <div className="px-3 py-1 rounded-full bg-emerald-500/20">
                      <span className="text-emerald-400 text-sm font-bold">Save 58%+</span>
                    </div>
                  </div>

                  <p className="text-foreground/50 text-lg mb-8">
                    That's it. No hidden fees. No per-seat licenses.
                  </p>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="bg-gradient-to-r from-soft-cyan to-soft-purple text-white px-10 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-soft-cyan/25 transition-all duration-300 hover:-translate-y-0.5 group">
                      Start Free Trial
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-8 py-4 rounded-xl text-sm font-semibold border border-white/20 text-white hover:bg-white/5 transition-all duration-300">
                      Talk to Sales
                    </button>
                  </div>
                </div>
              </div>

              {/* Enterprise callout */}
              <div className="mt-6 text-center">
                <p className="text-foreground/40 text-sm">
                  Need custom volume pricing?{" "}
                  <a href="#" className="text-soft-cyan hover:underline">Let's talk →</a>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          WHAT'S INCLUDED (VALUE STACK)
          ===================================================== */}
      <section className="py-24 relative" ref={valueStackRef}>
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything <span className="gradient-text-soft">Included</span>
            </h2>
            <p className="text-foreground/60">
              One price, full value. Watch the stack build.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-4">
            {valueStackItems.map((item, index) => (
              <ValueBlock
                key={item.label}
                label={item.label}
                icon={item.icon}
                color={item.color}
                delay={index * 100}
                isVisible={valueStackVisible}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Check className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">All included at $0.50/min</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          ROI CALCULATOR - BUILD YOUR ESTIMATE
          ===================================================== */}
      <section className="py-24 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-soft-purple/5 rounded-full blur-[200px]" />
        </div>

        <div className="max-w-5xl mx-auto px-6 relative">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-purple/10 border border-soft-purple/20 mb-6">
              <Calculator className="w-4 h-4 text-soft-purple" />
              <span className="text-sm text-soft-purple font-medium">ROI Calculator</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Build Your <span className="gradient-text-soft">Estimate</span>
            </h2>
            <p className="text-foreground/60">
              See your savings in real-time
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Inputs */}
                <div>
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-soft-cyan" />
                    Your Numbers
                  </h3>
                  
                  <CalculatorSlider
                    label="Monthly call minutes"
                    value={monthlyMinutes}
                    onChange={setMonthlyMinutes}
                    min={1000}
                    max={100000}
                    step={1000}
                    formatValue={(v) => v.toLocaleString()}
                    icon={Phone}
                  />
                  
                  <CalculatorSlider
                    label="Average call duration (minutes)"
                    value={avgCallDuration}
                    onChange={setAvgCallDuration}
                    min={1}
                    max={15}
                    formatValue={(v) => `${v} min`}
                    icon={Clock}
                  />
                  
                  <CalculatorSlider
                    label="Current hourly support cost"
                    value={currentHourlyCost}
                    onChange={setCurrentHourlyCost}
                    min={10}
                    max={75}
                    formatValue={(v) => `$${v}/hr`}
                    icon={Users}
                  />
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                    Your Savings
                  </h3>

                  {/* Cost comparison bars */}
                  <div className="mb-8">
                    <SavingsBar
                      label="Current monthly cost"
                      value={Math.round(currentMonthlyCost)}
                      maxValue={Math.max(currentMonthlyCost, askLenaMonthlyCost) * 1.2}
                      color="#ec4899"
                      delay={0}
                    />
                    <SavingsBar
                      label="With AskLena"
                      value={Math.round(askLenaMonthlyCost)}
                      maxValue={Math.max(currentMonthlyCost, askLenaMonthlyCost) * 1.2}
                      color="#06b6d4"
                      delay={200}
                    />
                  </div>

                  {/* Savings highlights */}
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-foreground/60">Monthly Savings</span>
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="text-3xl font-bold text-emerald-400">
                        ${Math.round(monthlySavings).toLocaleString()}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-xs text-foreground/40 mb-1">Annual Savings</div>
                        <div className="text-xl font-bold text-soft-cyan">
                          ${Math.round(annualSavings).toLocaleString()}
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-xs text-foreground/40 mb-1">ROI Positive In</div>
                        <div className="text-xl font-bold text-soft-purple">
                          {paybackDays} days
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          COST TRANSPARENCY
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cost <span className="gradient-text-soft">Transparency</span>
            </h2>
            <p className="text-foreground/60">
              We believe in transparency. Here's our cost structure.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06]">
              {/* Pie visualization */}
              <div className="flex flex-col md:flex-row items-center gap-12">
                {/* Circular chart */}
                <div className="relative w-56 h-56 flex-shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    {(() => {
                      let accumulated = 0;
                      return costBreakdown.map((item, index) => {
                        const start = accumulated;
                        accumulated += item.percentage;
                        const radius = 40;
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
                            strokeWidth="16"
                            strokeDasharray={strokeDasharray}
                            strokeDashoffset={strokeDashoffset}
                            className="transition-all duration-1000"
                          />
                        );
                      });
                    })()}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold">$0.50</div>
                      <div className="text-xs text-foreground/40">per minute</div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex-1 space-y-3">
                  {costBreakdown.map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-foreground/60 flex-1">{item.label}</span>
                      <span className="text-sm font-semibold text-foreground/80">{item.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          RISK REVERSAL
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Zero <span className="gradient-text-soft">Risk</span>
            </h2>
            <p className="text-foreground/60">
              Try with confidence. We've removed all barriers.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid sm:grid-cols-2 gap-4">
              <RiskItem
                icon={Calendar}
                label="14-day free trial"
                color="#06b6d4"
              />
              <RiskItem
                icon={CreditCard}
                label="No credit card required"
                color="#8b5cf6"
              />
              <RiskItem
                icon={X}
                label="Cancel anytime"
                color="#ec4899"
              />
              <RiskItem
                icon={Shield}
                label="Money-back guarantee"
                color="#10b981"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          FAQ - COMMON QUESTIONS
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Common <span className="gradient-text-soft">Questions</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06]">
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
          FINAL CTA - START SAVING TODAY
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="relative rounded-3xl p-10 md:p-16 overflow-hidden">
              {/* Background effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-soft-cyan/10 via-soft-purple/10 to-soft-pink/10" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-soft-cyan/15 rounded-full blur-[100px]" />

              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span className="text-sm text-emerald-400 font-medium">Start Saving Today</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Transform Your Support?
                </h2>
                <p className="text-foreground/60 mb-10 max-w-xl mx-auto">
                  Join forward-thinking companies already saving with AskLena
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <button className="bg-gradient-to-r from-soft-cyan to-soft-purple text-white px-10 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-soft-cyan/25 transition-all duration-300 hover:-translate-y-0.5 group">
                    Start Free Trial
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="px-8 py-4 rounded-xl text-sm font-semibold border border-white/20 text-white hover:bg-white/5 transition-all duration-300 inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Talk to Sales
                  </button>
                </div>

                {/* Trust badges */}
                <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-white/10">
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
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />

      {/* Custom slider styles */}
      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%);
          cursor: pointer;
          border: 2px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 2px 8px rgba(6, 182, 212, 0.3);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%);
          cursor: pointer;
          border: 2px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 2px 8px rgba(6, 182, 212, 0.3);
        }
      `}</style>
    </div>
  );
}
