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
  Zap,
  Clock,
  DollarSign,
  Target,
  TrendingUp,
  BarChart3
} from "lucide-react";

// Circuit line component for background
const CircuitLines = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Horizontal circuit lines */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent animate-circuit-horizontal" />
      <div className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/30 to-transparent animate-circuit-horizontal" style={{ animationDelay: '-2s' }} />
      
      {/* Vertical circuit lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-pink/20 to-transparent animate-circuit-vertical" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-cyan/20 to-transparent animate-circuit-vertical" style={{ animationDelay: '-3s' }} />
      
      {/* Circuit nodes */}
      <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-cyan/50 shadow-[0_0_20px_rgba(0,240,255,0.5)] animate-pulse" />
      <div className="absolute top-1/4 right-1/3 w-2 h-2 rounded-full bg-purple/50 shadow-[0_0_15px_rgba(139,92,246,0.5)] animate-pulse" style={{ animationDelay: '-1s' }} />
      <div className="absolute top-2/3 left-1/2 w-2 h-2 rounded-full bg-pink/50 shadow-[0_0_15px_rgba(236,72,153,0.5)] animate-pulse" style={{ animationDelay: '-2s' }} />
      
      {/* Diagonal circuit paths */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="circuitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="circuitGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,200 Q400,100 800,300 T1600,200" stroke="url(#circuitGrad1)" strokeWidth="1" fill="none" className="animate-draw-path" />
        <path d="M1600,400 Q1200,300 800,500 T0,400" stroke="url(#circuitGrad2)" strokeWidth="1" fill="none" className="animate-draw-path" style={{ animationDelay: '-5s' }} />
      </svg>
    </div>
  );
};

// Floating geometric shapes
const GeometricShapes = () => {
  return (
    <>
      {/* Diamond */}
      <div className="absolute top-32 right-[15%] w-16 h-16 animate-float-slow" style={{ animationDelay: '-2s' }}>
        <div className="w-full h-full rotate-45 border-2 border-cyan/30 bg-gradient-to-br from-cyan/10 to-transparent" />
      </div>
      
      {/* Hexagon */}
      <div className="absolute top-1/3 left-[10%] animate-float-medium" style={{ animationDelay: '-1s' }}>
        <svg width="60" height="52" viewBox="0 0 60 52" className="opacity-30">
          <polygon 
            points="30,1 58,14 58,38 30,51 2,38 2,14" 
            fill="none" 
            stroke="url(#hexGrad)" 
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Triangle */}
      <div className="absolute bottom-1/3 right-[20%] animate-float-fast" style={{ animationDelay: '-3s' }}>
        <div className="w-0 h-0 border-l-[20px] border-l-transparent border-b-[35px] border-b-pink/20 border-r-[20px] border-r-transparent" />
      </div>
      
      {/* Circle with gradient border */}
      <div className="absolute top-1/2 left-[5%] w-20 h-20 rounded-full animate-float-slow" style={{ animationDelay: '-4s' }}>
        <div className="w-full h-full rounded-full border-2 border-purple/20 bg-gradient-to-br from-purple/5 to-transparent" />
      </div>
      
      {/* Small squares */}
      <div className="absolute bottom-1/4 left-[30%] w-6 h-6 bg-cyan/10 border border-cyan/20 animate-spin-slow" />
      <div className="absolute top-1/4 right-[25%] w-4 h-4 bg-pink/10 border border-pink/20 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
    </>
  );
};

