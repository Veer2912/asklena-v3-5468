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
  ChevronRight,
} from "lucide-react";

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

// Industry color type
type IndustryColor = "cyan" | "purple" | "pink";

// Industry card component with elegant design
const IndustryCard = ({
  icon: Icon,
  name,
  description,
  useCases,
  stat,
  statLabel,
  accentColor,
}: {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  description: string;
  useCases: string[];
  stat: string;
  statLabel: string;
  accentColor: IndustryColor;
}) => {
  const colorClasses: Record<IndustryColor, { border: string; icon: string; bg: string }> = {
    cyan: {
      border: "border-t-soft-cyan/50",
      icon: "text-soft-cyan bg-soft-cyan/10",
      bg: "group-hover:border-soft-cyan/30",
    },
    purple: {
      border: "border-t-soft-purple/50",
      icon: "text-soft-purple bg-soft-purple/10",
      bg: "group-hover:border-soft-purple/30",
    },
    pink: {
      border: "border-t-soft-pink/50",
      icon: "text-soft-pink bg-soft-pink/10",
      bg: "group-hover:border-soft-pink/30",
    },
  };

  const colors = colorClasses[accentColor];

  return (
    <div
      className={`glass-card-soft rounded-2xl overflow-hidden group h-full flex flex-col border-t-2 ${colors.border} ${colors.bg}`}
    >
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        {/* Header with icon and stat */}
        <div className="flex items-start justify-between mb-5">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${colors.icon}`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold gradient-text-soft">{stat}</div>
            <div className="text-xs text-foreground/50">{statLabel}</div>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-xl font-semibold mb-3 text-foreground/95">{name}</h3>
        <p className="text-foreground/60 text-sm leading-relaxed mb-5">{description}</p>

        {/* Use cases list */}
        <ul className="space-y-2 mb-6 flex-1">
          {useCases.map((useCase) => (
            <li key={useCase} className="flex items-start gap-2.5 text-sm text-foreground/70">
              <Check className="w-4 h-4 text-soft-cyan flex-shrink-0 mt-0.5" />
              <span>{useCase}</span>
            </li>
          ))}
        </ul>

        {/* Learn more link */}
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-soft-cyan text-sm font-medium hover:gap-2.5 transition-all duration-300 mt-auto"
        >
          Learn More
          <ChevronRight className="w-4 h-4" />
        </a>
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
}: {
  industry: string;
  companyType: string;
  challenge: string;
  result: string;
}) => (
  <div className="glass-card-soft rounded-xl p-6 h-full flex flex-col">
    <div className="flex items-center gap-2 mb-4">
      <span className="text-soft-cyan text-xs font-semibold uppercase tracking-wider">
        {industry}
      </span>
      <span className="text-foreground/30">•</span>
      <span className="text-foreground/50 text-xs">{companyType}</span>
    </div>
    
    <div className="flex-1">
      <div className="mb-4">
        <div className="text-xs text-foreground/40 mb-1.5 uppercase tracking-wide">Challenge</div>
        <p className="text-sm text-foreground/70 leading-relaxed">{challenge}</p>
      </div>
    </div>
    
    <div className="pt-4 border-t border-white/5">
      <div className="text-xs text-foreground/40 mb-1.5 uppercase tracking-wide">Result</div>
      <p className="text-lg font-semibold gradient-text-soft">{result}</p>
    </div>
  </div>
);

// Compliance badge component
const ComplianceBadge = ({ name, description }: { name: string; description?: string }) => (
  <div className="glass-card-soft rounded-xl p-4 flex items-center gap-3 group hover:border-soft-cyan/20 transition-all duration-300">
    <div className="w-10 h-10 rounded-lg bg-soft-cyan/10 flex items-center justify-center group-hover:bg-soft-cyan/15 transition-colors duration-300">
      <Shield className="w-5 h-5 text-soft-cyan" />
    </div>
    <div>
      <span className="text-sm font-medium text-foreground/80 block">{name}</span>
      {description && (
        <span className="text-xs text-foreground/40">{description}</span>
      )}
    </div>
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
      accentColor: "pink" as IndustryColor,
    },
    {
      icon: Truck,
      name: "Logistics",
      description:
        "Handle delivery updates, route changes, and customer inquiries automatically at any scale.",
      useCases: ["Shipment Tracking", "Delivery Updates", "Route Optimization", "Driver Support"],
      stat: "60%",
      statLabel: "Faster Resolution",
      accentColor: "cyan" as IndustryColor,
    },
    {
      icon: ShoppingBag,
      name: "E-commerce",
      description:
        "Provide instant order support, product recommendations, and seamless shopping assistance.",
      useCases: ["Order Status", "Returns Processing", "Product Inquiries", "Cart Recovery"],
      stat: "40%",
      statLabel: "Cost Reduction",
      accentColor: "purple" as IndustryColor,
    },
    {
      icon: Banknote,
      name: "Finance",
      description:
        "Secure, compliant voice AI for account inquiries, fraud alerts, and financial guidance.",
      useCases: ["Account Inquiries", "Fraud Detection", "Loan Applications", "Payment Support"],
      stat: "99.9%",
      statLabel: "Uptime",
      accentColor: "cyan" as IndustryColor,
    },
    {
      icon: Users,
      name: "Talent & HR",
      description:
        "Automate recruitment screening, employee support, and HR inquiries with intelligent voice AI.",
      useCases: ["Candidate Screening", "Interview Scheduling", "Benefits Inquiries", "Onboarding"],
      stat: "75%",
      statLabel: "Time Saved",
      accentColor: "pink" as IndustryColor,
    },
    {
      icon: GraduationCap,
      name: "EdTech",
      description:
        "Support students and educators with 24/7 voice assistance for enrollment, courses, and support.",
      useCases: ["Course Enrollment", "Student Support", "Schedule Management", "Technical Help"],
      stat: "24/7",
      statLabel: "Availability",
      accentColor: "purple" as IndustryColor,
    },
  ];

  const caseStudies = [
    {
      industry: "Healthcare",
      companyType: "Multi-location Clinic",
      challenge: "Long wait times for appointment scheduling overwhelmed staff during peak hours.",
      result: "70% reduction in scheduling calls",
    },
    {
      industry: "E-commerce",
      companyType: "Fashion Retailer",
      challenge: "High volume of order status inquiries during peak seasons strained support team.",
      result: "85% inquiries resolved automatically",
    },
    {
      industry: "Finance",
      companyType: "Regional Bank",
      challenge: "Fraud alert calls required immediate customer verification with long response times.",
      result: "90% faster fraud response",
    },
  ];

  const complianceBadges = [
    { name: "ISO 27001", description: "Security Management" },
    { name: "SOC 2 Type II", description: "Trust Services" },
    { name: "GDPR", description: "Data Privacy" },
    { name: "HIPAA", description: "Healthcare Data" },
    { name: "CCPA", description: "California Privacy" },
    { name: "PCI DSS", description: "Payment Security" },
  ];

  const securityFeatures = [
    "End-to-end encryption for all voice communications",
    "Data residency options for regulatory compliance",
    "Regular third-party security audits",
    "SOC 2 Type II certified infrastructure",
    "Role-based access control and audit logging",
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Elegant gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-serene-dark via-serene-purple/50 to-serene-dark" />

        {/* Soft decorative orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-soft-purple/10 rounded-full blur-3xl animate-float-gentle" />
        <div
          className="absolute bottom-0 right-1/4 w-80 h-80 bg-soft-cyan/8 rounded-full blur-3xl animate-float-gentle"
          style={{ animationDelay: "-10s" }}
        />

        {/* Subtle concentric circles decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-[0.07] pointer-events-none">
          <div className="absolute inset-0 rounded-full border border-soft-cyan/50" />
          <div className="absolute inset-12 rounded-full border border-soft-purple/50" />
          <div className="absolute inset-24 rounded-full border border-soft-pink/50" />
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
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Tailored voice AI solutions that understand your industry's unique needs,
              compliance requirements, and customer expectations.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries Grid Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industries We Serve
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              Purpose-built solutions for your industry's unique challenges
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <ScrollReveal key={industry.name} delay={index * 80}>
                <IndustryCard {...industry} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies / Success Stories Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Real Results
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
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

      {/* Compliance / Enterprise Security Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-pink/10 text-soft-pink border border-soft-pink/20 mb-6">
                Compliance
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Enterprise-Grade Security
              </h2>
              <p className="text-foreground/60 mb-8 leading-relaxed">
                AskLena meets the strictest industry compliance standards to protect
                your data and your customers. Our security-first approach ensures
                peace of mind for regulated industries.
              </p>
              <ul className="space-y-3">
                {securityFeatures.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-soft-cyan flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/70 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {complianceBadges.map((badge, index) => (
                  <div
                    key={badge.name}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ComplianceBadge {...badge} />
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="glass-card-soft rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-soft-purple/5 via-transparent to-soft-cyan/5 pointer-events-none" />
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Don't See Your Industry?
                </h2>
                <p className="text-foreground/60 mb-8 max-w-xl mx-auto leading-relaxed">
                  AskLena is built to adapt to any industry. Let's discuss how voice AI
                  can transform your specific business needs.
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
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
