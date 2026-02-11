import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Check,
  ArrowRight,
  Star,
  ChevronDown,
  Shield,
  Zap,
  Users,
  Settings,
} from "lucide-react";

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

// Pricing card component
const PricingCard = ({
  name,
  price,
  description,
  features,
  featured = false,
  ctaText = "Get Started",
  priceSubtext = "per minute",
}: {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
  ctaText?: string;
  priceSubtext?: string;
}) => (
  <div
    className={`relative rounded-2xl p-6 md:p-8 h-full transition-all duration-300 ${
      featured
        ? "bg-gradient-to-b from-soft-cyan/10 to-transparent border-2 border-soft-cyan/30 shadow-lg shadow-soft-cyan/10 -translate-y-2 md:-translate-y-4"
        : "glass-card-soft"
    }`}
  >
    {featured && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-soft-cyan text-serene-dark text-xs font-semibold">
          <Star className="w-3.5 h-3.5 fill-current" />
          Popular
        </div>
      </div>
    )}

    <div className="mb-6">
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-foreground/60 text-sm leading-relaxed">{description}</p>
    </div>

    <div className="mb-8">
      <div className="flex items-baseline gap-1">
        <span className={`text-4xl md:text-5xl font-bold ${featured ? 'text-soft-cyan' : 'gradient-text-soft'}`}>
          {price}
        </span>
        <span className="text-foreground/50 text-sm">/{priceSubtext}</span>
      </div>
    </div>

    <ul className="space-y-3 mb-8">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
            featured ? 'bg-soft-cyan/20' : 'bg-white/10'
          }`}>
            <Check className={`w-3 h-3 ${featured ? 'text-soft-cyan' : 'text-soft-cyan'}`} />
          </div>
          <span className="text-sm text-foreground/70">{feature}</span>
        </li>
      ))}
    </ul>

    <button
      className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
        featured
          ? "bg-soft-cyan text-serene-dark hover:shadow-lg hover:shadow-soft-cyan/25 hover:-translate-y-0.5"
          : "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-soft-cyan/30"
      }`}
    >
      {ctaText}
    </button>
  </div>
);

// Cost breakdown item with bar
const CostBreakdownItem = ({
  label,
  amount,
  percentage,
  color,
}: {
  label: string;
  amount: string;
  percentage: number;
  color: string;
}) => (
  <div className="flex items-center gap-4 py-3 border-b border-white/5 last:border-b-0">
    <div className="flex-1 min-w-0">
      <span className="text-sm text-foreground/80">{label}</span>
    </div>
    <div className="w-32 md:w-48">
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
    <div className="w-16 text-right">
      <span className="text-sm font-medium text-foreground/70">{amount}</span>
    </div>
  </div>
);

// FAQ item
const PricingFAQ = ({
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
      <ChevronDown
        className={`w-5 h-5 text-foreground/40 transition-transform duration-300 flex-shrink-0 ${
          isOpen ? "rotate-180" : ""
        }`}
      />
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

// Enterprise feature
const EnterpriseFeature = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) => (
  <div className="flex gap-4">
    <div className="w-10 h-10 rounded-xl bg-soft-purple/15 flex items-center justify-center flex-shrink-0 border border-soft-purple/20">
      <Icon className="w-5 h-5 text-soft-purple" />
    </div>
    <div>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-foreground/60 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

// Custom slider component
const CustomSlider = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "",
  formatValue,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  formatValue?: (value: number) => string;
}) => {
  const percentage = ((value - min) / (max - min)) * 100;
  const displayValue = formatValue ? formatValue(value) : `${value}${unit}`;

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm text-foreground/70">{label}</label>
        <span className="text-sm font-semibold text-soft-cyan">{displayValue}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-soft"
          style={{
            background: `linear-gradient(to right, rgba(34, 211, 238, 0.5) 0%, rgba(34, 211, 238, 0.5) ${percentage}%, rgba(255,255,255,0.1) ${percentage}%, rgba(255,255,255,0.1) 100%)`,
          }}
        />
      </div>
    </div>
  );
};

