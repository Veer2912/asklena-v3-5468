import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Phone,
  Calendar,
  Headphones,
  ShoppingCart,
  UserCheck,
  Clock,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Star,
  Zap,
  BarChart3,
  MessageSquare,
  Moon,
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

// Large Use Case Showcase Card
const UseCaseShowcaseCard = ({
  icon: Icon,
  title,
  description,
  benefits,
  metric,
  metricLabel,
  color,
  reverse = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  benefits: string[];
  metric: string;
  metricLabel: string;
  color: "cyan" | "purple" | "pink";
  reverse?: boolean;
}) => {
  const colorClasses = {
    cyan: {
      icon: "from-cyan-500/20 to-cyan-500/5 text-cyan-400",
      glow: "shadow-cyan-500/10",
      border: "hover:border-cyan-500/20",
      accent: "bg-cyan-500/10 text-cyan-400",
      gradient: "from-cyan-500 to-blue-500",
    },
    purple: {
      icon: "from-purple-500/20 to-purple-500/5 text-purple-400",
      glow: "shadow-purple-500/10",
      border: "hover:border-purple-500/20",
      accent: "bg-purple-500/10 text-purple-400",
      gradient: "from-purple-500 to-pink-500",
    },
    pink: {
      icon: "from-pink-500/20 to-pink-500/5 text-pink-400",
      glow: "shadow-pink-500/10",
      border: "hover:border-pink-500/20",
      accent: "bg-pink-500/10 text-pink-400",
      gradient: "from-pink-500 to-rose-500",
    },
  };

  const styles = colorClasses[color];

  return (
    <div className={`grid lg:grid-cols-2 gap-8 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
      {/* Content Side */}
      <div className={`${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${styles.icon} flex items-center justify-center mb-6`}>
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{title}</h3>
        <p className="text-zinc-400 text-lg leading-relaxed mb-6">{description}</p>
        
        {/* Benefits as tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {benefits.map((benefit) => (
            <span
              key={benefit}
              className={`px-4 py-2 rounded-full text-sm font-medium ${styles.accent} border border-white/5`}
            >
              {benefit}
            </span>
          ))}
        </div>

        {/* Metric Highlight */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <div className={`text-3xl font-bold bg-gradient-to-r ${styles.gradient} bg-clip-text text-transparent`}>
            {metric}
          </div>
          <div className="text-sm text-zinc-400">{metricLabel}</div>
        </div>
      </div>

      {/* Visual Side - Abstract shape with pattern */}
      <div className={`${reverse ? 'lg:order-1' : 'lg:order-2'} relative`}>
        <div className="relative aspect-square max-w-[400px] mx-auto">
          {/* Glow background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} opacity-10 rounded-3xl blur-3xl`} />
          
          {/* Card with pattern */}
          <div className={`relative h-full rounded-3xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] ${styles.border} overflow-hidden transition-all duration-500 hover:shadow-2xl ${styles.glow}`}>
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }} />
            
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${styles.icon} flex items-center justify-center animate-float-gentle`}>
                <Icon className="w-12 h-12" />
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className={`absolute top-8 right-8 w-3 h-3 rounded-full bg-gradient-to-r ${styles.gradient} animate-pulse`} />
            <div className={`absolute bottom-12 left-12 w-2 h-2 rounded-full bg-gradient-to-r ${styles.gradient} opacity-60`} />
            <div className={`absolute top-1/3 left-8 w-4 h-4 rounded-full border border-current opacity-20`} style={{ color: color === 'cyan' ? '#06b6d4' : color === 'purple' ? '#8b5cf6' : '#ec4899' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Workflow Step Component
const WorkflowStep = ({
  step,
  title,
  description,
  icon: Icon,
  isLast = false,
  isActive = false,
  onClick,
}: {
  step: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  isLast?: boolean;
  isActive?: boolean;
  onClick: () => void;
}) => (
  <div className="flex flex-col items-center text-center relative cursor-pointer group" onClick={onClick}>
    {/* Step circle */}
    <div className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
      isActive 
        ? 'bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/30' 
        : 'bg-white/[0.05] border border-white/[0.08] group-hover:border-cyan-500/30'
    }`}>
      <Icon className={`w-7 h-7 transition-colors ${isActive ? 'text-white' : 'text-zinc-400 group-hover:text-cyan-400'}`} />
    </div>
    
    {/* Connecting line */}
    {!isLast && (
      <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-[2px]">
        <div className="h-full bg-gradient-to-r from-white/10 via-cyan-500/30 to-white/10" />
        {/* Animated particle */}
        <div className="absolute top-0 left-0 w-2 h-2 rounded-full bg-cyan-400 animate-flow-right" />
      </div>
    )}
    
    {/* Content */}
    <div className="mt-4">
      <div className={`text-xs font-semibold mb-1 transition-colors ${isActive ? 'text-cyan-400' : 'text-zinc-500'}`}>
        STEP {step}
      </div>
      <h4 className={`font-semibold mb-2 transition-colors ${isActive ? 'text-white' : 'text-zinc-300'}`}>
        {title}
      </h4>
      <p className={`text-sm max-w-[180px] transition-colors ${isActive ? 'text-zinc-300' : 'text-zinc-500'}`}>
        {description}
      </p>
    </div>
  </div>
);

