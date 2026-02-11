import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Check,
  ArrowRight,
  Crown,
  ChevronDown,
  Shield,
  Zap,
  Users,
  Settings,
  Sparkles,
  TrendingUp,
  Calculator,
  BarChart3,
  Phone,
  Clock,
  Cpu,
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
// ANIMATED NUMBER COUNTER
// =====================================================
const AnimatedCounter = ({
  value,
  prefix = "",
  suffix = "",
  duration = 1500,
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
// PREMIUM PRICING CARD
// =====================================================
const PricingCard = ({
  name,
  price,
  period,
  description,
  features,
  highlighted,
  ctaText,
  ctaVariant = "default",
  icon: Icon,
}: {
  name: string;
  price: string;
  period: string;
  description: string;
  features: { text: string; included: boolean }[];
  highlighted?: boolean;
  ctaText: string;
  ctaVariant?: "default" | "gradient" | "outline";
  icon: React.ComponentType<{ className?: string }>;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative rounded-3xl transition-all duration-500 ${
        highlighted ? "scale-[1.02] md:scale-105 z-10" : "z-0"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect for highlighted card */}
      {highlighted && (
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-soft-cyan via-soft-purple to-soft-pink opacity-50 blur-sm" />
      )}

      <div
        className={`relative h-full rounded-3xl p-6 md:p-8 border backdrop-blur-xl transition-all duration-500 ${
          highlighted
            ? "bg-gradient-to-b from-white/[0.08] to-white/[0.02] border-white/20"
            : "bg-white/[0.03] border-white/[0.06] hover:border-white/10 hover:bg-white/[0.05]"
        } ${isHovered && !highlighted ? "transform -translate-y-2 shadow-2xl shadow-black/50" : ""}`}
        style={{
          backgroundImage: highlighted
            ? "radial-gradient(circle at 50% 0%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)"
            : undefined,
        }}
      >
        {/* Most Popular Badge */}
        {highlighted && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-soft-cyan to-soft-purple text-white text-sm font-semibold shadow-lg shadow-soft-cyan/30">
              <Crown className="w-4 h-4" />
              Most Popular
            </div>
          </div>
        )}

        {/* Grain overlay for premium feel */}
        <div className="absolute inset-0 rounded-3xl opacity-20 pointer-events-none" 
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10">
          {/* Icon and Name */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                highlighted
                  ? "bg-gradient-to-br from-soft-cyan/20 to-soft-purple/20 border border-soft-cyan/30"
                  : "bg-white/[0.05] border border-white/10"
              }`}
            >
              <Icon
                className={`w-6 h-6 ${highlighted ? "text-soft-cyan" : "text-white/70"}`}
              />
            </div>
            <h3 className="text-xl font-bold">{name}</h3>
          </div>

          {/* Price */}
          <div className="mb-4">
            <div className="flex items-baseline gap-1">
              <span
                className={`text-4xl md:text-5xl font-bold tracking-tight ${
                  highlighted ? "gradient-text-soft" : "text-white"
                }`}
              >
                {price}
              </span>
              <span className="text-foreground/40 text-sm">/{period}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-foreground/60 text-sm mb-6 leading-relaxed min-h-[40px]">
            {description}
          </p>

          {/* CTA Button */}
          <button
            className={`w-full py-4 rounded-xl text-sm font-semibold transition-all duration-300 mb-8 ${
              ctaVariant === "gradient"
                ? "bg-gradient-to-r from-soft-cyan to-soft-purple text-white hover:shadow-lg hover:shadow-soft-cyan/30 hover:-translate-y-0.5"
                : ctaVariant === "outline"
                ? "bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-soft-cyan/50"
                : "bg-white/10 text-white hover:bg-white/15"
            }`}
          >
            {ctaText}
          </button>

          {/* Features List */}
          <div className="space-y-3">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${
                  feature.included ? "" : "opacity-40"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    feature.included
                      ? highlighted
                        ? "bg-soft-cyan/20"
                        : "bg-white/10"
                      : "bg-white/5"
                  }`}
                >
                  <Check
                    className={`w-3 h-3 ${
                      feature.included
                        ? highlighted
                          ? "text-soft-cyan"
                          : "text-white/70"
                        : "text-white/30"
                    }`}
                  />
                </div>
                <span
                  className={`text-sm ${
                    feature.included ? "text-foreground/70" : "text-foreground/40 line-through"
                  }`}
                >
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// DONUT CHART COMPONENT
// =====================================================
const DonutChart = ({
  segments,
  hoveredSegment,
  setHoveredSegment,
}: {
  segments: { label: string; value: number; color: string; amount: string }[];
  hoveredSegment: number | null;
  setHoveredSegment: (idx: number | null) => void;
}) => {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  let cumulativePercent = 0;

  return (
    <div className="relative w-64 h-64 mx-auto">
      <svg viewBox="0 0 100 100" className="transform -rotate-90">
        {segments.map((segment, idx) => {
          const percent = (segment.value / total) * 100;
          const dashArray = `${percent} ${100 - percent}`;
          const dashOffset = -cumulativePercent;
          cumulativePercent += percent;

          return (
            <circle
              key={idx}
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke={segment.color}
              strokeWidth={hoveredSegment === idx ? "14" : "12"}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              className="transition-all duration-300 cursor-pointer"
              style={{
                opacity: hoveredSegment === null || hoveredSegment === idx ? 1 : 0.4,
                filter: hoveredSegment === idx ? `drop-shadow(0 0 8px ${segment.color})` : "none",
              }}
              onMouseEnter={() => setHoveredSegment(idx)}
              onMouseLeave={() => setHoveredSegment(null)}
            />
          );
        })}
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-xs text-foreground/50 mb-1">Total</div>
        <div className="text-2xl font-bold gradient-text-soft">$0.50</div>
        <div className="text-xs text-foreground/40">/minute</div>
      </div>
    </div>
  );
};

// =====================================================
// PREMIUM SLIDER
// =====================================================
const PremiumSlider = ({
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-soft-cyan/10 to-soft-purple/10 flex items-center justify-center border border-white/10">
            <Icon className="w-5 h-5 text-soft-cyan" />
          </div>
          <label className="text-sm font-medium text-foreground/80">{label}</label>
        </div>
        <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-soft-cyan/10 to-soft-purple/10 border border-white/10">
          <span className="text-lg font-bold gradient-text-soft">{formatValue(value)}</span>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 right-0 flex items-center pointer-events-none">
          <div className="w-full h-3 rounded-full bg-white/5">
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
          className="relative w-full h-3 appearance-none bg-transparent cursor-pointer z-10 slider-premium"
        />
      </div>
    </div>
  );
};

// =====================================================
// VALUE COMPARISON BAR
// =====================================================
const ComparisonBar = ({
  label,
  value,
  maxValue,
  color,
  delay,
}: {
  label: string;
  value: number;
  maxValue: number;
  color: "pink" | "cyan";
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
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="mb-6 last:mb-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-foreground/70">{label}</span>
        <span className={`text-lg font-bold ${color === "cyan" ? "text-soft-cyan" : "text-soft-pink"}`}>
          ${value.toFixed(2)}/min
        </span>
      </div>
      <div className="h-4 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${
            color === "cyan"
              ? "bg-gradient-to-r from-soft-cyan/60 to-soft-cyan"
              : "bg-gradient-to-r from-soft-pink/60 to-soft-pink"
          }`}
          style={{ width: animated ? `${percentage}%` : "0%" }}
        />
      </div>
    </div>
  );
};

// =====================================================
// PROJECTION CHART
// =====================================================
const ProjectionChart = ({
  projections,
}: {
  projections: { year: string; human: number; ai: number }[];
}) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const maxValue = Math.max(...projections.flatMap((p) => [p.human, p.ai]));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), 200);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-8">
      {/* Legend */}
      <div className="flex items-center justify-center gap-8 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-soft-pink to-soft-pink/60" />
          <span className="text-sm text-foreground/60">Traditional Support</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-soft-cyan to-soft-cyan/60" />
          <span className="text-sm text-foreground/60">AskLena AI</span>
        </div>
      </div>

      {/* Bars */}
      {projections.map((proj, idx) => {
        const humanPercent = (proj.human / maxValue) * 100;
        const aiPercent = (proj.ai / maxValue) * 100;

        return (
          <div key={proj.year} className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground/80">{proj.year}</span>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-foreground/50">
                  Traditional:{" "}
                  <span className="text-soft-pink font-semibold">${proj.human.toLocaleString()}</span>
                </span>
                <span className="text-foreground/50">
                  AI:{" "}
                  <span className="text-soft-cyan font-semibold">${proj.ai.toLocaleString()}</span>
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-6 bg-white/5 rounded-lg overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-soft-pink/30 via-soft-pink/60 to-soft-pink rounded-lg transition-all duration-1000 ease-out"
                  style={{
                    width: animated ? `${humanPercent}%` : "0%",
                    transitionDelay: `${idx * 200}ms`,
                  }}
                />
              </div>
              <div className="h-6 bg-white/5 rounded-lg overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-soft-cyan/30 via-soft-cyan/60 to-soft-cyan rounded-lg transition-all duration-1000 ease-out"
                  style={{
                    width: animated ? `${aiPercent}%` : "0%",
                    transitionDelay: `${idx * 200 + 100}ms`,
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// =====================================================
// FAQ ACCORDION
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
}) => (
  <div className="border-b border-white/5 last:border-b-0">
    <button
      onClick={onToggle}
      className="w-full py-5 flex items-center justify-between text-left group"
    >
      <span className="text-foreground/90 font-medium pr-4 group-hover:text-soft-cyan transition-colors duration-300">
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
      className={`overflow-hidden transition-all duration-300 ease-out ${
        isOpen ? "max-h-48 pb-5" : "max-h-0"
      }`}
    >
      <p className="text-foreground/60 text-sm leading-relaxed">{answer}</p>
    </div>
  </div>
);

// =====================================================
// MAIN COMPONENT
// =====================================================
export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);

  // ROI Calculator state
  const [monthlyMinutes, setMonthlyMinutes] = useState(10000);
  const [teamSize, setTeamSize] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(25);

  // Calculations
  const humanMonthlyCost = teamSize * hourlyRate * 160;
  const aiMonthlyCost = monthlyMinutes * 0.5;
  const monthlySavings = Math.max(0, humanMonthlyCost - aiMonthlyCost);
  const annualSavings = monthlySavings * 12;
  const roiPercent = aiMonthlyCost > 0 ? Math.round(((humanMonthlyCost - aiMonthlyCost) / aiMonthlyCost) * 100) : 0;

  // 3-year projections
  const projections = [
    { year: "Year 1", human: humanMonthlyCost * 12, ai: aiMonthlyCost * 12 },
    { year: "Year 2", human: Math.round(humanMonthlyCost * 12 * 1.05), ai: aiMonthlyCost * 12 },
    { year: "Year 3", human: Math.round(humanMonthlyCost * 12 * 1.1), ai: aiMonthlyCost * 12 },
  ];
  const totalSavings = projections.reduce((sum, p) => sum + (p.human - p.ai), 0);

  const pricingPlans = [
    {
      name: "Standard",
      price: "$0.50",
      period: "minute",
      description: "Perfect for growing businesses ready to embrace voice AI automation.",
      features: [
        { text: "Up to 10,000 minutes/month", included: true },
        { text: "40+ languages supported", included: true },
        { text: "Standard integrations", included: true },
        { text: "Email support (48h response)", included: true },
        { text: "Basic analytics dashboard", included: true },
        { text: "Custom voice models", included: false },
        { text: "Priority support", included: false },
      ],
      icon: Sparkles,
      ctaText: "Start Free Trial",
      ctaVariant: "default" as const,
    },
    {
      name: "Volume",
      price: "Custom",
      period: "contact us",
      description: "For scaling businesses with higher volume needs and custom requirements.",
      features: [
        { text: "Unlimited minutes", included: true },
        { text: "Volume-based discounts", included: true },
        { text: "Advanced integrations", included: true },
        { text: "Priority support (4h response)", included: true },
        { text: "Advanced analytics & insights", included: true },
        { text: "Custom voice models", included: true },
        { text: "Dedicated account manager", included: false },
      ],
      icon: TrendingUp,
      ctaText: "Get Custom Quote",
      ctaVariant: "gradient" as const,
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "Full-featured solution for large organizations with complex needs.",
      features: [
        { text: "Everything in Volume", included: true },
        { text: "Dedicated infrastructure", included: true },
        { text: "Custom SLAs (99.99% uptime)", included: true },
        { text: "24/7 premium support", included: true },
        { text: "On-premise deployment option", included: true },
        { text: "Security audit support", included: true },
        { text: "Dedicated account manager", included: true },
      ],
      icon: Shield,
      ctaText: "Contact Sales",
      ctaVariant: "outline" as const,
    },
  ];

  const costBreakdown = [
    { label: "Service & Support", value: 50, color: "#8b5cf6", amount: "$0.25" },
    { label: "Voice Generation", value: 24, color: "#06b6d4", amount: "$0.12" },
    { label: "Platform", value: 14, color: "#ec4899", amount: "$0.07" },
    { label: "AI Processing", value: 6, color: "#a855f7", amount: "$0.03" },
    { label: "Speech Recognition", value: 3, color: "#22d3ee", amount: "$0.015" },
    { label: "Voice Transport", value: 3, color: "#f472b6", amount: "$0.015" },
  ];

  const faqs = [
    {
      question: "How is usage calculated?",
      answer:
        "Usage is calculated per minute of conversation, rounded to the nearest second. You only pay for actual conversation time—setup and idle time are not charged.",
    },
    {
      question: "What's included in the base rate?",
      answer:
        "The base rate includes all AI processing, voice generation, speech recognition, platform access, and standard support. There are no hidden fees or surprise charges.",
    },
    {
      question: "Can I switch plans anytime?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Upgrades take effect immediately, while downgrades apply at your next billing cycle.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Yes! We offer a 14-day free trial with up to 1,000 minutes of usage. No credit card required to start—experience the full power of AskLena risk-free.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, ACH bank transfers, and wire transfers. Enterprise accounts can also set up custom billing arrangements.",
    },
    {
      question: "Do you offer volume discounts?",
      answer:
        "Absolutely. Our Volume and Enterprise plans include significant discounts based on usage. Contact our sales team for a custom quote tailored to your needs.",
    },
  ];

  const enterpriseFeatures = [
    {
      icon: Settings,
      title: "Custom Integrations",
      description: "Seamlessly connect with your existing tech stack and workflows.",
    },
    {
      icon: Shield,
      title: "Enterprise SLA",
      description: "99.99% uptime guarantee with dedicated monitoring and support.",
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Named account manager and 24/7 priority technical support.",
    },
    {
      icon: Zap,
      title: "Volume Pricing",
      description: "Custom pricing that scales with your business needs.",
    },
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* =====================================================
          HERO SECTION
          ===================================================== */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Gradient mesh background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-soft-cyan/5 via-soft-purple/5 to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-soft-cyan/8 rounded-full blur-[150px]" />
          <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-soft-purple/8 rounded-full blur-[120px]" />
          <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-soft-pink/5 rounded-full blur-[100px]" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Pricing That{" "}
              <span className="gradient-text-soft">Scales With You</span>
            </h1>
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Transparent, flexible pricing with no hidden fees. Pay only for what you use and scale effortlessly.
            </p>
          </ScrollReveal>

          {/* Premium Billing Toggle */}
          <ScrollReveal delay={100}>
            <div className="inline-flex items-center gap-1 p-1.5 bg-white/[0.03] rounded-full border border-white/10 backdrop-blur-sm">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  !isAnnual
                    ? "bg-gradient-to-r from-soft-cyan to-soft-purple text-white shadow-lg shadow-soft-cyan/20"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  isAnnual
                    ? "bg-gradient-to-r from-soft-cyan to-soft-purple text-white shadow-lg shadow-soft-cyan/20"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Annual
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold transition-all duration-300 ${
                    isAnnual
                      ? "bg-white/20 text-white"
                      : "bg-soft-cyan/20 text-soft-cyan animate-pulse"
                  }`}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          PRICING CARDS
          ===================================================== */}
      <section className="py-12 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 md:gap-4 lg:gap-8 items-stretch">
            {pricingPlans.map((plan, index) => (
              <ScrollReveal key={plan.name} delay={index * 100}>
                <PricingCard {...plan} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          VALUE PROPOSITION - Cost Comparison
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Voice AI{" "}
              <span className="gradient-text-soft">Makes Sense</span>
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              See how AskLena compares to traditional human support costs
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              <ComparisonBar
                label="Traditional Human Support"
                value={1.2}
                maxValue={1.5}
                color="pink"
                delay={0}
              />
              <ComparisonBar
                label="AskLena Voice AI"
                value={0.5}
                maxValue={1.5}
                color="cyan"
                delay={200}
              />

              <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-soft-cyan mb-1">58%</div>
                  <div className="text-xs text-foreground/50 uppercase tracking-wider">Cost Savings</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-soft-purple mb-1">24/7</div>
                  <div className="text-xs text-foreground/50 uppercase tracking-wider">Availability</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-soft-pink mb-1">0</div>
                  <div className="text-xs text-foreground/50 uppercase tracking-wider">Wait Time</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          COST BREAKDOWN - Donut Chart
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What's Included in{" "}
              <span className="gradient-text-soft">Your Price</span>
            </h2>
            <p className="text-foreground/60">
              Full transparency—see exactly where every cent goes
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Donut Chart */}
                <DonutChart
                  segments={costBreakdown}
                  hoveredSegment={hoveredSegment}
                  setHoveredSegment={setHoveredSegment}
                />

                {/* Legend */}
                <div className="space-y-4">
                  {costBreakdown.map((item, idx) => (
                    <div
                      key={item.label}
                      className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                        hoveredSegment === idx
                          ? "bg-white/10 border border-white/20"
                          : "bg-white/[0.02] border border-transparent hover:bg-white/5"
                      }`}
                      onMouseEnter={() => setHoveredSegment(idx)}
                      onMouseLeave={() => setHoveredSegment(null)}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-foreground/80">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-foreground/60">
                          {item.value}%
                        </span>
                        <span className="text-sm font-bold" style={{ color: item.color }}>
                          {item.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          ROI CALCULATOR
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-cyan/10 border border-soft-cyan/20 mb-6">
              <Calculator className="w-4 h-4 text-soft-cyan" />
              <span className="text-sm text-soft-cyan font-medium">Interactive Calculator</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Calculate Your{" "}
              <span className="gradient-text-soft">Savings</span>
            </h2>
            <p className="text-foreground/60">
              See the real impact of switching to AI-powered voice support
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Sliders */}
                <div>
                  <h3 className="text-lg font-semibold mb-8 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-soft-cyan" />
                    Your Current Setup
                  </h3>
                  <PremiumSlider
                    label="Monthly Call Minutes"
                    value={monthlyMinutes}
                    onChange={setMonthlyMinutes}
                    min={1000}
                    max={100000}
                    step={1000}
                    formatValue={(v) => v.toLocaleString()}
                    icon={Phone}
                  />
                  <PremiumSlider
                    label="Team Size"
                    value={teamSize}
                    onChange={setTeamSize}
                    min={1}
                    max={50}
                    formatValue={(v) => `${v} agents`}
                    icon={Users}
                  />
                  <PremiumSlider
                    label="Hourly Rate"
                    value={hourlyRate}
                    onChange={setHourlyRate}
                    min={10}
                    max={75}
                    formatValue={(v) => `$${v}/hr`}
                    icon={Clock}
                  />
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-lg font-semibold mb-8 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-soft-cyan" />
                    Your Potential Savings
                  </h3>

                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                      <div className="text-xs text-foreground/50 uppercase tracking-wider mb-1">
                        Current Annual Cost
                      </div>
                      <div className="text-2xl font-bold text-foreground/70">
                        <AnimatedCounter value={humanMonthlyCost * 12} prefix="$" />
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                      <div className="text-xs text-foreground/50 uppercase tracking-wider mb-1">
                        AskLena Annual Cost
                      </div>
                      <div className="text-2xl font-bold text-soft-cyan">
                        <AnimatedCounter value={aiMonthlyCost * 12} prefix="$" />
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-gradient-to-r from-soft-cyan/10 to-soft-purple/10 border border-soft-cyan/20">
                      <div className="text-xs text-soft-cyan uppercase tracking-wider mb-1">
                        Annual Savings
                      </div>
                      <div className="text-3xl font-bold gradient-text-soft">
                        <AnimatedCounter value={annualSavings} prefix="$" />
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-gradient-to-r from-soft-purple/10 to-soft-pink/10 border border-soft-purple/20">
                      <div className="text-xs text-soft-purple uppercase tracking-wider mb-1">
                        ROI
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-3xl font-bold text-soft-purple">
                          {roiPercent > 0 ? `${roiPercent}%` : "—"}
                        </div>
                        {roiPercent > 0 && (
                          <div className="flex-1">
                            <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-soft-purple/60 to-soft-purple rounded-full transition-all duration-500"
                                style={{ width: `${Math.min(roiPercent, 100)}%` }}
                              />
                            </div>
                          </div>
                        )}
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
          3-YEAR PROJECTION CHART
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              3-Year{" "}
              <span className="gradient-text-soft">Cost Projection</span>
            </h2>
            <p className="text-foreground/60">
              Watch your savings compound over time (including 5% annual salary increases)
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              <ProjectionChart projections={projections} />

              {/* Total Savings */}
              <div className="mt-10 pt-8 border-t border-white/10 text-center">
                <div className="text-sm text-foreground/50 mb-2 uppercase tracking-wider">
                  Cumulative 3-Year Savings
                </div>
                <div className="text-4xl md:text-5xl font-bold gradient-text-soft">
                  ${Math.max(0, Math.round(totalSavings)).toLocaleString()}
                </div>
                {totalSavings > 0 && (
                  <div className="text-sm text-foreground/50 mt-2">
                    Reinvest in growth, not support costs
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          ENTERPRISE SECTION
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built for{" "}
              <span className="gradient-text-soft">Enterprise</span>
            </h2>
            <p className="text-foreground/60">
              Advanced features and dedicated support for large organizations
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Premium gradient border */}
              <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-soft-purple/30 via-soft-cyan/20 to-soft-pink/30 blur-[1px]" />

              <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-3xl p-8 md:p-10 border border-white/10">
                <div className="grid md:grid-cols-2 gap-8">
                  {enterpriseFeatures.map((feature) => (
                    <div key={feature.title} className="flex gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-soft-purple/20 to-soft-cyan/10 flex items-center justify-center flex-shrink-0 border border-white/10">
                        <feature.icon className="w-6 h-6 text-soft-purple" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1.5">{feature.title}</h4>
                        <p className="text-foreground/60 text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-white/10 text-center">
                  <button className="bg-gradient-to-r from-soft-purple to-soft-cyan text-white px-8 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-soft-purple/25 transition-all duration-300 hover:-translate-y-0.5">
                    Contact Enterprise Sales
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          FAQ SECTION
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pricing{" "}
              <span className="gradient-text-soft">Questions</span>
            </h2>
            <p className="text-foreground/60">
              Everything you need to know about our pricing model
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-6 md:p-8 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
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
          CTA SECTION
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="relative rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-soft-cyan/10 via-soft-purple/10 to-soft-pink/10" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-soft-cyan/10 rounded-full blur-[100px]" />

              <div className="relative z-10 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Transform Your Support?
                </h2>
                <p className="text-foreground/60 mb-8 max-w-xl mx-auto">
                  Start your free trial today and experience the future of customer communication.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="bg-gradient-to-r from-soft-cyan to-soft-purple text-white px-8 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-soft-cyan/25 transition-all duration-300 hover:-translate-y-0.5">
                    Start Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="px-8 py-4 rounded-xl text-sm font-semibold border border-white/20 text-white hover:bg-white/5 transition-all duration-300">
                    Talk to Sales
                  </button>
                </div>
                <p className="text-xs text-foreground/40 mt-6">
                  No credit card required • 14-day free trial • 1,000 minutes included
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
