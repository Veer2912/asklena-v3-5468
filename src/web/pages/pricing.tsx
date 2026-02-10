import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Check, ArrowRight, Zap, Building2, Crown, Calculator, TrendingUp, Shield, Settings, Users, ChevronDown, DollarSign, Phone, Cpu, Mic, Server, Headphones } from "lucide-react";
import { useState, useEffect, useRef } from "react";

// Value stream animation data
const VALUE_STREAMS = Array.from({ length: 12 }, (_, i) => ({
  left: `${5 + i * 8}%`,
  delay: i * 0.3,
  duration: 3 + Math.random() * 2,
}));

// Animated cost breakdown bar
const AnimatedBar = ({ value, maxValue, color, delay }: { value: number; maxValue: number; color: string; delay: number }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setWidth((value / maxValue) * 100);
          }, delay);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, maxValue, delay]);

  return (
    <div ref={ref} className="h-3 rounded-full bg-white/5 overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
};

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

const PLANS = [
  {
    name: "Standard",
    icon: Zap,
    description: "Pay-as-you-go pricing for businesses of all sizes",
    pricePerMin: 0.50,
    popular: false,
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
    accentColor: "cyan",
    glowColor: "rgba(0, 240, 255, 0.5)",
    borderGradient: "from-cyan/60 via-cyan/20 to-cyan/60",
    cta: "Start Free Trial",
  },
  {
    name: "Volume",
    icon: Building2,
    description: "Custom pricing for high-volume deployments",
    pricePerMin: null,
    popular: true,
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
    accentColor: "purple",
    glowColor: "rgba(139, 92, 246, 0.5)",
    borderGradient: "from-purple/60 via-purple/20 to-purple/60",
    cta: "Contact Sales",
  },
  {
    name: "Enterprise",
    icon: Crown,
    description: "Tailored solutions for large-scale operations",
    pricePerMin: null,
    popular: false,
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
    accentColor: "pink",
    glowColor: "rgba(236, 72, 153, 0.5)",
    borderGradient: "from-pink/60 via-pink/20 to-pink/60",
    cta: "Contact Sales",
  },
];