// Animated Metric Bar
const MetricBar = ({
  label,
  beforeValue,
  afterValue,
  unit,
  suffix = "",
  lowerIsBetter = false,
}: {
  label: string;
  beforeValue: number;
  afterValue: number;
  unit: string;
  suffix?: string;
  lowerIsBetter?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const maxVal = Math.max(beforeValue, afterValue);
  const beforePercent = (beforeValue / maxVal) * 100;
  const afterPercent = (afterValue / maxVal) * 100;
  const improvement = lowerIsBetter
    ? Math.round(((beforeValue - afterValue) / beforeValue) * 100)
    : Math.round(((afterValue - beforeValue) / beforeValue) * 100);

  return (
    <div ref={ref} className="mb-8 last:mb-0">
      <div className="flex justify-between items-center mb-3">
        <span className="font-medium text-white">{label}</span>
        <span className="text-sm font-bold text-cyan-400 flex items-center gap-1">
          <TrendingUp className="w-4 h-4" />
          {improvement > 0 ? '+' : ''}{improvement}%
        </span>
      </div>
      
      <div className="space-y-3">
        {/* Before bar */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-zinc-500 w-14 flex-shrink-0">Before</span>
          <div className="flex-1 h-3 bg-white/[0.05] rounded-full overflow-hidden">
            <div 
              className="h-full bg-zinc-600 rounded-full transition-all duration-1000 ease-out"
              style={{ width: isVisible ? `${beforePercent}%` : '0%' }}
            />
          </div>
          <span className="text-sm text-zinc-400 w-20 text-right">
            {beforeValue}{unit}{suffix}
          </span>
        </div>
        
        {/* After bar */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-cyan-400 w-14 flex-shrink-0">After</span>
          <div className="flex-1 h-3 bg-white/[0.05] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000 ease-out delay-300"
              style={{ width: isVisible ? `${afterPercent}%` : '0%' }}
            />
          </div>
          <span className="text-sm text-cyan-400 font-semibold w-20 text-right">
            {afterValue}{unit}{suffix}
          </span>
        </div>
      </div>
    </div>
  );
};

// Premium Testimonial Card
const TestimonialCard = ({
  quote,
  author,
  role,
  company,
  rating,
  metric,
  metricLabel,
}: {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  metric: string;
  metricLabel: string;
}) => (
  <div className="relative rounded-3xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-8 md:p-10 overflow-hidden h-full">
    {/* Decorative quote mark */}
    <div className="absolute top-6 right-8 text-8xl font-serif text-white/[0.03] leading-none">"</div>
    
    {/* Rating stars */}
    <div className="flex gap-1 mb-6">
      {[...Array(5)].map((_, i) => (
        <Star 
          key={i} 
          className={`w-5 h-5 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-zinc-700'}`} 
        />
      ))}
    </div>
    
    {/* Quote */}
    <blockquote className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-8">
      "{quote}"
    </blockquote>
    
    {/* Author info */}
    <div className="flex items-center gap-4 mb-6">
      {/* Avatar placeholder */}
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
        <span className="text-lg font-semibold text-cyan-400">
          {author.split(' ').map(n => n[0]).join('')}
        </span>
      </div>
      <div>
        <div className="font-semibold text-white">{author}</div>
        <div className="text-sm text-zinc-500">{role} at {company}</div>
      </div>
    </div>
    
    {/* Metric highlight */}
    <div className="flex items-center gap-3 pt-6 border-t border-white/[0.06]">
      <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
        {metric}
      </div>
      <div className="text-sm text-zinc-500">{metricLabel}</div>
    </div>
  </div>
);

export default function UseCases() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  const useCases = [
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Transform your customer support with AI that handles inquiries 24/7, resolves issues instantly, and seamlessly escalates complex cases to human agents when needed.",
      benefits: ["24/7 Availability", "Instant Resolution", "Smart Escalation"],
      metric: "2M+",
      metricLabel: "calls handled monthly",
      color: "cyan" as const,
    },
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      description: "Let AI handle all your booking, rescheduling, and reminder calls. Integrates with any calendar system and handles complex scheduling logic effortlessly.",
      benefits: ["Calendar Sync", "Auto Reminders", "Conflict Resolution"],
      metric: "95%",
      metricLabel: "booking completion rate",
      color: "purple" as const,
    },
    {
      icon: ShoppingCart,
      title: "Order Management",
      description: "Handle order status inquiries, process modifications, and manage returns through natural conversation. Real-time inventory and tracking integration.",
      benefits: ["Live Tracking", "Easy Modifications", "Streamlined Returns"],
      metric: "60%",
      metricLabel: "reduction in support tickets",
      color: "pink" as const,
    },
    {
      icon: UserCheck,
      title: "Lead Qualification",
      description: "Qualify leads automatically with intelligent conversations that feel personal. Score, prioritize, and route leads directly to your CRM.",
      benefits: ["Smart Scoring", "CRM Integration", "Priority Routing"],
      metric: "3x",
      metricLabel: "more qualified leads",
      color: "cyan" as const,
    },
    {
      icon: Headphones,
      title: "Technical Support",
      description: "Guide users through troubleshooting with intelligent diagnostics. Solve technical issues through natural conversation and step-by-step guidance.",
      benefits: ["Guided Diagnostics", "Step-by-Step Help", "Smart Routing"],
      metric: "45%",
      metricLabel: "first-call resolution increase",
      color: "purple" as const,
    },
    {
      icon: Moon,
      title: "After-Hours Support",
      description: "Never miss a customer call again. Our AI handles all after-hours inquiries with the same quality as your best human agents.",
      benefits: ["Always Available", "Consistent Quality", "Emergency Routing"],
      metric: "100%",
      metricLabel: "call coverage",
      color: "pink" as const,
    },
  ];

  const workflowSteps = [
    {
      icon: Phone,
      title: "Call Received",
      description: "Customer initiates contact via any channel",
    },
    {
      icon: MessageSquare,
      title: "Intent Recognition",
      description: "AI understands context and customer needs",
    },
    {
      icon: Zap,
      title: "Response Generated",
      description: "Natural, contextual response in real-time",
    },
    {
      icon: Check,
      title: "Action Executed",
      description: "Task completed or escalated as needed",
    },
  ];

  const testimonials = [
    {
      quote: "AskLena transformed our customer service. We went from 8-minute wait times to instant responses, and our CSAT scores jumped by 32%. It's like having a team of 100 agents working 24/7.",
      author: "Sarah Chen",
      role: "VP of Operations",
      company: "TechFlow Inc",
      rating: 5,
      metric: "32%",
      metricLabel: "CSAT increase",
    },
    {
      quote: "We deployed AskLena in two weeks and saw immediate ROI. Our team can now focus on complex issues while AI handles 80% of routine inquiries flawlessly.",
      author: "Michael Torres",
      role: "Customer Success Director",
      company: "RetailPlus",
      rating: 5,
      metric: "80%",
      metricLabel: "automation rate",
    },
    {
      quote: "The natural language understanding is incredible. Customers often don't realize they're speaking with AI until we tell them. It's truly the future of customer service.",
      author: "Emily Watson",
      role: "Head of CX",
      company: "HealthFirst",
      rating: 5,
      metric: "$2.4M",
      metricLabel: "annual savings",
    },
  ];

  // Auto-advance workflow steps
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWorkflowStep((prev) => (prev + 1) % workflowSteps.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-[#08090a]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Gradient mesh background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[120px] animate-float-slow" />
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[120px] animate-float-medium" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-500/8 blur-[100px] animate-float-gentle" />
        </div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-8">
              <BarChart3 className="w-4 h-4" />
              USE CASES
            </span>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Powerful</span>
              <span className="text-white"> Use Cases</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
              Discover how AskLena transforms customer interactions across every touchpoint with intelligent, human-like voice AI.
            </p>
          </ScrollReveal>

          {/* Abstract visual element */}
          <ScrollReveal delay={300}>
            <div className="relative w-40 h-40 mx-auto">
              {/* Rotating rings */}
              <div className="absolute inset-0 border-2 border-dashed border-cyan-500/20 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 border border-purple-500/20 rounded-full animate-reverse-spin" />
              <div className="absolute inset-8 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-cyan-400" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Use Cases Showcase */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-20">
            <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
              Solutions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Built for Every Need
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
          </ScrollReveal>

          <div className="space-y-32">
            {useCases.map((useCase, index) => (
              <ScrollReveal key={useCase.title} delay={100}>
                <UseCaseShowcaseCard
                  {...useCase}
                  reverse={index % 2 === 1}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Visualization */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Seamless Call Handling
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Watch how AskLena processes every interaction from start to finish
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative rounded-3xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-8 md:p-12 overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '24px 24px',
              }} />
              
              <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8">
                {workflowSteps.map((step, index) => (
                  <WorkflowStep
                    key={step.title}
                    step={index + 1}
                    {...step}
                    isLast={index === workflowSteps.length - 1}
                    isActive={activeWorkflowStep === index}
                    onClick={() => setActiveWorkflowStep(index)}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Results/Metrics Section */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-pink-400 tracking-wider uppercase mb-4">
              Results
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Before & After AskLena
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Real metrics from businesses that made the switch
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Metrics Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-8">
                <h3 className="text-xl font-semibold text-white mb-8 flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Key Improvements
                </h3>
                <MetricBar
                  label="Response Time"
                  beforeValue={480}
                  afterValue={0.8}
                  unit=""
                  suffix=" sec"
                  lowerIsBetter
                />
                <MetricBar
                  label="First Call Resolution"
                  beforeValue={65}
                  afterValue={92}
                  unit="%"
                />
                <MetricBar
                  label="Cost Per Call"
                  beforeValue={12}
                  afterValue={2}
                  unit="$"
                  lowerIsBetter
                />
                <MetricBar
                  label="Customer Satisfaction"
                  beforeValue={72}
                  afterValue={94}
                  unit="%"
                />
              </div>

              {/* Big Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 60, label: "Cost Reduction", suffix: "%" },
                  { value: 24, label: "Hours Coverage", suffix: "/7" },
                  { value: 10, label: "Languages", suffix: "0+" },
                  { value: 99, label: "Uptime", suffix: ".9%" },
                ].map((stat) => {
                  const { count, ref } = useAnimatedCounter(stat.value);
                  return (
                    <div
                      key={stat.label}
                      ref={ref}
                      className="rounded-2xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-white/[0.06] p-6 text-center hover:border-cyan-500/20 transition-all duration-300"
                    >
                      <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                        {count}{stat.suffix}
                      </div>
                      <div className="text-sm text-zinc-500">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Trusted by Industry Leaders
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative">
              {/* Testimonial Cards */}
              <div className="relative overflow-hidden">
                <div 
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                >
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.author} className="w-full flex-shrink-0 px-4">
                      <div className="max-w-3xl mx-auto">
                        <TestimonialCard {...testimonial} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-center items-center gap-4 mt-10">
                <button
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.1] hover:border-cyan-500/30 transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5 text-zinc-400" />
                </button>
                
                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentTestimonial === index
                          ? "bg-cyan-400 w-8"
                          : "bg-white/20 hover:bg-white/30"
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.1] hover:border-cyan-500/30 transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5 text-zinc-400" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <div className="relative rounded-3xl overflow-hidden">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/10 to-pink-500/20" />
              <div className="absolute inset-0 bg-[#08090a]/80" />
              
              {/* Floating decorative elements */}
              <div className="absolute top-10 left-10 w-20 h-20 border border-cyan-500/20 rounded-full animate-float-slow" />
              <div className="absolute bottom-10 right-10 w-16 h-16 border border-purple-500/20 rounded-full animate-float-medium" />
              <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-cyan-500/30 rounded-full blur-sm animate-pulse" />
              
              <div className="relative z-10 p-12 md:p-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Transform Your Business?
                </h2>
                <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
                  Join thousands of companies using AskLena to deliver exceptional customer experiences.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-[1.02]">
                    <span className="relative z-10 flex items-center gap-2">
                      Start Free Trial
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                  <button className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold text-sm flex items-center gap-2 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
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
