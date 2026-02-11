import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Check,
  ArrowRight,
  Star,
  Calculator,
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
    className={`glass-card-soft rounded-2xl p-6 md:p-8 h-full relative ${
      featured ? "ring-2 ring-soft-cyan/30" : ""
    }`}
  >
    {featured && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-soft-cyan/20 border border-soft-cyan/30">
          <Star className="w-3 h-3 text-soft-cyan" />
          <span className="text-xs font-semibold text-soft-cyan">Recommended</span>
        </div>
      </div>
    )}

    <div className="mb-6">
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-foreground/60 text-sm">{description}</p>
    </div>

    <div className="mb-6">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-bold gradient-text-soft">{price}</span>
        <span className="text-foreground/50 text-sm">{priceSubtext}</span>
      </div>
    </div>

    <ul className="space-y-3 mb-8">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <Check className="w-5 h-5 text-soft-cyan flex-shrink-0 mt-0.5" />
          <span className="text-sm text-foreground/70">{feature}</span>
        </li>
      ))}
    </ul>

    <button
      className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
        featured
          ? "btn-primary"
          : "bg-white/5 border border-white/10 hover:bg-white/10"
      }`}
    >
      {ctaText}
    </button>
  </div>
);

// Cost breakdown item
const CostBreakdownItem = ({
  label,
  amount,
  percentage,
}: {
  label: string;
  amount: string;
  percentage: number;
}) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-2">
      <span className="text-sm text-foreground/70">{label}</span>
      <span className="text-sm font-medium">{amount}</span>
    </div>
    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-soft-cyan to-soft-purple rounded-full transition-all duration-1000"
        style={{ width: `${percentage}%` }}
      />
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
    <div className="w-10 h-10 rounded-lg bg-soft-purple/20 flex items-center justify-center flex-shrink-0">
      <Icon className="w-5 h-5 text-soft-purple" />
    </div>
    <div>
      <h4 className="font-semibold mb-1">{title}</h4>
      <p className="text-foreground/60 text-sm">{description}</p>
    </div>
  </div>
);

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
  const savings = humanMonthlyCost - aiMonthlyCost;
  const savingsPercent = Math.round((savings / humanMonthlyCost) * 100);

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
    { label: "Voice Generation", amount: "$0.12", percentage: 24 },
    { label: "Service & Support", amount: "$0.25", percentage: 50 },
    { label: "Platform", amount: "$0.07", percentage: 14 },
    { label: "AI Processing", amount: "$0.03", percentage: 6 },
    { label: "Speech Recognition", amount: "$0.015", percentage: 3 },
    { label: "Voice Transport", amount: "$0.015", percentage: 3 },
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
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-serene-dark via-serene-purple to-serene-dark" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
              Pricing
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transparent,
              <br />
              <span className="gradient-text-soft">Value-Based Pricing</span>
            </h1>
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto">
              Simple pricing that scales with your business. No hidden fees, no surprises.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="relative -mt-8">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex justify-center items-center gap-4">
              <span
                className={`text-sm ${!isAnnual ? "text-foreground" : "text-foreground/50"}`}
              >
                Monthly
              </span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className="relative w-14 h-7 bg-white/10 rounded-full p-1 transition-colors"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-soft-cyan transition-transform duration-300 ${
                    isAnnual ? "translate-x-7" : "translate-x-0"
                  }`}
                />
              </button>
              <span
                className={`text-sm flex items-center gap-2 ${
                  isAnnual ? "text-foreground" : "text-foreground/50"
                }`}
              >
                Annual
                <span className="px-2 py-0.5 rounded-full bg-soft-cyan/20 text-soft-cyan text-xs font-medium">
                  Save 20%
                </span>
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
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
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-purple/10 text-soft-purple border border-soft-purple/20 mb-6">
              Transparency
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cost Breakdown
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              See exactly where your money goes with our transparent pricing model
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-8">
              {costBreakdown.map((item) => (
                <CostBreakdownItem key={item.label} {...item} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-pink/10 text-soft-pink border border-soft-pink/20 mb-6">
              <Calculator className="w-4 h-4 inline mr-1" />
              ROI Calculator
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Calculate Your Savings
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              See how much you could save by switching to AskLena
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div>
                  <label className="block text-sm text-foreground/70 mb-2">
                    Monthly Call Minutes
                  </label>
                  <input
                    type="number"
                    value={monthlyMinutes}
                    onChange={(e) => setMonthlyMinutes(Number(e.target.value))}
                    className="calculator-input w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm text-foreground/70 mb-2">
                    Current Agents
                  </label>
                  <input
                    type="number"
                    value={currentAgents}
                    onChange={(e) => setCurrentAgents(Number(e.target.value))}
                    className="calculator-input w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm text-foreground/70 mb-2">
                    Agent Hourly Cost ($)
                  </label>
                  <input
                    type="number"
                    value={agentHourlyCost}
                    onChange={(e) => setAgentHourlyCost(Number(e.target.value))}
                    className="calculator-input w-full"
                  />
                </div>
              </div>

              <div className="border-t border-white/10 pt-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="text-sm text-foreground/50 mb-2">Current Monthly Cost</div>
                    <div className="text-3xl font-bold text-foreground/70">
                      ${humanMonthlyCost.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-foreground/50 mb-2">With AskLena</div>
                    <div className="text-3xl font-bold gradient-text-soft">
                      ${aiMonthlyCost.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-soft-cyan/10 rounded-xl border border-soft-cyan/20">
                  <div className="text-center">
                    <div className="text-sm text-soft-cyan mb-2">Estimated Monthly Savings</div>
                    <div className="text-4xl font-bold text-soft-cyan">
                      ${Math.max(0, savings).toLocaleString()}
                    </div>
                    <div className="text-sm text-foreground/50 mt-1">
                      {savingsPercent > 0 ? `${savingsPercent}% reduction in costs` : ""}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-purple/10 text-soft-purple border border-soft-purple/20 mb-6">
              Enterprise
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built for Scale
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Enterprise features designed for large organizations
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8">
                {enterpriseFeatures.map((feature) => (
                  <EnterpriseFeature key={feature.title} {...feature} />
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-white/10 text-center">
                <button className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2">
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
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pricing Questions
            </h2>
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
            <div className="glass-card-soft rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-foreground/60 mb-8 max-w-xl mx-auto">
                Start your free trial today. No credit card required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="btn-secondary px-8 py-3.5 rounded-full text-sm font-semibold">
                  Contact Sales
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