const USE_CASES = [
  {
    icon: Phone,
    title: "Inbound Call Handling",
    description: "Automatically answer and route incoming calls. Handle customer inquiries, provide information, and escalate to humans when needed.",
    benefits: [
      "24/7 availability without staffing costs",
      "Zero hold times for customers",
      "Intelligent routing based on caller needs",
      "Seamless handoff to human agents",
    ],
    stats: { value: 85, label: "Call resolution rate" },
    accent: "cyan",
  },
  {
    icon: Calendar,
    title: "Appointment Scheduling",
    description: "Let AI handle appointment bookings, rescheduling, and reminders. Integrates with popular calendar systems.",
    benefits: [
      "Automatic availability checking",
      "Multi-timezone support",
      "SMS/email confirmations",
      "Intelligent rescheduling",
    ],
    stats: { value: 60, label: "Reduction in no-shows" },
    accent: "purple",
  },
  {
    icon: HelpCircle,
    title: "Customer Support",
    description: "Resolve common issues instantly. Answer FAQs, troubleshoot problems, and provide product guidance around the clock.",
    benefits: [
      "Instant response to common queries",
      "Consistent support quality",
      "Multi-language support",
      "Detailed conversation logs",
    ],
    stats: { value: 40, label: "Cost reduction" },
    accent: "pink",
  },
  {
    icon: ShoppingCart,
    title: "Order Management",
    description: "Handle order status inquiries, process modifications, and manage returns through natural voice conversations.",
    benefits: [
      "Real-time order tracking",
      "Easy order modifications",
      "Returns processing",
      "Upselling opportunities",
    ],
    stats: { value: 75, label: "Faster order updates" },
    accent: "cyan",
  },
  {
    icon: Users,
    title: "Lead Qualification",
    description: "Qualify leads through intelligent conversations. Gather requirements, answer questions, and route hot leads to sales.",
    benefits: [
      "24/7 lead capture",
      "Consistent qualification criteria",
      "Immediate lead routing",
      "Detailed lead profiles",
    ],
    stats: { value: 150, label: "More qualified leads" },
    accent: "purple",
  },
  {
    icon: FileText,
    title: "Surveys & Feedback",
    description: "Conduct voice surveys to gather customer feedback. Natural conversations yield richer insights than form-based surveys.",
    benefits: [
      "Higher response rates",
      "Deeper qualitative insights",
      "Real-time sentiment analysis",
      "Automated reporting",
    ],
    stats: { value: 300, label: "Higher completion rate" },
    accent: "pink",
  },
];

const TESTIMONIALS = [
  {
    quote: "AskLena transformed our customer support. We now handle 3x the call volume with half the staff, and customer satisfaction has never been higher.",
    author: "Sarah Chen",
    role: "VP of Customer Success",
    company: "TechFlow Inc.",
    image: "SC"
  },
  {
    quote: "The appointment scheduling feature alone saved us $50K annually. Patients love the natural conversation experience.",
    author: "Dr. Michael Roberts",
    role: "Practice Manager",
    company: "Westside Medical",
    image: "MR"
  },
  {
    quote: "Our lead qualification process is now 24/7. We're capturing opportunities that would have been lost to voicemail before.",
    author: "James Wilson",
    role: "Sales Director",
    company: "GrowthMax",
    image: "JW"
  },
  {
    quote: "Implementation was seamless. Within a week, Lena was handling 80% of our inbound calls autonomously.",
    author: "Amanda Torres",
    role: "Operations Lead",
    company: "Nexus Retail",
    image: "AT"
  },
  {
    quote: "The ROI was clear within the first month. We've reduced call center costs by 45% while improving satisfaction scores.",
    author: "David Park",
    role: "CEO",
    company: "FastShip Logistics",
    image: "DP"
  },
];

const TIMELINE_STEPS = [
  { title: "Call Received", description: "Incoming call detected and routed to Lena", icon: Phone },
  { title: "AI Processes", description: "Natural language understanding in <200ms", icon: Zap },
  { title: "Response Generated", description: "Contextual, human-like response created", icon: Target },
  { title: "Action Taken", description: "Task completed or escalated intelligently", icon: Check },
];

const COMPARISON_DATA = [
  { metric: "Average Wait Time", before: 180, after: 5, unit: "seconds", icon: Clock },
  { metric: "First Call Resolution", before: 45, after: 85, unit: "%", icon: Target },
  { metric: "Cost Per Call", before: 8.50, after: 1.20, unit: "$", icon: DollarSign },
  { metric: "Customer Satisfaction", before: 62, after: 94, unit: "%", icon: TrendingUp },
];

