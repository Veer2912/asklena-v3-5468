import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Building2,
  Heart,
  Truck,
  ShoppingBag,
  Banknote,
  GraduationCap,
  Users,
  ArrowRight,
  Check,
  Shield,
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

// Industry card component
const IndustryCard = ({
  icon: Icon,
  name,
  description,
  useCases,
  stat,
  statLabel,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  description: string;
  useCases: string[];
  stat: string;
  statLabel: string;
  color: string;
}) => (
  <div className="glass-card-soft rounded-2xl p-6 md:p-8 group h-full">
    <div className="flex items-start justify-between mb-6">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${color}`}
      >
        <Icon className="w-7 h-7" />
      </div>
      <div className="text-right">
        <div className="text-2xl font-bold gradient-text-soft">{stat}</div>
        <div className="text-xs text-foreground/50">{statLabel}</div>
      </div>
    </div>

    <h3 className="text-xl font-semibold mb-3">{name}</h3>
    <p className="text-foreground/60 text-sm mb-6">{description}</p>

    <div className="flex flex-wrap gap-2">
      {useCases.map((useCase) => (
        <span
          key={useCase}
          className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 text-foreground/70 border border-white/10"
        >
          {useCase}
        </span>
      ))}
    </div>
  </div>
);

// Case study preview
const CaseStudyPreview = ({
  industry,
  challenge,
  solution,
  result,
}: {
  industry: string;
  challenge: string;
  solution: string;
  result: string;
}) => (
  <div className="glass-card-soft rounded-xl p-6 h-full">
    <div className="text-soft-cyan text-xs font-semibold uppercase tracking-wider mb-3">
      {industry}
    </div>
    <div className="space-y-4">
      <div>
        <div className="text-xs text-foreground/50 mb-1">Challenge</div>
        <p className="text-sm text-foreground/80">{challenge}</p>
      </div>
      <div>
        <div className="text-xs text-foreground/50 mb-1">Solution</div>
        <p className="text-sm text-foreground/80">{solution}</p>
      </div>
      <div>
        <div className="text-xs text-foreground/50 mb-1">Result</div>
        <p className="text-sm text-soft-cyan font-medium">{result}</p>
      </div>
    </div>
  </div>
);

// Compliance badge
const ComplianceBadge = ({ name }: { name: string }) => (
  <div className="glass-card-soft rounded-xl p-4 flex items-center gap-3 group">
    <div className="w-10 h-10 rounded-lg bg-soft-cyan/10 flex items-center justify-center group-hover:bg-soft-cyan/20 transition-colors duration-300">
      <Shield className="w-5 h-5 text-soft-cyan" />
    </div>
    <span className="text-sm font-medium text-foreground/70">{name}</span>
  </div>
);

export default function Industries() {
  const industries = [
    {
      icon: Heart,
      name: "Healthcare",
      description:
        "Streamline patient communication with HIPAA-compliant voice AI for appointments, reminders, and support.",
      useCases: ["Appointment Scheduling", "Prescription Refills", "Patient Follow-up", "Billing Inquiries"],
      stat: "95%",
      statLabel: "Patient Satisfaction",
      color: "bg-soft-pink/20 text-soft-pink",
    },
    {
      icon: Truck,
      name: "Logistics",
      description:
        "Handle delivery updates, route changes, and customer inquiries automatically at any scale.",
      useCases: ["Shipment Tracking", "Delivery Updates", "Route Optimization", "Driver Support"],
      stat: "60%",
      statLabel: "Faster Resolution",
      color: "bg-soft-cyan/20 text-soft-cyan",
    },
    {
      icon: ShoppingBag,
      name: "E-commerce",
      description:
        "Provide instant order support, product recommendations, and seamless shopping assistance.",
      useCases: ["Order Status", "Returns Processing", "Product Inquiries", "Cart Recovery"],
      stat: "40%",
      statLabel: "Cost Reduction",
      color: "bg-soft-purple/20 text-soft-purple",
    },
    {
      icon: Banknote,
      name: "Finance",
      description:
        "Secure, compliant voice AI for account inquiries, fraud alerts, and financial guidance.",
      useCases: ["Account Inquiries", "Fraud Detection", "Loan Applications", "Payment Support"],
      stat: "99.9%",
      statLabel: "Uptime",
      color: "bg-soft-cyan/20 text-soft-cyan",
    },
    {
      icon: Users,
      name: "Talent & HR",
      description:
        "Automate recruitment screening, employee support, and HR inquiries with intelligent voice AI.",
      useCases: ["Candidate Screening", "Interview Scheduling", "Benefits Inquiries", "Onboarding"],
      stat: "75%",
      statLabel: "Time Saved",
      color: "bg-soft-pink/20 text-soft-pink",
    },
    {
      icon: GraduationCap,
      name: "EdTech",
      description:
        "Support students and educators with 24/7 voice assistance for enrollment, courses, and support.",
      useCases: ["Course Enrollment", "Student Support", "Schedule Management", "Technical Help"],
      stat: "24/7",
      statLabel: "Availability",
      color: "bg-soft-purple/20 text-soft-purple",
    },
  ];

  const caseStudies = [
    {
      industry: "Healthcare",
      challenge: "Long wait times for appointment scheduling overwhelmed staff.",
      solution: "Deployed AskLena for 24/7 automated appointment booking.",
      result: "70% reduction in scheduling calls to staff",
    },
    {
      industry: "E-commerce",
      challenge: "High volume of order status inquiries during peak seasons.",
      solution: "AI-powered order tracking and status updates via voice.",
      result: "85% of inquiries resolved without human intervention",
    },
    {
      industry: "Finance",
      challenge: "Fraud alert calls required immediate customer verification.",
      solution: "Automated fraud detection calls with secure verification.",
      result: "90% faster fraud response time",
    },
  ];

  const complianceBadges = [
    "ISO 27001",
    "SOC 2",
    "GDPR",
    "HIPAA",
    "CCPA",
    "PCI DSS",
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-serene-dark via-serene-purple to-serene-dark" />

        {/* Subtle globe decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10">
          <div className="absolute inset-0 rounded-full border border-soft-cyan/30" />
          <div className="absolute inset-8 rounded-full border border-soft-purple/30" />
          <div className="absolute inset-16 rounded-full border border-soft-pink/30" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-purple/10 text-soft-purple border border-soft-purple/20 mb-6">
              Industries
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Voice AI Across
              <br />
              <span className="gradient-text-soft">Every Industry</span>
            </h1>
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto">
              From healthcare to e-commerce, AskLena powers intelligent voice experiences
              tailored to your industry needs.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industries We Serve
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Purpose-built solutions for your industry's unique challenges
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <ScrollReveal key={industry.name} delay={index * 100}>
                <IndustryCard {...industry} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
              Case Studies
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Real Results
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              See how businesses across industries are transforming with AskLena
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <ScrollReveal key={study.industry} delay={index * 100}>
                <CaseStudyPreview {...study} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-pink/10 text-soft-pink border border-soft-pink/20 mb-6">
                Compliance
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Enterprise-Grade Security
              </h2>
              <p className="text-foreground/60 mb-8">
                AskLena meets the strictest industry compliance standards to protect
                your data and your customers.
              </p>
              <ul className="space-y-3">
                {[
                  "End-to-end encryption for all communications",
                  "Data residency options for regulatory compliance",
                  "Regular third-party security audits",
                  "SOC 2 Type II certified infrastructure",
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
                {complianceBadges.map((badge) => (
                  <ComplianceBadge key={badge} name={badge} />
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
            <div className="glass-card-soft rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Don't See Your Industry?
              </h2>
              <p className="text-foreground/60 mb-8 max-w-xl mx-auto">
                AskLena is built to adapt to any industry. Let's discuss how voice AI
                can transform your business.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="btn-primary px-8 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2">
                  Contact Sales
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="btn-secondary px-8 py-3.5 rounded-full text-sm font-semibold">
                  View Documentation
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
