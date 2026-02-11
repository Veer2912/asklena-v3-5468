import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Globe,
  Brain,
  Zap,
  Shield,
  MessageSquare,
  Languages,
  Check,
  Play,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

// Soft floating orb component
const FloatingOrb = ({
  size,
  color,
  x,
  y,
  delay = 0,
}: {
  size: number;
  color: string;
  x: number;
  y: number;
  delay?: number;
}) => (
  <div
    className="absolute rounded-full blur-3xl opacity-30 animate-float-gentle"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      top: `${y}%`,
      background: color,
      animationDelay: `${delay}s`,
    }}
  />
);

// Smooth voice waveform
const VoiceWaveform = () => {
  return (
    <div className="flex items-center justify-center gap-1 h-16">
      {[...Array(20)].map((_, i) => {
        const height = 20 + Math.sin(i * 0.5) * 15 + Math.random() * 10;
        return (
          <div
            key={i}
            className="w-1 rounded-full bg-gradient-to-t from-soft-cyan to-soft-purple animate-wave-gentle"
            style={{
              height: `${height}%`,
              animationDelay: `${i * 0.1}s`,
              opacity: 0.6 + Math.sin(i * 0.3) * 0.4,
            }}
          />
        );
      })}
    </div>
  );
};

// Animated counter hook
const useAnimatedCounter = (target: number, duration = 2000, suffix = "") => {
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
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return { count, ref, suffix };
};

// Stat display component
const StatDisplay = ({
  value,
  label,
  suffix = "",
  prefix = "",
}: {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
}) => {
  const { count, ref } = useAnimatedCounter(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold gradient-text-soft mb-2">
        {prefix}
        {count}
        {suffix}
      </div>
      <div className="text-foreground/50 text-sm">{label}</div>
    </div>
  );
};

// Feature card component
const FeatureCard = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) => (
  <div className="glass-card-soft rounded-2xl p-6 group">
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-soft-cyan/20 to-soft-purple/20 flex items-center justify-center mb-4 group-hover:from-soft-cyan/30 group-hover:to-soft-purple/30 transition-all duration-300">
      <Icon className="w-6 h-6 text-soft-cyan" />
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-foreground/60 text-sm leading-relaxed">{description}</p>
  </div>
);

// Integration logo component
const IntegrationLogo = ({ name }: { name: string }) => (
  <div className="glass-card-soft rounded-xl p-4 flex items-center justify-center h-20 group">
    <span className="text-foreground/50 text-sm font-medium group-hover:text-soft-cyan transition-colors duration-300">
      {name}
    </span>
  </div>
);