// Hexagonal icon container component
const HexIcon = ({ icon: Icon, accent }: { icon: React.ElementType; accent: string }) => {
  const colors = {
    cyan: { bg: 'from-cyan/20 to-cyan/5', border: 'border-cyan/40', glow: 'shadow-[0_0_30px_rgba(0,240,255,0.3)]' },
    purple: { bg: 'from-purple/20 to-purple/5', border: 'border-purple/40', glow: 'shadow-[0_0_30px_rgba(139,92,246,0.3)]' },
    pink: { bg: 'from-pink/20 to-pink/5', border: 'border-pink/40', glow: 'shadow-[0_0_30px_rgba(236,72,153,0.3)]' },
  };
  
  const color = colors[accent as keyof typeof colors];
  
  return (
    <div className={`relative w-20 h-20 ${color.glow} group-hover:scale-110 transition-transform duration-300`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id={`hexFill-${accent}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accent === 'cyan' ? '#00f0ff' : accent === 'purple' ? '#8b5cf6' : '#ec4899'} stopOpacity="0.2" />
            <stop offset="100%" stopColor={accent === 'cyan' ? '#00f0ff' : accent === 'purple' ? '#8b5cf6' : '#ec4899'} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <polygon 
          points="50,3 93,25 93,75 50,97 7,75 7,25" 
          fill={`url(#hexFill-${accent})`}
          stroke={accent === 'cyan' ? '#00f0ff' : accent === 'purple' ? '#8b5cf6' : '#ec4899'}
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon className={`w-8 h-8 ${accent === 'cyan' ? 'text-cyan' : accent === 'purple' ? 'text-purple' : 'text-pink'}`} />
      </div>
    </div>
  );
};

// Progress bar component with animation
const ProgressBar = ({ value, accent, animate }: { value: number; accent: string; animate: boolean }) => {
  const colorClass = accent === 'cyan' ? 'from-cyan to-cyan/60' : accent === 'purple' ? 'from-purple to-purple/60' : 'from-pink to-pink/60';
  const glowClass = accent === 'cyan' ? 'shadow-[0_0_10px_rgba(0,240,255,0.5)]' : accent === 'purple' ? 'shadow-[0_0_10px_rgba(139,92,246,0.5)]' : 'shadow-[0_0_10px_rgba(236,72,153,0.5)]';
  
  return (
    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
      <div 
        className={`h-full bg-gradient-to-r ${colorClass} ${glowClass} rounded-full transition-all duration-1000 ease-out`}
        style={{ width: animate ? `${Math.min(value, 100)}%` : '0%' }}
      />
    </div>
  );
};

// Use case card with holographic shimmer
const UseCaseCard = ({ useCase, index }: { useCase: typeof USE_CASES[0]; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <div
      ref={cardRef}
      className="relative group overflow-hidden rounded-3xl transition-all duration-500"
      style={{ 
        animationDelay: `${index * 100}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      {/* Holographic shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none" />
      
      {/* Card background with glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-surface/60 to-surface/30 backdrop-blur-xl" />
      
      {/* Gradient border */}
      <div className={`absolute inset-0 rounded-3xl p-px bg-gradient-to-br ${useCase.accent === 'cyan' ? 'from-cyan/30 via-transparent to-cyan/10' : useCase.accent === 'purple' ? 'from-purple/30 via-transparent to-purple/10' : 'from-pink/30 via-transparent to-pink/10'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      
      <div className="relative p-8 border border-white/5 rounded-3xl group-hover:border-transparent transition-colors">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <HexIcon icon={useCase.icon} accent={useCase.accent} />
          <div className="text-right">
            <div className={`text-4xl font-bold ${useCase.accent === 'cyan' ? 'text-cyan' : useCase.accent === 'purple' ? 'text-purple' : 'text-pink'}`}>
              {useCase.stats.value}%
            </div>
            <div className="text-xs text-foreground/50 uppercase tracking-wider">{useCase.stats.label}</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <ProgressBar value={useCase.stats.value} accent={useCase.accent} animate={isVisible} />
        </div>

        {/* Content */}
        <h3 className={`text-2xl font-bold mb-3 group-hover:${useCase.accent === 'cyan' ? 'text-cyan' : useCase.accent === 'purple' ? 'text-purple' : 'text-pink'} transition-colors`}>
          {useCase.title}
        </h3>
        <p className="text-foreground/50 mb-6 leading-relaxed">
          {useCase.description}
        </p>

        {/* Benefits */}
        <ul className="space-y-2 mb-6">
          {useCase.benefits.map((benefit, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-foreground/70">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${useCase.accent === 'cyan' ? 'bg-cyan/20' : useCase.accent === 'purple' ? 'bg-purple/20' : 'bg-pink/20'}`}>
                <Check className={`w-3 h-3 ${useCase.accent === 'cyan' ? 'text-cyan' : useCase.accent === 'purple' ? 'text-purple' : 'text-pink'}`} />
              </div>
              {benefit}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className={`flex items-center gap-2 ${useCase.accent === 'cyan' ? 'text-cyan hover:text-cyan/80' : useCase.accent === 'purple' ? 'text-purple hover:text-purple/80' : 'text-pink hover:text-pink/80'} transition-colors font-medium group/btn`}>
          Learn more
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

// Interactive Timeline Component
const WorkflowTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TIMELINE_STEPS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple/20 text-purple border border-purple/30 mb-6">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            From Call to <span className="gradient-text">Resolution</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Watch how Lena handles each conversation with precision and intelligence
          </p>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/5 -translate-y-1/2 hidden md:block">
            <div 
              className="h-full bg-gradient-to-r from-cyan via-purple to-pink transition-all duration-500 ease-out"
              style={{ width: `${((activeStep + 1) / TIMELINE_STEPS.length) * 100}%` }}
            />
          </div>
          
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
            {TIMELINE_STEPS.map((step, index) => (
              <div
                key={index}
                className={`relative flex flex-col items-center text-center transition-all duration-500 ${index <= activeStep ? 'opacity-100' : 'opacity-40'}`}
                onClick={() => setActiveStep(index)}
              >
                {/* Node */}
                <div className={`relative w-20 h-20 mb-4 cursor-pointer ${index === activeStep ? 'scale-110' : ''} transition-transform duration-300`}>
                  {/* Pulsing ring */}
                  {index === activeStep && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan to-purple animate-ping opacity-30" />
                  )}
                  
                  {/* Main circle */}
                  <div className={`relative w-full h-full rounded-full flex items-center justify-center ${index <= activeStep ? 'bg-gradient-to-br from-surface to-deep' : 'bg-surface'} border-2 ${index <= activeStep ? 'border-cyan/50' : 'border-white/10'} transition-all duration-300`}>
                    {index < activeStep ? (
                      <Check className="w-8 h-8 text-cyan" />
                    ) : (
                      <step.icon className={`w-8 h-8 ${index === activeStep ? 'text-cyan' : 'text-foreground/50'}`} />
                    )}
                  </div>
                </div>
                
                {/* Content */}
                <h4 className={`text-lg font-semibold mb-2 ${index === activeStep ? 'text-cyan' : 'text-foreground'}`}>
                  {step.title}
                </h4>
                <p className="text-sm text-foreground/50 max-w-[200px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonial Carousel
const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const next = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    setTimeout(() => setIsAnimating(false), 500);
  };
  
  const prev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    setTimeout(() => setIsAnimating(false), 500);
  };
  
  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, []);
  
  const getVisibleTestimonials = () => {
    const items = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + TESTIMONIALS.length) % TESTIMONIALS.length;
      items.push({ ...TESTIMONIALS[index], position: i });
    }
    return items;
  };
  
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 via-transparent to-purple/5" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-foreground/60 text-lg">
            See how companies are transforming their operations with AskLena
          </p>
        </div>
        
        {/* Carousel */}
        <div className="relative h-[400px] md:h-[320px] flex items-center justify-center">
          {getVisibleTestimonials().map((testimonial, idx) => (
            <div
              key={`${testimonial.author}-${idx}`}
              className={`absolute w-full max-w-2xl transition-all duration-500 ease-out ${
                testimonial.position === 0 
                  ? 'opacity-100 scale-100 z-10' 
                  : testimonial.position === -1 
                    ? 'opacity-30 scale-90 -translate-x-[60%] z-0 hidden md:block' 
                    : 'opacity-30 scale-90 translate-x-[60%] z-0 hidden md:block'
              }`}
            >
              <div className="glass-card rounded-3xl p-8 md:p-12">
                {/* Quote */}
                <div className="relative mb-8">
                  <span className="absolute -top-4 -left-2 text-6xl text-cyan/20 font-serif">"</span>
                  <p className="text-lg md:text-xl text-foreground/80 leading-relaxed pl-6">
                    {testimonial.quote}
                  </p>
                </div>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan/30 to-purple/30 flex items-center justify-center text-lg font-bold">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{testimonial.author}</p>
                    <p className="text-sm text-foreground/50">{testimonial.role}</p>
                    <p className="text-sm text-cyan">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center hover:border-cyan/30 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {/* Dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-cyan' : 'bg-white/20'}`}
              />
            ))}
          </div>
          
          <button 
            onClick={next}
            className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center hover:border-cyan/30 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

// Comparison Section with animated bars
const ComparisonSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <section ref={sectionRef} className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-pink/20 text-pink border border-pink/30 mb-6">
            THE DIFFERENCE
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Before vs <span className="gradient-text">After Lena</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            See the measurable impact of implementing Voice AI in your operations
          </p>
        </div>
        
        <div className="grid gap-8">
          {COMPARISON_DATA.map((item, index) => (
            <div key={index} className="glass-card rounded-2xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                {/* Metric info */}
                <div className="flex items-center gap-4 md:w-64 shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan/20 to-purple/20 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-cyan" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.metric}</h4>
                    <p className="text-sm text-foreground/50">per interaction</p>
                  </div>
                </div>
                
                {/* Bars */}
                <div className="flex-1 space-y-4">
                  {/* Before bar */}
                  <div className="flex items-center gap-4">
                    <span className="w-16 text-sm text-foreground/50 shrink-0">Before</span>
                    <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden relative">
                      <div 
                        className="h-full bg-gradient-to-r from-foreground/30 to-foreground/20 rounded-lg transition-all duration-1000 ease-out flex items-center justify-end pr-3"
                        style={{ 
                          width: isVisible ? `${(item.before / Math.max(item.before, item.after)) * 100}%` : '0%',
                          transitionDelay: `${index * 150}ms`
                        }}
                      >
                        <span className="text-sm font-semibold text-foreground/70">
                          {item.unit === '$' ? `$${item.before}` : `${item.before}${item.unit === '%' ? '%' : item.unit === 'seconds' ? 's' : ''}`}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* After bar */}
                  <div className="flex items-center gap-4">
                    <span className="w-16 text-sm text-cyan font-medium shrink-0">After</span>
                    <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden relative">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan to-cyan/60 rounded-lg transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center justify-end pr-3"
                        style={{ 
                          width: isVisible ? `${(item.after / Math.max(item.before, item.after)) * 100}%` : '0%',
                          transitionDelay: `${index * 150 + 200}ms`
                        }}
                      >
                        <span className="text-sm font-semibold text-void">
                          {item.unit === '$' ? `$${item.after}` : `${item.after}${item.unit === '%' ? '%' : item.unit === 'seconds' ? 's' : ''}`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Improvement */}
                <div className="md:w-32 shrink-0 text-right">
                  <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-cyan/20 text-cyan text-sm font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    {item.metric.includes('Wait') || item.metric.includes('Cost') 
                      ? `${Math.round((1 - item.after / item.before) * 100)}% less`
                      : `${Math.round((item.after / item.before - 1) * 100)}% more`
                    }
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Dramatic CTA Section
const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-void via-deep to-void" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyan/10 via-purple/10 to-pink/10 animate-gradient-shift" />
      
      {/* Floating particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyan/60 particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 3}s`,
          }}
        />
      ))}
      
      {/* Glowing orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan/20 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '-1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink/15 rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: '-3s' }} />
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="glass-card rounded-3xl p-12 md:p-16 border border-white/10 relative overflow-hidden">
          {/* Inner glow effects */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple/50 to-transparent" />
          
          <div className="relative">
            {/* Icon */}
            <div className="w-20 h-20 mx-auto mb-8 relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan/30 to-purple/30 animate-spin-slow" />
              <div className="absolute inset-1 rounded-full bg-surface flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-cyan" />
              </div>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your{' '}
              <span className="gradient-text">Customer Interactions</span>?
            </h2>
            <p className="text-foreground/60 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Join thousands of companies using AskLena to deliver exceptional voice experiences at scale. 
              Get started in minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="glow-button px-10 py-5 rounded-full text-lg font-semibold text-void flex items-center gap-3 group">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="px-10 py-5 rounded-full glass border border-white/10 text-lg font-semibold hover:border-cyan/30 hover:bg-white/5 transition-all flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan" />
                <span>Talk to Sales</span>
              </button>
            </div>
            
            {/* Trust badges */}
            <div className="mt-12 flex items-center justify-center gap-6 text-foreground/40 text-sm">
              <span>✓ 14-day free trial</span>
              <span>✓ No credit card required</span>
              <span>✓ Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden min-h-[80vh] flex items-center">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep via-void to-void" />
      
      {/* Circuit lines background */}
      <CircuitLines />
      
      {/* Geometric shapes */}
      <GeometricShapes />
      
      {/* Gradient orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-purple/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan/15 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-pink/10 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-purple/30 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-purple animate-pulse" />
          <span className="text-sm font-medium text-foreground/80">USE CASES</span>
        </span>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Transform Your Business
          <br />
          <span className="gradient-text">with Voice AI</span>
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          From customer support to sales, AskLena's Voice AI handles diverse use cases 
          with human-like intelligence and enterprise-grade reliability.
        </p>

        {/* Quick stats */}
        <div className="flex flex-wrap justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          {[
            { value: "1M+", label: "Daily Calls" },
            { value: "<2s", label: "Response Time" },
            { value: "94%", label: "Satisfaction" },
            { value: "40+", label: "Languages" },
          ].map((stat, i) => (
            <div key={i} className="px-6 py-3 glass rounded-full border border-white/10 flex items-center gap-3 hover:border-cyan/30 transition-colors">
              <span className="text-lg font-bold gradient-text-cyan">{stat.value}</span>
              <span className="text-sm text-foreground/50">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent" aria-hidden="true" />
    </section>
  );
};

const UseCases = () => {
  return (
    <div className="min-h-screen bg-void page-transition-enter">
      <Navigation />
      
      <main id="main-content">
        {/* Hero Section */}
        <HeroSection />

        {/* Use Cases Grid */}
        <section className="py-24" aria-labelledby="solutions-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 id="solutions-heading" className="text-3xl md:text-4xl font-bold mb-4">
                Powerful <span className="gradient-text">Solutions</span> for Every Need
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Explore how Lena can automate and enhance your business communications
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {USE_CASES.map((useCase, index) => (
                <UseCaseCard key={index} useCase={useCase} index={index} />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* Workflow Timeline */}
        <WorkflowTimeline />
        
        <div className="section-divider" aria-hidden="true" />
        
        {/* Comparison Section */}
        <ComparisonSection />

        <div className="section-divider" aria-hidden="true" />

        {/* Testimonials Carousel */}
        <TestimonialCarousel />

        <div className="section-divider" aria-hidden="true" />

        {/* CTA Section */}
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default UseCases;
