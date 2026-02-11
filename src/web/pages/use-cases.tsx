import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Phone,
  Calendar,
  HelpCircle,
  ShoppingCart,
  Users,
  FileText,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  TrendingUp,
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

// Use case card component
const UseCaseCard = ({
  icon: Icon,
  title,
  description,
  benefits,
  color,
  accentColor,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  benefits: string[];
  color: string;
  accentColor: string;
}) => (
  <div className="glass-card-soft rounded-2xl overflow-hidden group h-full">
    {/* Accent line at top */}
    <div className={`h-1 ${accentColor}`} />
    <div className="p-6">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${color}`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-foreground/60 text-sm mb-4">{description}</p>
      <ul className="space-y-2">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-center gap-2 text-sm text-foreground/70">
            <Check className="w-4 h-4 text-soft-cyan flex-shrink-0" />
            {benefit}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// Horizontal Timeline Component (desktop) / Vertical (mobile)
const HorizontalTimeline = ({
  steps,
}: {
  steps: { title: string; description: string }[];
}) => (
  <>
    {/* Desktop: Horizontal Layout */}
    <div className="hidden md:block">
      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute top-5 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-soft-cyan/30 via-soft-purple/30 to-soft-pink/30" />
        
        {/* Steps */}
        <div className="grid grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col items-center text-center">
              {/* Step Circle */}
              <div className="relative z-10 w-10 h-10 rounded-full bg-serene-dark border-2 border-soft-cyan/40 flex items-center justify-center mb-4 shadow-lg shadow-soft-cyan/10">
                <span className="text-soft-cyan font-semibold">{index + 1}</span>
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-soft-cyan/20 blur-md -z-10" />
              </div>
              
              {/* Content */}
              <h4 className="font-semibold text-sm mb-2">{step.title}</h4>
              <p className="text-foreground/50 text-xs leading-relaxed max-w-[180px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Mobile: Vertical Layout */}
    <div className="md:hidden space-y-6">
      {steps.map((step, index) => (
        <div key={step.title} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-soft-cyan/20 border border-soft-cyan/30 flex items-center justify-center text-soft-cyan font-semibold flex-shrink-0">
              {index + 1}
            </div>
            {index < steps.length - 1 && (
              <div className="w-0.5 flex-1 min-h-[40px] bg-gradient-to-b from-soft-cyan/30 to-soft-purple/30 mt-2" />
            )}
          </div>
          <div className="pb-2">
            <h4 className="font-semibold mb-1">{step.title}</h4>
            <p className="text-foreground/60 text-sm">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  </>
);

// Testimonial card
const TestimonialCard = ({
  quote,
  author,
  role,
  company,
}: {
  quote: string;
  author: string;
  role: string;
  company: string;
}) => (
  <div className="glass-card-soft rounded-2xl p-6 md:p-8 min-w-[300px] md:min-w-[400px]">
    <p className="text-foreground/80 mb-6 leading-relaxed">"{quote}"</p>
    <div>
      <div className="font-semibold">{author}</div>
      <div className="text-foreground/50 text-sm">
        {role} at {company}
      </div>
    </div>
  </div>
);

// Comparison bar component
const ComparisonBar = ({
  label,
  beforeValue,
  afterValue,
  unit,
  lowerIsBetter = false,
}: {
  label: string;
  beforeValue: number;
  afterValue: number;
  unit: string;
  lowerIsBetter?: boolean;
}) => {
  const maxValue = Math.max(beforeValue, afterValue);
  const beforePercent = (beforeValue / maxValue) * 100;
  const afterPercent = (afterValue / maxValue) * 100;
  const improvement = lowerIsBetter
    ? Math.round(((beforeValue - afterValue) / beforeValue) * 100)
    : Math.round(((afterValue - beforeValue) / beforeValue) * 100);

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-soft-cyan text-sm font-semibold">
          {improvement > 0 ? "+" : ""}
          {improvement}% improvement
        </span>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-xs text-foreground/50 w-16">Before</span>
          <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-foreground/30 rounded-full transition-all duration-1000"
              style={{ width: `${beforePercent}%` }}
            />
          </div>
          <span className="text-xs text-foreground/50 w-16 text-right">
            {beforeValue}
            {unit}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-soft-cyan w-16">After</span>
          <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-soft-cyan to-soft-purple rounded-full transition-all duration-1000"
              style={{ width: `${afterPercent}%` }}
            />
          </div>
          <span className="text-xs text-soft-cyan w-16 text-right">
            {afterValue}
            {unit}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function UseCases() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const useCases = [
    {
      icon: Phone,
      title: "Inbound Call Handling",
      description:
        "Automate customer inquiries, route calls intelligently, and provide instant support 24/7.",
      benefits: [
        "Handle unlimited concurrent calls",
        "Zero wait times for customers",
        "Intelligent call routing",
      ],
      color: "bg-soft-cyan/20 text-soft-cyan",
      accentColor: "bg-gradient-to-r from-soft-cyan to-soft-cyan/50",
    },
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      description:
        "Let AI handle booking, rescheduling, and reminders across all your calendar systems.",
      benefits: [
        "Sync with any calendar platform",
        "Automatic reminders",
        "Smart conflict resolution",
      ],
      color: "bg-soft-purple/20 text-soft-purple",
      accentColor: "bg-gradient-to-r from-soft-purple to-soft-purple/50",
    },
    {
      icon: HelpCircle,
      title: "Customer Support",
      description:
        "Resolve common issues instantly while seamlessly escalating complex cases to humans.",
      benefits: [
        "Instant issue resolution",
        "Seamless human handoff",
        "24/7 availability",
      ],
      color: "bg-soft-pink/20 text-soft-pink",
      accentColor: "bg-gradient-to-r from-soft-pink to-soft-pink/50",
    },
    {
      icon: ShoppingCart,
      title: "Order Management",
      description:
        "Handle order status inquiries, modifications, and returns with natural conversation.",
      benefits: [
        "Real-time order tracking",
        "Easy modifications",
        "Streamlined returns",
      ],
      color: "bg-soft-cyan/20 text-soft-cyan",
      accentColor: "bg-gradient-to-r from-soft-cyan to-soft-cyan/50",
    },
    {
      icon: Users,
      title: "Lead Qualification",
      description:
        "Qualify leads automatically with intelligent conversations that feel personal.",
      benefits: [
        "Smart lead scoring",
        "CRM integration",
        "Personalized follow-ups",
      ],
      color: "bg-soft-purple/20 text-soft-purple",
      accentColor: "bg-gradient-to-r from-soft-purple to-soft-purple/50",
    },
    {
      icon: FileText,
      title: "Survey & Feedback",
      description:
        "Collect valuable customer feedback through natural, conversational surveys.",
      benefits: [
        "Higher completion rates",
        "Natural conversations",
        "Real-time analytics",
      ],
      color: "bg-soft-pink/20 text-soft-pink",
      accentColor: "bg-gradient-to-r from-soft-pink to-soft-pink/50",
    },
  ];

  const testimonials = [
    {
      quote:
        "AskLena reduced our call center costs by 60% while improving customer satisfaction scores. The AI handles routine inquiries flawlessly.",
      author: "Sarah Chen",
      role: "VP of Operations",
      company: "TechFlow Inc",
    },
    {
      quote:
        "We deployed AskLena in two weeks and saw immediate results. Our team can now focus on complex issues while AI handles the routine.",
      author: "Michael Torres",
      role: "Customer Success Director",
      company: "RetailPlus",
    },
    {
      quote:
        "The natural language understanding is incredible. Customers often don't realize they're speaking with AI until we tell them.",
      author: "Emily Watson",
      role: "Head of CX",
      company: "HealthFirst",
    },
  ];

  const timelineSteps = [
    {
      title: "Call Received",
      description: "Customer initiates contact via phone, web, or messaging platform.",
    },
    {
      title: "AI Processes Request",
      description: "Natural language understanding identifies intent and context.",
    },
    {
      title: "Response Generated",
      description: "AI formulates a natural, contextual response in real-time.",
    },
    {
      title: "Action Executed",
      description: "Task completed - booking made, issue resolved, or escalated.",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-serene-dark via-serene-purple to-serene-dark" />
        
        {/* Soft decorative gradient orb */}
        <div 
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl animate-float-gentle"
          style={{
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, rgba(167, 139, 250, 0.2) 50%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
              Use Cases
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transform Your Business with
              <br />
              <span className="gradient-text-soft">Voice AI</span>
            </h1>
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto">
              Discover how AskLena automates customer interactions across industries with
              intelligent, human-like conversations.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Use Cases Grid */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Use Cases
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              From customer support to lead generation, AskLena handles it all
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, index) => (
              <ScrollReveal key={useCase.title} delay={index * 100}>
                <UseCaseCard {...useCase} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Timeline */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-purple/10 text-soft-purple border border-soft-purple/20 mb-6">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Seamless Call Handling
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              See how AskLena processes every interaction from start to finish
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-8 md:p-12">
              <HorizontalTimeline steps={timelineSteps} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-pink/10 text-soft-pink border border-soft-pink/20 mb-6">
              Results
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Before & After AskLena
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Real metrics from businesses that switched to AI-powered voice
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="glass-card-soft rounded-2xl p-8 md:p-12">
              <ComparisonBar
                label="Average Wait Time"
                beforeValue={8}
                afterValue={0}
                unit=" min"
                lowerIsBetter={true}
              />
              <ComparisonBar
                label="First Call Resolution"
                beforeValue={65}
                afterValue={92}
                unit="%"
              />
              <ComparisonBar
                label="Cost Per Interaction"
                beforeValue={12}
                afterValue={2}
                unit="$"
                lowerIsBetter={true}
              />
              <ComparisonBar
                label="Customer Satisfaction"
                beforeValue={72}
                afterValue={94}
                unit="%"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-soft-cyan/10 text-soft-cyan border border-soft-cyan/20 mb-6">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Customers Say
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative">
              <div className="flex justify-center">
                <TestimonialCard {...testimonials[currentTestimonial]} />
              </div>

              {/* Navigation */}
              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        currentTestimonial === index
                          ? "bg-soft-cyan"
                          : "bg-white/20"
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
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
                Join thousands of businesses using AskLena to transform their customer
                experience.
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