// Industry pill button
const IndustryPill = ({
  name,
  active,
  onClick,
}: {
  name: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
      active
        ? "bg-soft-cyan/20 text-soft-cyan border border-soft-cyan/30"
        : "bg-white/5 text-foreground/50 border border-white/10 hover:border-soft-cyan/20 hover:text-foreground/70"
    }`}
  >
    {name}
  </button>
);

// Security badge component
const SecurityBadge = ({
  name,
  icon: Icon,
}: {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}) => (
  <div className="glass-card-soft rounded-xl p-4 flex items-center gap-3 group">
    <div className="w-10 h-10 rounded-lg bg-soft-cyan/10 flex items-center justify-center group-hover:bg-soft-cyan/20 transition-colors duration-300">
      <Icon className="w-5 h-5 text-soft-cyan" />
    </div>
    <span className="text-sm font-medium text-foreground/70">{name}</span>
  </div>
);

// FAQ Accordion Item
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

// Main page component
export default function Home() {
  const [activeIndustry, setActiveIndustry] = useState("Healthcare");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const features = [
    {
      icon: Languages,
      title: "Natural Speech",
      description:
        "Supports 40+ languages with native-level fluency and natural conversation flow.",
    },
    {
      icon: Brain,
      title: "Contextual Intelligence",
      description:
        "Understands context and intent to provide relevant, accurate responses.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Deploy worldwide with low-latency infrastructure across all regions.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Sub-200ms response times for natural, real-time conversations.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-grade encryption with SOC 2, HIPAA, and GDPR compliance.",
    },
    {
      icon: MessageSquare,
      title: "Omnichannel Ready",
      description:
        "Seamlessly integrate across phone, web, mobile, and messaging platforms.",
    },
  ];

  const integrations = [
    "Calendly",
    "Google Calendar",
    "Google Meet",
    "Zoom",
    "Google Drive",
    "Gmail",
    "HubSpot",
    "Twilio",
    "Shopify",
    "Odoo",
  ];

  const industries = [
    "Healthcare",
    "Logistics",
    "Financial",
    "Education",
    "HR",
    "Ecommerce",
  ];

  const securityBadges = [
    { name: "ISO 27001", icon: Shield },
    { name: "SOC 2", icon: Shield },
    { name: "GDPR", icon: Shield },
    { name: "HIPAA", icon: Shield },
    { name: "CCPA", icon: Shield },
    { name: "PCI DSS", icon: Shield },
  ];

  const faqs = [
    {
      question: "What is AskLena and how does it work?",
      answer:
        "AskLena is an enterprise Voice AI platform that enables natural, human-like conversations at scale. Our AI agents use advanced natural language processing to understand context and respond naturally in 40+ languages.",
    },
    {
      question: "How quickly can I deploy AskLena?",
      answer:
        "Most organizations can deploy AskLena within 2-4 weeks. We provide comprehensive onboarding support, including integration assistance and workflow configuration.",
    },
    {
      question: "What integrations does AskLena support?",
      answer:
        "AskLena integrates with major platforms including Salesforce, HubSpot, Zendesk, Calendly, Google Workspace, Microsoft 365, Zoom, Twilio, and more.",
    },
    {
      question: "Is AskLena compliant with data privacy regulations?",
      answer:
        "Yes, AskLena is fully compliant with GDPR, HIPAA, SOC 2, ISO 27001, CCPA, and PCI DSS with enterprise-grade security measures.",
    },
    {
      question: "Can AskLena handle multiple languages?",
      answer:
        "AskLena supports over 40 languages with native-level fluency, including automatic language detection and seamless language switching.",
    },
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-serene-dark via-serene-purple to-serene-dark" />

        {/* Floating orbs */}
        <FloatingOrb size={400} color="#22d3ee" x={10} y={20} delay={0} />
        <FloatingOrb size={300} color="#a78bfa" x={70} y={60} delay={5} />
        <FloatingOrb size={250} color="#f472b6" x={80} y={10} delay={10} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text-soft">Voice AI</span> That
              <br />
              Sounds Human
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Enterprise-grade conversational AI that transforms customer
              interactions with natural, intelligent voice agents.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="flex justify-center mb-12">
              <VoiceWaveform />
            </div>
          </ScrollReveal>

          {/* Stats pills */}
          <ScrollReveal delay={300}>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <div className="glass-card-soft rounded-full px-5 py-2.5 text-sm">
                <span className="text-soft-cyan font-semibold">99.9%</span>
                <span className="text-foreground/50 ml-2">Uptime</span>
              </div>
              <div className="glass-card-soft rounded-full px-5 py-2.5 text-sm">
                <span className="text-soft-cyan font-semibold">10K+</span>
                <span className="text-foreground/50 ml-2">Concurrent Calls</span>
              </div>
              <div className="glass-card-soft rounded-full px-5 py-2.5 text-sm">
                <span className="text-soft-cyan font-semibold">&lt;200ms</span>
                <span className="text-foreground/50 ml-2">Response</span>
              </div>
            </div>
          </ScrollReveal>

          {/* CTA buttons */}
          <ScrollReveal delay={400}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="btn-secondary px-8 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2">
                <Play className="w-4 h-4" />
                Watch Demo
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative" id="features">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Powerful capabilities designed to transform your customer
              interactions
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 100}>
                <FeatureCard {...feature} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 relative" id="integrations">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-purple/10 text-soft-purple border border-soft-purple/20 mb-6">
              Integrations
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Connect Your Tools
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Seamlessly integrate with the platforms you already use
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {integrations.map((name, index) => (
              <ScrollReveal key={name} delay={index * 50}>
                <IntegrationLogo name={name} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-pink/10 text-soft-pink border border-soft-pink/20 mb-6">
              Live Demo
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experience AskLena
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              See how our AI handles real conversations
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-3xl p-8 md:p-12">
              {/* Industry selector */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {industries.map((industry) => (
                  <IndustryPill
                    key={industry}
                    name={industry}
                    active={activeIndustry === industry}
                    onClick={() => setActiveIndustry(industry)}
                  />
                ))}
              </div>

              {/* Demo visualization */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-soft-cyan/20 to-soft-purple/20 flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-soft-cyan to-soft-purple flex items-center justify-center">
                    <MessageSquare className="w-8 h-8 text-serene-dark" />
                  </div>
                </div>
                <p className="text-foreground/50 text-sm mb-6">
                  AI Agent ready for {activeIndustry}
                </p>
                <button className="btn-primary px-8 py-3 rounded-full text-sm font-semibold">
                  Start Demo Call
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              <StatDisplay value={40} suffix="+" label="Languages Supported" />
              <StatDisplay value={800} suffix="ms" label="Response Time" />
              <StatDisplay
                value={99.9}
                suffix="%"
                label="Uptime Guarantee"
              />
              <StatDisplay value={10} suffix="M+" label="Conversations" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
                Security
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Enterprise-Grade Security
              </h2>
              <p className="text-foreground/60 mb-8">
                Your data is protected by industry-leading security measures
                and compliance certifications.
              </p>
              <ul className="space-y-3">
                {[
                  "End-to-end encryption",
                  "Data residency options",
                  "Comprehensive audit logging",
                  "Regular penetration testing",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-soft-cyan flex-shrink-0" />
                    <span className="text-foreground/70">{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {securityBadges.map((badge, index) => (
                  <SecurityBadge key={index} {...badge} />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative" id="faq">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-purple/10 text-soft-purple border border-soft-purple/20 mb-6">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-foreground/60">
              Everything you need to know about AskLena
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-6 md:p-8">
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

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="glass-card-soft rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              <FloatingOrb size={200} color="#22d3ee" x={0} y={0} delay={0} />
              <FloatingOrb size={150} color="#a78bfa" x={80} y={60} delay={3} />

              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Transform Your
                  <br />
                  <span className="gradient-text-soft">
                    Customer Experience?
                  </span>
                </h2>
                <p className="text-foreground/60 mb-8 max-w-xl mx-auto">
                  Join thousands of companies using AskLena to deliver
                  exceptional voice experiences.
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
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
