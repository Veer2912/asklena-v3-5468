import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Heart,
  Truck,
  ShoppingBag,
  Banknote,
  GraduationCap,
  Users,
  ArrowRight,
  Check,
  Shield,
  Globe,
  Activity,
  Clock,
  MessageSquare,
  Phone,
  Sparkles,
  TrendingUp,
  Zap,
  Building2,
  ChevronRight,
} from "lucide-react";

// Animated counter hook
const useAnimatedCounter = (target: number, duration = 2000) => {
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

  return { count, ref };
};

// Scroll reveal wrapper for elegant fade-in animations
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

// Network Visualization Component (CSS-based globe/network)
const NetworkVisualization = () => {
  return (
    <div className="relative w-72 h-72 md:w-96 md:h-96">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin-slow" />
      {/* Middle ring */}
      <div className="absolute inset-8 rounded-full border border-purple-500/20 animate-reverse-spin" />
      {/* Inner ring */}
      <div className="absolute inset-16 rounded-full border border-blue-500/20 animate-spin-slow" />
      {/* Center core */}
      <div className="absolute inset-24 rounded-full bg-gradient-to-br from-cyan-500/10 to-purple-500/10 flex items-center justify-center">
        <Globe className="w-12 h-12 text-cyan-400/60" />
      </div>
      {/* Orbiting dots */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <div
          key={deg}
          className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-cyan-400 to-blue-400"
          style={{
            top: `${50 + 45 * Math.sin((deg * Math.PI) / 180)}%`,
            left: `${50 + 45 * Math.cos((deg * Math.PI) / 180)}%`,
            transform: "translate(-50%, -50%)",
            animation: `pulse-subtle 2s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
        <path
          d="M50,10 L50,90 M10,50 L90,50 M25,25 L75,75 M75,25 L25,75"
          stroke="url(#networkGradient)"
          strokeWidth="0.5"
          fill="none"
        />
        <defs>
          <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

// Industry color type
type IndustryColor = "cyan" | "purple" | "pink" | "blue";

// Large Industry Card (for featured industries)
const LargeIndustryCard = ({
  icon: Icon,
  name,
  description,
  useCases,
  stat,
  statLabel,
  color,
  integrations,
}: {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  description: string;
  useCases: string[];
  stat: string;
  statLabel: string;
  color: IndustryColor;
  integrations: string[];
}) => {
  const colorClasses = {
    cyan: {
      icon: "from-cyan-500/20 to-cyan-500/5 text-cyan-400",
      border: "hover:border-cyan-500/30",
      glow: "shadow-cyan-500/20",
      stat: "from-cyan-400 to-blue-400",
    },
    purple: {
      icon: "from-purple-500/20 to-purple-500/5 text-purple-400",
      border: "hover:border-purple-500/30",
      glow: "shadow-purple-500/20",
      stat: "from-purple-400 to-pink-400",
    },
    pink: {
      icon: "from-pink-500/20 to-pink-500/5 text-pink-400",
      border: "hover:border-pink-500/30",
      glow: "shadow-pink-500/20",
      stat: "from-pink-400 to-rose-400",
    },
    blue: {
      icon: "from-blue-500/20 to-blue-500/5 text-blue-400",
      border: "hover:border-blue-500/30",
      glow: "shadow-blue-500/20",
      stat: "from-blue-400 to-cyan-400",
    },
  };

  const colors = colorClasses[color];

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-8 transition-all duration-300 ${colors.border} hover:shadow-xl ${colors.glow} md:col-span-2`}
    >
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row gap-8">
        {/* Left: Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-6">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.icon} flex items-center justify-center`}>
              <Icon className="w-7 h-7" />
            </div>
            <div className="text-right">
              <div className={`text-3xl font-bold bg-gradient-to-r ${colors.stat} bg-clip-text text-transparent`}>
                {stat}
              </div>
              <div className="text-xs text-zinc-500">{statLabel}</div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-3">{name}</h3>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">{description}</p>

          {/* Use cases as pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {useCases.map((useCase) => (
              <span
                key={useCase}
                className="px-3 py-1.5 text-xs font-medium rounded-full bg-white/[0.05] text-zinc-300 border border-white/[0.06]"
              >
                {useCase}
              </span>
            ))}
          </div>

          {/* Integrations */}
          <div className="flex items-center gap-4">
            <span className="text-xs text-zinc-500">Integrations:</span>
            <div className="flex gap-2">
              {integrations.map((int) => (
                <span
                  key={int}
                  className="px-2 py-1 text-xs text-zinc-400 bg-white/[0.03] rounded border border-white/[0.06]"
                >
                  {int}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: CTA */}
        <div className="flex flex-col justify-end">
          <button className="flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors group/btn">
            Learn More
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Small Industry Card
const SmallIndustryCard = ({
  icon: Icon,
  name,
  description,
  stat,
  statLabel,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  description: string;
  stat: string;
  statLabel: string;
  color: IndustryColor;
}) => {
  const colorClasses = {
    cyan: {
      icon: "from-cyan-500/20 to-cyan-500/5 text-cyan-400",
      border: "hover:border-cyan-500/30",
      glow: "shadow-cyan-500/20",
      stat: "from-cyan-400 to-blue-400",
    },
    purple: {
      icon: "from-purple-500/20 to-purple-500/5 text-purple-400",
      border: "hover:border-purple-500/30",
      glow: "shadow-purple-500/20",
      stat: "from-purple-400 to-pink-400",
    },
    pink: {
      icon: "from-pink-500/20 to-pink-500/5 text-pink-400",
      border: "hover:border-pink-500/30",
      glow: "shadow-pink-500/20",
      stat: "from-pink-400 to-rose-400",
    },
    blue: {
      icon: "from-blue-500/20 to-blue-500/5 text-blue-400",
      border: "hover:border-blue-500/30",
      glow: "shadow-blue-500/20",
      stat: "from-blue-400 to-cyan-400",
    },
  };

  const colors = colorClasses[color];

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-6 transition-all duration-300 ${colors.border} hover:shadow-xl ${colors.glow} h-full`}
    >
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.icon} flex items-center justify-center`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="text-right">
            <div className={`text-xl font-bold bg-gradient-to-r ${colors.stat} bg-clip-text text-transparent`}>
              {stat}
            </div>
            <div className="text-xs text-zinc-500">{statLabel}</div>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-white mb-2">{name}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-4">{description}</p>

        <button className="flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors group/btn">
          Explore
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};

// Case study card component
const CaseStudyCard = ({
  industry,
  companyType,
  challenge,
  result,
  color,
}: {
  industry: string;
  companyType: string;
  challenge: string;
  result: string;
  color: IndustryColor;
}) => {
  const colorClasses = {
    cyan: "text-cyan-400 border-cyan-500/20",
    purple: "text-purple-400 border-purple-500/20",
    pink: "text-pink-400 border-pink-500/20",
    blue: "text-blue-400 border-blue-500/20",
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-6 h-full flex flex-col transition-all duration-300 hover:border-white/[0.12] hover:shadow-xl">
      {/* Pattern in corner */}
      <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500/5 to-purple-500/5 blur-2xl" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4">
          <span
            className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-full border ${colorClasses[color]} bg-white/[0.02]`}
          >
            {industry}
          </span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-500 text-xs">{companyType}</span>
        </div>

        <div className="flex-1">
          <div className="mb-4">
            <div className="text-xs text-zinc-500 mb-2 uppercase tracking-wide font-medium">Challenge</div>
            <p className="text-sm text-zinc-300 leading-relaxed">{challenge}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.05]">
          <div className="text-xs text-zinc-500 mb-1.5 uppercase tracking-wide font-medium">Result</div>
          <p className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            {result}
          </p>
        </div>
      </div>
    </div>
  );
};

// Compliance badge component
const ComplianceBadge = ({ name, icon: Icon }: { name: string; icon?: React.ComponentType<{ className?: string }> }) => (
  <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-zinc-400 text-sm font-medium hover:border-cyan-500/20 hover:text-zinc-300 transition-all duration-300 flex items-center gap-2 group">
    {Icon ? (
      <Icon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
    ) : (
      <Shield className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
    )}
    {name}
  </div>
);

// Stats Marquee
const StatsMarquee = () => {
  const stats = [
    { value: "10M+", label: "Calls Handled", icon: Phone },
    { value: "40+", label: "Languages", icon: Globe },
    { value: "99.9%", label: "Uptime", icon: Activity },
    { value: "500+", label: "Clients", icon: Building2 },
    { value: "<200ms", label: "Latency", icon: Zap },
    { value: "50+", label: "Integrations", icon: MessageSquare },
  ];

  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex gap-8 animate-marquee">
        {[...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center gap-4 flex-shrink-0">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/10 to-purple-500/10 flex items-center justify-center">
              <stat.icon className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Industries() {
  // Featured industries (large cards)
  const featuredIndustries = [
    {
      icon: Heart,
      name: "Healthcare",
      description:
        "Streamline patient communication with HIPAA-compliant voice AI. Handle appointments, reminders, prescription inquiries, and after-hours support with empathetic, natural conversations.",
      useCases: ["Appointment Scheduling", "Prescription Refills", "Patient Follow-up", "Insurance Verification"],
      stat: "95%",
      statLabel: "Patient Satisfaction",
      color: "pink" as IndustryColor,
      integrations: ["Epic", "Cerner", "Calendly"],
    },
    {
      icon: Banknote,
      name: "Financial Services",
      description:
        "Secure, compliant voice AI for banking and financial institutions. Handle account inquiries, fraud alerts, loan applications, and financial guidance with bank-grade security.",
      useCases: ["Account Inquiries", "Fraud Detection", "Loan Applications", "Payment Support"],
      stat: "99.9%",
      statLabel: "Uptime",
      color: "cyan" as IndustryColor,
      integrations: ["Plaid", "Stripe", "Salesforce"],
    },
  ];

  // Other industries (small cards)
  const industries = [
    {
      icon: Truck,
      name: "Logistics",
      description: "Handle delivery updates, route changes, and customer inquiries at scale.",
      stat: "60%",
      statLabel: "Faster Resolution",
      color: "cyan" as IndustryColor,
    },
    {
      icon: ShoppingBag,
      name: "E-commerce",
      description: "Provide instant order support, recommendations, and shopping assistance.",
      stat: "40%",
      statLabel: "Cost Reduction",
      color: "purple" as IndustryColor,
    },
    {
      icon: Users,
      name: "Talent & HR",
      description: "Automate recruitment screening, employee support, and HR inquiries.",
      stat: "75%",
      statLabel: "Time Saved",
      color: "pink" as IndustryColor,
    },
    {
      icon: GraduationCap,
      name: "Education",
      description: "Support students and educators with 24/7 voice assistance.",
      stat: "24/7",
      statLabel: "Availability",
      color: "blue" as IndustryColor,
    },
  ];

  const caseStudies = [
    {
      industry: "Healthcare",
      companyType: "Multi-location Clinic",
      challenge: "Long wait times for appointment scheduling overwhelmed staff during peak hours, leading to missed appointments and patient frustration.",
      result: "70% Reduction in Scheduling Calls",
      color: "pink" as IndustryColor,
    },
    {
      industry: "E-commerce",
      companyType: "Fashion Retailer",
      challenge: "High volume of order status inquiries during peak seasons strained the support team and increased response times.",
      result: "85% Inquiries Resolved Automatically",
      color: "purple" as IndustryColor,
    },
    {
      industry: "Finance",
      companyType: "Regional Bank",
      challenge: "Fraud alert calls required immediate customer verification but long hold times delayed critical responses.",
      result: "90% Faster Fraud Response",
      color: "cyan" as IndustryColor,
    },
  ];

  const complianceBadges = [
    { name: "ISO 27001", icon: Shield },
    { name: "SOC 2 Type II", icon: Shield },
    { name: "GDPR", icon: Shield },
    { name: "HIPAA", icon: Shield },
    { name: "CCPA", icon: Shield },
    { name: "PCI DSS", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-[#08090a]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Gradient mesh background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/8 blur-[120px] animate-float-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/8 blur-[120px] animate-float-medium" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-500/8 blur-[100px] animate-float-gentle" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left: Content */}
            <div className="flex-1 text-center lg:text-left">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] mb-8">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-zinc-300">Industry Solutions</span>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.1] tracking-tight">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Built for
                  </span>
                  <br />
                  <span className="text-white">Every Industry</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                  Tailored voice AI solutions that understand your industry's unique needs, compliance requirements, and
                  customer expectations.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-[1.02]">
                    <span className="relative z-10 flex items-center gap-2">
                      Explore Solutions
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                  <button className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold text-sm flex items-center gap-2 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                    Book a Demo
                  </button>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Network Visualization */}
            <ScrollReveal delay={400} className="flex-shrink-0">
              <NetworkVisualization />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Marquee Section */}
      <section className="py-12 border-y border-white/[0.05]">
        <StatsMarquee />
      </section>

      {/* Featured Industries (Large Cards) */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
              Featured Industries
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Enterprise Solutions</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
            <p className="text-zinc-400 max-w-2xl mx-auto mt-6">
              Deep expertise in regulated industries with tailored compliance and integration support
            </p>
          </ScrollReveal>

          <div className="space-y-6">
            {featuredIndustries.map((industry, index) => (
              <ScrollReveal key={industry.name} delay={index * 100}>
                <LargeIndustryCard {...industry} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* All Industries Grid (Bento Style) */}
      <section className="py-24 relative">
        {/* Background accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />

        <div className="relative max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">
              More Industries
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Versatile Solutions</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Voice AI that adapts to your industry's unique workflows and requirements
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <ScrollReveal key={industry.name} delay={index * 80}>
                <SmallIndustryCard {...industry} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies / Success Stories */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-pink-400 tracking-wider uppercase mb-4">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Real Results</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              See how businesses across industries are transforming with AskLena
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <ScrollReveal key={study.industry} delay={index * 100}>
                <CaseStudyCard {...study} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance & Trust Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/[0.02] to-transparent" />

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
                Compliance & Security
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Enterprise-Grade Protection</h2>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                AskLena meets the strictest industry compliance standards to protect your data and your customers. Our
                security-first approach ensures peace of mind for regulated industries.
              </p>
              <ul className="space-y-4">
                {[
                  "End-to-end encryption for all voice communications",
                  "Data residency options for regulatory compliance",
                  "Regular third-party security audits",
                  "Role-based access control and audit logging",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-cyan-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-cyan-400" />
                    </div>
                    <span className="text-zinc-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {complianceBadges.map((badge, index) => (
                  <div
                    key={badge.name}
                    style={{ animationDelay: `${index * 50}ms` }}
                    className="animate-fade-in"
                  >
                    <ComplianceBadge {...badge} />
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="relative rounded-3xl overflow-hidden">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10" />

              <div className="relative bg-[#0c1220]/80 backdrop-blur-xl border border-white/[0.06] rounded-3xl p-10 md:p-14 text-center">
                {/* Decorative elements */}
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-cyan-500/10 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] mb-6">
                    <TrendingUp className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-zinc-300">Custom Solutions</span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Don't See Your Industry?</h2>
                  <p className="text-zinc-400 mb-8 max-w-xl mx-auto leading-relaxed">
                    AskLena is built to adapt to any industry. Let's discuss how voice AI can transform your specific
                    business needs.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-[1.02]">
                      <span className="relative z-10 flex items-center gap-2">
                        Contact Sales
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    </button>
                    <button className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold text-sm hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                      View Documentation
                    </button>
                  </div>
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