const COST_BREAKDOWN = [
  { name: "Voice Transport", cost: 0.015, icon: Phone, color: "bg-cyan" },
  { name: "Speech Recognition", cost: 0.015, icon: Mic, color: "bg-blue-500" },
  { name: "AI Processing", cost: 0.03, icon: Cpu, color: "bg-purple" },
  { name: "Platform", cost: 0.07, icon: Server, color: "bg-indigo-500" },
  { name: "Voice Generation", cost: 0.12, icon: Mic, color: "bg-pink" },
  { name: "Service & Support", cost: 0.25, icon: Headphones, color: "bg-orange-500" },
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
  <div className="glass-card rounded-xl overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan/50"
      aria-expanded={isOpen}
    >
      <span className="font-medium text-foreground pr-4">{question}</span>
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
      <div className="px-6 pb-5 text-foreground/60 leading-relaxed">
        {answer}
      </div>
    </div>
  </div>
);

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  
  // ROI Calculator state
  const [monthlyMinutes, setMonthlyMinutes] = useState(10000);
  const [currentAgents, setCurrentAgents] = useState(10);
  const [agentHourlyCost, setAgentHourlyCost] = useState(25);

  // ROI calculations
  const humanMonthlyCost = currentAgents * agentHourlyCost * 160; // 160 hours/month
  const aiMonthlyCost = monthlyMinutes * 0.50;
  const monthlySavings = humanMonthlyCost - aiMonthlyCost;
  const savingsPercentage = humanMonthlyCost > 0 ? Math.round((monthlySavings / humanMonthlyCost) * 100) : 0;

  // 3-year projection data
  const projectionYears = [1, 2, 3];
  const humanCostProjection = projectionYears.map(year => humanMonthlyCost * 12 * year * (1 + 0.05 * (year - 1))); // 5% annual increase
  const aiCostProjection = projectionYears.map(year => aiMonthlyCost * 12 * year);

  return (
    <div className="min-h-screen bg-void page-transition-enter">
      <Navigation />
      
      <main id="main-content">
        {/* Hero Section with Value Streams */}
        <section className="relative pt-32 pb-24 overflow-hidden" aria-label="Pricing hero">
          {/* Animated value stream lines */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {VALUE_STREAMS.map((stream, i) => (
              <div
                key={i}
                className="absolute top-0 w-px h-full"
                style={{ left: stream.left }}
              >
                <div
                  className="w-full h-32 bg-gradient-to-b from-cyan/0 via-cyan/40 to-cyan/0 animate-value-stream will-change-transform"
                  style={{
                    animationDelay: `${stream.delay}s`,
                    animationDuration: `${stream.duration}s`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Background orbs */}
          <div className="absolute top-40 left-1/4 w-96 h-96 bg-cyan/10 rounded-full blur-3xl animate-float-slow will-change-transform" aria-hidden="true" />
          <div className="absolute top-60 right-1/4 w-80 h-80 bg-purple/10 rounded-full blur-3xl animate-float-medium will-change-transform" aria-hidden="true" />
          <div className="absolute bottom-20 left-1/2 w-64 h-64 bg-pink/10 rounded-full blur-3xl animate-float-fast will-change-transform" aria-hidden="true" />

          <div className="relative max-w-7xl mx-auto px-6 text-center">
            {/* Dollar sign floating animation */}
            <div className="absolute top-10 left-[15%] text-cyan/20 animate-float-slow">
              <DollarSign className="w-8 h-8" />
            </div>
            <div className="absolute top-20 right-[20%] text-purple/20 animate-float-medium" style={{ animationDelay: "1s" }}>
              <DollarSign className="w-6 h-6" />
            </div>
            <div className="absolute top-40 left-[25%] text-pink/20 animate-float-fast" style={{ animationDelay: "0.5s" }}>
              <DollarSign className="w-5 h-5" />
            </div>

            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan/20 to-purple/20 text-cyan border border-cyan/30 mb-6 animate-pulse-glow">
              TRANSPARENT PRICING
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Transparent</span>, Value-Based
              <br />
              <span className="text-foreground">Pricing</span>
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-12">
              Pay only for what you use. No setup fees, no hidden costs. 
              <br className="hidden md:block" />
              Flexible solutions that scale with your business.
            </p>

            {/* Futuristic Billing Toggle */}
            <div className="inline-flex items-center gap-2 p-1.5 glass rounded-full relative">
              {/* Sliding indicator */}
              <div
                className={`absolute top-1.5 bottom-1.5 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-cyan to-cyan/80 transition-all duration-500 ease-out ${
                  isAnnual ? "left-[calc(50%+2px)]" : "left-1.5"
                }`}
                style={{
                  boxShadow: "0 0 20px rgba(0, 240, 255, 0.4)",
                }}
              />
              
              <button
                onClick={() => setIsAnnual(false)}
                className={`relative z-10 px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  !isAnnual ? "text-void" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              
              <button
                onClick={() => setIsAnnual(true)}
                className={`relative z-10 px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  isAnnual ? "text-void" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Annual
              </button>
            </div>
            
            {/* Animated savings badge */}
            <div
              className={`inline-flex items-center gap-2 ml-4 px-4 py-2 rounded-full text-sm font-bold transition-all duration-500 ${
                isAnnual 
                  ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-emerald-400 border border-emerald-500/30 scale-100 opacity-100" 
                  : "bg-white/5 text-foreground/40 scale-95 opacity-60"
              }`}
              style={{
                boxShadow: isAnnual ? "0 0 30px rgba(16, 185, 129, 0.3)" : "none",
              }}
            >
              <span className={`inline-block transition-transform duration-500 ${isAnnual ? "animate-bounce" : ""}`}>
                💰
              </span>
              Save 20% Annually
            </div>
          </div>
        </section>

        {/* Pricing Cards with Holographic Effects */}
        <section className="py-12 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {PLANS.map((plan, index) => (
                <div
                  key={index}
                  className={`relative group ${
                    plan.popular ? "md:-mt-4 md:mb-4 z-10" : ""
                  }`}
                >
                  {/* Holographic border effect */}
                  <div
                    className={`absolute -inset-[1px] rounded-3xl bg-gradient-to-b ${plan.borderGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`}
                  />
                  <div
                    className={`absolute -inset-[1px] rounded-3xl bg-gradient-to-b ${plan.borderGradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                  />

                  {/* Popular badge with animated crown */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                      <div className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-purple via-purple/90 to-pink text-white text-sm font-bold shadow-lg">
                        <Crown className="w-4 h-4 animate-pulse" />
                        <span>MOST POPULAR</span>
                        <Crown className="w-4 h-4 animate-pulse" />
                      </div>
                    </div>
                  )}

                  <div
                    className={`relative glass-card h-full flex flex-col rounded-3xl overflow-hidden ${
                      plan.popular ? "pt-12" : "pt-8"
                    } pb-8 px-8`}
                  >
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden`}
                        style={{
                          background: `linear-gradient(135deg, ${plan.glowColor} 0%, transparent 100%)`,
                        }}
                      >
                        <div className="absolute inset-0 holographic-shimmer" />
                        <plan.icon className={`w-7 h-7 text-${plan.accentColor} relative z-10`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                      </div>
                    </div>

                    <p className="text-foreground/50 text-sm mb-6 min-h-[40px]">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mb-8">
                      {plan.pricePerMin ? (
                        <>
                          <div className="flex items-baseline gap-1">
                            <span className="text-5xl font-bold gradient-text">
                              ${plan.pricePerMin.toFixed(2)}
                            </span>
                            <span className="text-foreground/50 text-lg">/min</span>
                          </div>
                          <p className="text-sm text-foreground/40 mt-2">
                            {isAnnual ? "Annual commitment pricing" : "Pay-as-you-go"}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="text-4xl font-bold text-foreground">Custom</div>
                          <p className="text-sm text-foreground/40 mt-2">
                            Contact us for pricing
                          </p>
                        </>
                      )}
                    </div>

                    {/* Features with animated checkmarks */}
                    <ul className="space-y-3 mb-8 flex-grow">
                      {plan.features.map((feature, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-3 text-sm ${
                            feature.included ? "text-foreground/70" : "text-foreground/30"
                          }`}
                        >
                          <div
                            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                              feature.included
                                ? `bg-${plan.accentColor}/20 text-${plan.accentColor}`
                                : "bg-white/5"
                            }`}
                          >
                            <Check className={`w-3 h-3 ${feature.included ? "" : "opacity-30"}`} />
                          </div>
                          {feature.text}
                        </li>
                      ))}
                    </ul>

                    {/* CTA with unique glow per tier */}
                    <button
                      className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group/btn ${
                        plan.popular
                          ? "bg-gradient-to-r from-purple to-pink text-white"
                          : "glass border border-white/10 hover:border-white/20"
                      }`}
                      style={{
                        boxShadow: plan.popular
                          ? `0 0 30px ${plan.glowColor}`
                          : undefined,
                      }}
                    >
                      <span className="relative z-10">{plan.cta}</span>
                      <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                      {!plan.popular && (
                        <div
                          className={`absolute inset-0 bg-gradient-to-r from-${plan.accentColor}/10 to-${plan.accentColor}/5 opacity-0 group-hover/btn:opacity-100 transition-opacity`}
                        />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cost Breakdown Visualization */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
          
          <div className="relative max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
                COST TRANSPARENCY
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Goes Into <span className="gradient-text">$0.50/min</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                A complete breakdown of our pricing components
              </p>
            </div>

            <div className="glass-card rounded-3xl p-8 md:p-12">
              {/* Stacked bar visualization */}
              <div className="mb-12">
                <div className="h-16 rounded-2xl overflow-hidden flex relative">
                  {COST_BREAKDOWN.map((item, index) => {
                    const percentage = (item.cost / 0.50) * 100;
                    return (
                      <div
                        key={index}
                        className={`${item.color} h-full relative group cursor-pointer transition-all duration-300 hover:brightness-110`}
                        style={{ width: `${percentage}%` }}
                      >
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          <div className="glass-strong rounded-lg px-3 py-2 text-center whitespace-nowrap">
                            <div className="text-xs text-foreground/60">{item.name}</div>
                            <div className="text-sm font-bold">${item.cost.toFixed(3)}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Component breakdown list */}
              <div className="grid md:grid-cols-2 gap-4">
                {COST_BREAKDOWN.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                  >
                    <div className={`w-12 h-12 rounded-xl ${item.color}/20 flex items-center justify-center`}>
                      <item.icon className={`w-6 h-6 ${item.color.replace('bg-', 'text-')}`} />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{item.name}</span>
                        <span className="font-mono text-cyan">${item.cost.toFixed(3)}</span>
                      </div>
                      <AnimatedBar
                        value={item.cost}
                        maxValue={0.25}
                        color={item.color}
                        delay={index * 100}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
                <span className="text-foreground/60">Total per minute</span>
                <span className="text-3xl font-bold gradient-text">$0.50</span>
              </div>
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <section className="py-24 relative">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink/10 rounded-full blur-3xl" />

          <div className="relative max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple/20 text-purple border border-purple/30 mb-6">
                ROI CALCULATOR
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Calculate Your <span className="gradient-text">Savings</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                See how much you can save by switching to AskLena Voice AI
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="glass-card rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-purple" />
                  </div>
                  <h3 className="text-xl font-bold">Your Current Setup</h3>
                </div>

                <div className="space-y-8">
                  {/* Monthly Minutes */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm text-foreground/70">Monthly Call Minutes</label>
                      <span className="font-mono text-cyan">{monthlyMinutes.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="1000"
                      max="100000"
                      step="1000"
                      value={monthlyMinutes}
                      onChange={(e) => setMonthlyMinutes(Number(e.target.value))}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-cyan"
                    />
                    <div className="flex justify-between text-xs text-foreground/40 mt-1">
                      <span>1K</span>
                      <span>100K</span>
                    </div>
                  </div>

                  {/* Current Agents */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm text-foreground/70">Current Support Agents</label>
                      <span className="font-mono text-cyan">{currentAgents}</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="50"
                      value={currentAgents}
                      onChange={(e) => setCurrentAgents(Number(e.target.value))}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-cyan"
                    />
                    <div className="flex justify-between text-xs text-foreground/40 mt-1">
                      <span>1</span>
                      <span>50</span>
                    </div>
                  </div>

                  {/* Agent Hourly Cost */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm text-foreground/70">Agent Hourly Cost ($)</label>
                      <span className="font-mono text-cyan">${agentHourlyCost}</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="75"
                      value={agentHourlyCost}
                      onChange={(e) => setAgentHourlyCost(Number(e.target.value))}
                      className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-cyan"
                    />
                    <div className="flex justify-between text-xs text-foreground/40 mt-1">
                      <span>$15</span>
                      <span>$75</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan/20 rounded-full blur-3xl" />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-cyan/20 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-cyan" />
                    </div>
                    <h3 className="text-xl font-bold">Your Projected Savings</h3>
                  </div>

                  {/* Cost Comparison Bars */}
                  <div className="space-y-6 mb-8">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-foreground/70">Human Team Cost</span>
                        <span className="font-mono text-red-400">
                          <AnimatedValue value={humanMonthlyCost} prefix="$" suffix="/mo" />
                        </span>
                      </div>
                      <div className="h-4 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-red-500/80 to-red-400/80 transition-all duration-700"
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-foreground/70">AskLena AI Cost</span>
                        <span className="font-mono text-cyan">
                          <AnimatedValue value={aiMonthlyCost} prefix="$" suffix="/mo" />
                        </span>
                      </div>
                      <div className="h-4 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan to-cyan/80 transition-all duration-700"
                          style={{
                            width: `${Math.min((aiMonthlyCost / humanMonthlyCost) * 100, 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Savings Display */}
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan/10 border border-emerald-500/20">
                    <div className="text-center">
                      <p className="text-sm text-foreground/60 mb-2">Monthly Savings</p>
                      <div className="text-4xl md:text-5xl font-bold text-emerald-400 mb-2">
                        <AnimatedValue value={Math.max(monthlySavings, 0)} prefix="$" />
                      </div>
                      <p className="text-sm text-emerald-400/80">
                        That's <span className="font-bold">{Math.max(savingsPercentage, 0)}%</span> reduction in costs
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-foreground/40 text-center mt-4">
                    *Based on average agent utilization and productivity metrics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Year Savings Projection */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />

          <div className="relative max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-pink/20 text-pink border border-pink/30 mb-6">
                LONG-TERM VALUE
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                3-Year <span className="gradient-text">Cost Projection</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                See the compounding savings over time
              </p>
            </div>

            <div className="glass-card rounded-3xl p-8 md:p-12">
              {/* Chart visualization */}
              <div className="flex items-end justify-center gap-4 md:gap-8 mb-8 h-64">
                {projectionYears.map((year, index) => {
                  const humanHeight = (humanCostProjection[index] / Math.max(...humanCostProjection)) * 100;
                  const aiHeight = (aiCostProjection[index] / Math.max(...humanCostProjection)) * 100;
                  
                  return (
                    <div key={year} className="flex flex-col items-center gap-4 flex-1 max-w-[150px]">
                      <div className="flex items-end gap-2 h-48 w-full">
                        {/* Human cost bar */}
                        <div className="flex-1 flex flex-col items-center">
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-red-500/60 to-red-400/60 relative group transition-all duration-700 min-h-[20px]"
                            style={{ height: `${humanHeight}%` }}
                          >
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="glass px-2 py-1 rounded text-xs whitespace-nowrap">
                                ${Math.round(humanCostProjection[index]).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* AI cost bar */}
                        <div className="flex-1 flex flex-col items-center">
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-cyan/60 to-cyan/40 relative group transition-all duration-700 min-h-[20px]"
                            style={{ height: `${aiHeight}%` }}
                          >
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="glass px-2 py-1 rounded text-xs whitespace-nowrap">
                                ${Math.round(aiCostProjection[index]).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <span className="text-foreground/60 text-sm font-medium">Year {year}</span>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-8 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-500/60" />
                  <span className="text-sm text-foreground/60">Human Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-cyan/60" />
                  <span className="text-sm text-foreground/60">AskLena AI</span>
                </div>
              </div>

              {/* Total savings */}
              <div className="p-6 rounded-2xl bg-white/5 text-center">
                <p className="text-foreground/60 mb-2">Total 3-Year Savings</p>
                <div className="text-4xl font-bold gradient-text">
                  ${Math.round(
                    humanCostProjection.reduce((a, b) => a + b, 0) - 
                    aiCostProjection.reduce((a, b) => a + b, 0)
                  ).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Section */}
        <section className="py-24 relative">
          <div className="max-w-6xl mx-auto px-6">
            <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
              {/* Background decorations */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple/20 to-pink/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-br from-cyan/20 to-purple/20 rounded-full blur-3xl" />

              <div className="relative">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple/20 to-pink/20 border border-purple/30 mb-6">
                    <Crown className="w-4 h-4 text-purple" />
                    <span className="text-sm font-semibold text-purple">ENTERPRISE</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Built for <span className="gradient-text">Scale</span>
                  </h2>
                  <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                    Enterprise-grade features for organizations with complex requirements
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {ENTERPRISE_FEATURES.map((feature, index) => (
                    <div
                      key={index}
                      className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple/20 to-pink/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <feature.icon className="w-7 h-7 text-purple group-hover:text-pink transition-colors" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                          <p className="text-foreground/60 text-sm">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 text-center">
                  <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple to-pink text-white font-semibold hover:shadow-lg hover:shadow-purple/30 transition-all">
                    <span>Talk to Enterprise Sales</span>
                    <ArrowRight className="w-4 h-4" />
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
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
                PRICING FAQ
              </span>
              <h2 id="pricing-faq-heading" className="text-3xl md:text-4xl font-bold mb-4">
                Common <span className="gradient-text">Questions</span>
              </h2>
              <p className="text-foreground/60 text-lg">
                Everything you need to know about our pricing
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

        {/* CTA Section with Animated Gradient */}
        <section className="py-24 relative overflow-hidden" aria-label="Call to action">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan/10 via-purple/10 to-pink/10 animate-gradient-shift" aria-hidden="true" />
              
              {/* Floating particles */}
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-cyan/30 particle will-change-transform"
                  style={{
                    left: `${10 + i * 12}%`,
                    top: `${20 + (i % 3) * 25}%`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                  aria-hidden="true"
                />
              ))}
              
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to <span className="gradient-text">Get Started</span>?
                </h2>
                <p className="text-foreground/60 text-lg mb-8 max-w-2xl mx-auto">
                  Start your 14-day free trial today. No credit card required.
                  <br />
                  500 minutes included to test the platform.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button className="px-8 py-4 rounded-full glass border border-white/10 text-base font-semibold hover:border-cyan/30 transition-all flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
                    <span>Schedule a Demo</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Custom styles for value stream animation and slider */}
      <style>{`
        @keyframes value-stream {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        
        .animate-value-stream {
          animation: value-stream linear infinite;
        }
        
        .slider-cyan::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #00f0ff 0%, #00c4cc 100%);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
          transition: all 0.2s ease;
        }
        
        .slider-cyan::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(0, 240, 255, 0.7);
        }
        
        .slider-cyan::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #00f0ff 0%, #00c4cc 100%);
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Pricing;