// 3-Year projection bar
const ProjectionBar = ({
  year,
  humanCost,
  aiCost,
  maxCost,
  delay,
}: {
  year: string;
  humanCost: number;
  aiCost: number;
  maxCost: number;
  delay: number;
}) => {
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimate(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  const humanPercentage = (humanCost / maxCost) * 100;
  const aiPercentage = (aiCost / maxCost) * 100;

  return (
    <div ref={ref} className="mb-6 last:mb-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground/80">{year}</span>
        <div className="flex items-center gap-4 text-xs">
          <span className="text-foreground/50">
            Human: <span className="text-soft-pink font-medium">${humanCost.toLocaleString()}</span>
          </span>
          <span className="text-foreground/50">
            AI: <span className="text-soft-cyan font-medium">${aiCost.toLocaleString()}</span>
          </span>
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-soft-pink/60 to-soft-pink rounded-full transition-all duration-1000 ease-out"
            style={{ width: animate ? `${humanPercentage}%` : '0%' }}
          />
        </div>
        <div className="h-3 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-soft-cyan/60 to-soft-cyan rounded-full transition-all duration-1000 ease-out"
            style={{ width: animate ? `${aiPercentage}%` : '0%' }}
          />
        </div>
      </div>
    </div>
  );
};

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  // ROI Calculator state
  const [monthlyMinutes, setMonthlyMinutes] = useState(10000);
  const [currentAgents, setCurrentAgents] = useState(5);
  const [agentHourlyCost, setAgentHourlyCost] = useState(25);

  // Calculate costs
  const humanMonthlyCost = currentAgents * agentHourlyCost * 160; // 160 hours/month
  const aiMonthlyCost = monthlyMinutes * 0.5;
  const monthlySavings = Math.max(0, humanMonthlyCost - aiMonthlyCost);
  const savingsPercent = humanMonthlyCost > 0 ? Math.round((monthlySavings / humanMonthlyCost) * 100) : 0;
  const roiPercent = aiMonthlyCost > 0 ? Math.round(((humanMonthlyCost - aiMonthlyCost) / aiMonthlyCost) * 100) : 0;

  // 3-year projections
  const projections = [
    { year: "Year 1", humanCost: humanMonthlyCost * 12, aiCost: aiMonthlyCost * 12 },
    { year: "Year 2", humanCost: humanMonthlyCost * 12 * 1.05, aiCost: aiMonthlyCost * 12 }, // 5% salary increase
    { year: "Year 3", humanCost: humanMonthlyCost * 12 * 1.1, aiCost: aiMonthlyCost * 12 }, // 10% salary increase
  ];
  const maxProjectionCost = Math.max(...projections.map(p => Math.max(p.humanCost, p.aiCost)));
  const totalThreeYearSavings = projections.reduce((sum, p) => sum + (p.humanCost - p.aiCost), 0);

  const pricingPlans = [
    {
      name: "Standard",
      price: "$0.50",
      description: "Perfect for growing businesses starting with voice AI.",
      features: [
        "Up to 10,000 minutes/month",
        "40+ languages supported",
        "Standard integrations",
        "Email support",
        "Basic analytics dashboard",
      ],
    },
    {
      name: "Volume",
      price: "Custom",
      description: "For businesses with higher volume needs and custom requirements.",
      features: [
        "Unlimited minutes",
        "Volume discounts",
        "Advanced integrations",
        "Priority support",
        "Advanced analytics",
        "Custom voice models",
      ],
      featured: true,
      priceSubtext: "contact us",
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Full-featured solution for large organizations with complex needs.",
      features: [
        "Everything in Volume",
        "Dedicated infrastructure",
        "Custom SLAs",
        "24/7 premium support",
        "On-premise deployment option",
        "Security audit support",
      ],
      priceSubtext: "contact us",
      ctaText: "Contact Sales",
    },
  ];

  const costBreakdown = [
    { label: "Service & Support", amount: "$0.25", percentage: 50, color: "bg-soft-purple" },
    { label: "Voice Generation", amount: "$0.12", percentage: 24, color: "bg-soft-cyan" },
    { label: "Platform", amount: "$0.07", percentage: 14, color: "bg-soft-pink" },
    { label: "AI Processing", amount: "$0.03", percentage: 6, color: "bg-soft-purple/60" },
    { label: "Speech Recognition", amount: "$0.015", percentage: 3, color: "bg-soft-cyan/60" },
    { label: "Voice Transport", amount: "$0.015", percentage: 3, color: "bg-soft-pink/60" },
  ];

  const faqs = [
    {
      question: "How is usage calculated?",
      answer:
        "Usage is calculated per minute of conversation. Partial minutes are rounded up to the nearest second. You only pay for actual conversation time.",
    },
    {
      question: "What's included in the base rate?",
      answer:
        "The base rate includes all AI processing, voice generation, speech recognition, and platform access. There are no hidden fees.",
    },
    {
      question: "Can I change plans anytime?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.",
    },
    {
      question: "Is there a free trial?",
      answer:
        "Yes, we offer a 14-day free trial with up to 1,000 minutes of usage. No credit card required to start.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, ACH bank transfers, and wire transfers for enterprise accounts.",
    },
  ];

  const enterpriseFeatures = [
    {
      icon: Settings,
      title: "Bespoke Development",
      description: "Custom AI models trained specifically for your business needs.",
    },
    {
      icon: Zap,
      title: "Continuous Tuning",
      description: "Ongoing optimization to improve performance over time.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Advanced security features and compliance certifications.",
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Named account manager and 24/7 technical support.",
    },
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Soft gradient background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-soft-cyan/5 via-soft-purple/5 to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-soft-cyan/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Simple,{" "}
              <span className="gradient-text-soft">Transparent Pricing</span>
            </h1>
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Flexible solutions that scale with your business. No hidden fees, no surprises.
            </p>
          </ScrollReveal>

          {/* Billing Toggle */}
          <ScrollReveal delay={100}>
            <div className="inline-flex items-center gap-3 p-1 bg-white/5 rounded-full border border-white/10">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  !isAnnual
                    ? "bg-soft-cyan text-serene-dark"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  isAnnual
                    ? "bg-soft-cyan text-serene-dark"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Annual
                <span className={`text-xs px-2 py-0.5 rounded-full transition-all duration-300 ${
                  isAnnual ? "bg-serene-dark/20 text-serene-dark" : "bg-soft-cyan/20 text-soft-cyan"
                }`}>
                  Save 20%
                </span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {pricingPlans.map((plan, index) => (
              <ScrollReveal key={plan.name} delay={index * 100}>
                <PricingCard {...plan} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Breakdown */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cost Breakdown
            </h2>
            <p className="text-foreground/60">
              See exactly where your money goes with our transparent pricing model
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-6 md:p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <span className="text-foreground/70">Component</span>
                <span className="text-foreground/70 text-sm">Cost per minute</span>
              </div>
              {costBreakdown.map((item) => (
                <CostBreakdownItem key={item.label} {...item} />
              ))}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-soft-cyan text-lg">$0.50</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Calculate Your Savings
            </h2>
            <p className="text-foreground/60">
              See how much you could save by switching to AskLena
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-6 md:p-10">
              <div className="grid md:grid-cols-1 gap-0">
                <CustomSlider
                  label="Monthly Call Minutes"
                  value={monthlyMinutes}
                  onChange={setMonthlyMinutes}
                  min={1000}
                  max={100000}
                  step={1000}
                  formatValue={(v) => v.toLocaleString()}
                />
                <CustomSlider
                  label="Current Agents"
                  value={currentAgents}
                  onChange={setCurrentAgents}
                  min={1}
                  max={50}
                />
                <CustomSlider
                  label="Agent Hourly Cost"
                  value={agentHourlyCost}
                  onChange={setAgentHourlyCost}
                  min={10}
                  max={75}
                  unit=""
                  formatValue={(v) => `$${v}`}
                />
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="text-center p-4 rounded-xl bg-white/5">
                  <div className="text-xs text-foreground/50 mb-1 uppercase tracking-wider">Current Cost</div>
                  <div className="text-xl md:text-2xl font-bold text-foreground/70">
                    ${humanMonthlyCost.toLocaleString()}
                  </div>
                </div>
                <div className="text-center p-4 rounded-xl bg-white/5">
                  <div className="text-xs text-foreground/50 mb-1 uppercase tracking-wider">AI Cost</div>
                  <div className="text-xl md:text-2xl font-bold text-soft-cyan">
                    ${aiMonthlyCost.toLocaleString()}
                  </div>
                </div>
                <div className="text-center p-4 rounded-xl bg-soft-cyan/10 border border-soft-cyan/20">
                  <div className="text-xs text-soft-cyan/70 mb-1 uppercase tracking-wider">Monthly Savings</div>
                  <div className="text-xl md:text-2xl font-bold text-soft-cyan">
                    ${monthlySavings.toLocaleString()}
                  </div>
                </div>
                <div className="text-center p-4 rounded-xl bg-soft-purple/10 border border-soft-purple/20">
                  <div className="text-xs text-soft-purple/70 mb-1 uppercase tracking-wider">ROI</div>
                  <div className="text-xl md:text-2xl font-bold text-soft-purple">
                    {roiPercent > 0 ? `${roiPercent}%` : "—"}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3-Year Projection */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              3-Year Cost Projection
            </h2>
            <p className="text-foreground/60">
              Compare long-term costs: human team vs AI solution
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-6 md:p-8">
              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-soft-pink" />
                  <span className="text-sm text-foreground/60">Human Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-soft-cyan" />
                  <span className="text-sm text-foreground/60">AskLena AI</span>
                </div>
              </div>

              {/* Projection Bars */}
              {projections.map((projection, index) => (
                <ProjectionBar
                  key={projection.year}
                  year={projection.year}
                  humanCost={Math.round(projection.humanCost)}
                  aiCost={Math.round(projection.aiCost)}
                  maxCost={maxProjectionCost}
                  delay={index * 200}
                />
              ))}

              {/* Total Savings */}
              <div className="mt-8 pt-6 border-t border-white/10 text-center">
                <div className="text-sm text-foreground/50 mb-2">Total 3-Year Savings</div>
                <div className="text-3xl md:text-4xl font-bold text-soft-cyan">
                  ${Math.max(0, Math.round(totalThreeYearSavings)).toLocaleString()}
                </div>
                {savingsPercent > 0 && (
                  <div className="text-sm text-foreground/50 mt-1">
                    {savingsPercent}% reduction in operational costs
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Enterprise Solutions
            </h2>
            <p className="text-foreground/60">
              Built for scale with advanced features for large organizations
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8">
                {enterpriseFeatures.map((feature) => (
                  <EnterpriseFeature key={feature.title} {...feature} />
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-white/10 text-center">
                <button className="bg-soft-cyan text-serene-dark px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-soft-cyan/25 transition-all duration-300 hover:-translate-y-0.5">
                  Contact Sales
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pricing Questions
            </h2>
            <p className="text-foreground/60">
              Find answers to common pricing questions
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-6 md:p-8">
              {faqs.map((faq, index) => (
                <PricingFAQ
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
            <div className="glass-card-soft rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              {/* Soft glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-soft-cyan/10 rounded-full blur-[80px]" />
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-foreground/60 mb-8 max-w-xl mx-auto">
                  Start your free trial today. No credit card required.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="bg-soft-cyan text-serene-dark px-8 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-soft-cyan/25 transition-all duration-300 hover:-translate-y-0.5">
                    Start Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="btn-secondary px-8 py-3.5 rounded-full text-sm font-semibold">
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
