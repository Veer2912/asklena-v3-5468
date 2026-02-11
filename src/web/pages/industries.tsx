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
  Clock,
  Phone,
  Sparkles,
  Lock,
  Zap,
  MessageCircle,
  Building2,
  Stethoscope,
  Package,
  CreditCard,
  BookOpen,
  TrendingUp,
  ChevronDown,
  Play,
  Pause,
  Send,
  Calendar,
  Target,
  MapPin,
  Headphones,
  BarChart3,
} from "lucide-react";

// =====================================================
// UTILITY COMPONENTS
// =====================================================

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

// =====================================================
// INDUSTRY DATA - ENHANCED FOR STORYTELLING
// =====================================================

interface IndustryData {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  themeColor: string;
  gradientFrom: string;
  gradientTo: string;
  headline: string;
  painPoints: string[];
  solutions: string[];
  keyStats: { value: string; label: string; highlight?: boolean }[];
  complianceBadge?: string;
  conversation: { role: "ai" | "user"; message: string }[];
  testimonial: { quote: string; company: string; role: string };
  integrations: string[];
}

const industries: IndustryData[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: Heart,
    themeColor: "#14b8a6",
    gradientFrom: "#14b8a6",
    gradientTo: "#0d9488",
    headline: "Caring Conversations, Automated",
    painPoints: [
      "Missed appointments costing millions",
      "Overwhelmed staff and burnout",
      "After-hours call overload",
      "Long patient wait times",
    ],
    solutions: [
      "Intelligent appointment scheduling",
      "Automated prescription refills",
      "Patient follow-up calls",
      "Smart triage and routing",
    ],
    keyStats: [
      { value: "95%", label: "Patient satisfaction", highlight: true },
      { value: "40%", label: "No-show reduction" },
      { value: "87%", label: "First-call resolution" },
    ],
    complianceBadge: "HIPAA",
    conversation: [
      { role: "ai", message: "Good morning! This is Lena from Riverside Medical. How can I help you today?" },
      { role: "user", message: "I need to schedule a follow-up with Dr. Chen." },
      { role: "ai", message: "I'd be happy to help. Dr. Chen has Thursday at 2pm or Friday at 10am available. Which works better for you?" },
    ],
    testimonial: {
      quote: "Lena reduced our call center burden by 60% while improving patient satisfaction scores.",
      company: "Regional Health Network",
      role: "Chief Operations Officer",
    },
    integrations: ["Epic", "Cerner", "Athenahealth"],
  },
  {
    id: "logistics",
    name: "Logistics",
    icon: Truck,
    themeColor: "#f59e0b",
    gradientFrom: "#f59e0b",
    gradientTo: "#d97706",
    headline: "Track, Update, Deliver - Hands Free",
    painPoints: [
      "'Where's my package?' call floods",
      "Delivery coordination chaos",
      "Driver communication gaps",
      "Peak season overwhelm",
    ],
    solutions: [
      "Real-time shipment tracking",
      "Automated delivery updates",
      "Easy rescheduling options",
      "Proactive exception handling",
    ],
    keyStats: [
      { value: "80%", label: "Fewer tracking calls", highlight: true },
      { value: "60%", label: "Faster resolution" },
      { value: "-45%", label: "Customer effort" },
    ],
    conversation: [
      { role: "ai", message: "Hi! This is Lena from Swift Logistics. How can I assist you?" },
      { role: "user", message: "Where's my package? Order 58291." },
      { role: "ai", message: "Your package is out for delivery, expected between 2-4pm. Want a text when it arrives?" },
    ],
    testimonial: {
      quote: "Peak season used to mean 100+ temp hires. Now Lena handles the surge seamlessly.",
      company: "National Courier Service",
      role: "VP of Customer Experience",
    },
    integrations: ["FedEx", "UPS", "Shippo"],
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    icon: ShoppingBag,
    themeColor: "#a855f7",
    gradientFrom: "#a855f7",
    gradientTo: "#9333ea",
    headline: "From Browse to Buy to Beyond",
    painPoints: [
      "Order status inquiry overload",
      "Returns processing delays",
      "Abandoned cart recovery",
      "24/7 support expectations",
    ],
    solutions: [
      "Instant order tracking",
      "Seamless return processing",
      "Product recommendations",
      "Cart recovery outreach",
    ],
    keyStats: [
      { value: "35%", label: "Conversion increase", highlight: true },
      { value: "40%", label: "Support cost savings" },
      { value: "4.7/5", label: "CSAT score" },
    ],
    conversation: [
      { role: "ai", message: "Welcome to StyleHouse! I'm Lena. Looking for something specific?" },
      { role: "user", message: "I want to return a jacket. Too small." },
      { role: "ai", message: "I can help with that return. Would you like me to reserve the larger size for you while I process it?" },
    ],
    testimonial: {
      quote: "Lena handles 80% of our support tickets and actually increased our repeat purchase rate.",
      company: "Fashion Direct",
      role: "Head of E-commerce",
    },
    integrations: ["Shopify", "WooCommerce", "Stripe"],
  },
  {
    id: "finance",
    name: "Financial Services",
    icon: Banknote,
    themeColor: "#3b82f6",
    gradientFrom: "#3b82f6",
    gradientTo: "#1d4ed8",
    headline: "Trust in Every Transaction",
    painPoints: [
      "Security vs. speed tradeoffs",
      "Fraud alert response delays",
      "Account inquiry volumes",
      "Compliance requirements",
    ],
    solutions: [
      "Secure balance inquiries",
      "Instant fraud detection alerts",
      "Loan application assistance",
      "Payment status updates",
    ],
    keyStats: [
      { value: "60%", label: "Call volume reduction", highlight: true },
      { value: "95%", label: "Fraud detection rate" },
      { value: "99.9%", label: "System uptime" },
    ],
    complianceBadge: "PCI DSS",
    conversation: [
      { role: "ai", message: "Thank you for calling First National. Please verify your identity with your PIN." },
      { role: "user", message: "I got a fraud alert about a charge I didn't make." },
      { role: "ai", message: "I see a $459 charge at Electronics Plus in Miami. Should I block this card and send you a new one?" },
    ],
    testimonial: {
      quote: "Fraud response time went from minutes to seconds. Our members feel safer than ever.",
      company: "Regional Credit Union",
      role: "Chief Security Officer",
    },
    integrations: ["Plaid", "Stripe", "Salesforce"],
  },
  {
    id: "hr",
    name: "Talent & HR",
    icon: Users,
    themeColor: "#22c55e",
    gradientFrom: "#22c55e",
    gradientTo: "#16a34a",
    headline: "Find, Screen, Hire - Faster",
    painPoints: [
      "High-volume screening backlog",
      "Interview scheduling chaos",
      "Candidate ghosting",
      "Benefits questions overload",
    ],
    solutions: [
      "Automated initial screening",
      "Smart interview scheduling",
      "Candidate follow-up calls",
      "24/7 benefits helpdesk",
    ],
    keyStats: [
      { value: "45%", label: "Faster time-to-hire", highlight: true },
      { value: "75%", label: "Screening time saved" },
      { value: "90%", label: "Query resolution" },
    ],
    conversation: [
      { role: "ai", message: "Hi! I'm Lena from TechCorp recruiting. Thanks for applying. Do you have a few minutes?" },
      { role: "user", message: "Sure, I have time now." },
      { role: "ai", message: "Great! Can you tell me about your experience with React? The role requires 3+ years with modern JS frameworks." },
    ],
    testimonial: {
      quote: "We scaled from 50 to 500 employees without adding a single recruiter. Lena made it possible.",
      company: "Fast-Growth Startup",
      role: "Head of People",
    },
    integrations: ["Workday", "Greenhouse", "BambooHR"],
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCap,
    themeColor: "#f97316",
    gradientFrom: "#f97316",
    gradientTo: "#ea580c",
    headline: "Supporting Every Learner",
    painPoints: [
      "Enrollment inquiry overload",
      "Schedule coordination complexity",
      "International student support",
      "Peak admission season chaos",
    ],
    solutions: [
      "24/7 admission inquiries",
      "Course registration help",
      "Financial aid assistance",
      "40+ language support",
    ],
    keyStats: [
      { value: "90%", label: "Student satisfaction", highlight: true },
      { value: "35%", label: "Enrollment increase" },
      { value: "40+", label: "Languages supported" },
    ],
    conversation: [
      { role: "ai", message: "Welcome to State University! I'm Lena. How can I help with your educational journey?" },
      { role: "user", message: "I'm an international student. What are the visa requirements?" },
      { role: "ai", message: "For international students, you'll need an F-1 visa. Would you like me to email you a detailed checklist?" },
    ],
    testimonial: {
      quote: "International enrollment is up 45% since we implemented Lena for multilingual support.",
      company: "State University System",
      role: "Director of Admissions",
    },
    integrations: ["Canvas", "Blackboard", "Google Workspace"],
  },
];

// =====================================================
// HERO - VOICE AI FOR YOUR WORLD
// =====================================================

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const industryIcons = [Heart, Truck, ShoppingBag, Banknote, Users, GraduationCap];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % industries.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const scrollToIndustry = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0">
        {industries.map((industry, i) => (
          <div
            key={industry.id}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              opacity: i === activeIndex ? 0.15 : 0,
              background: `radial-gradient(ellipse at 50% 50%, ${industry.themeColor} 0%, transparent 60%)`,
            }}
          />
        ))}
      </div>

      {/* Flowing voice wave connection */}
      <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
        <defs>
          <linearGradient id="voiceWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <path
          d="M0,50 Q25,30 50,50 T100,50 T150,50 T200,50"
          fill="none"
          stroke="url(#voiceWaveGrad)"
          strokeWidth="2"
          className="animate-voice-flow"
          style={{ transform: 'scale(10)', transformOrigin: 'center' }}
        />
      </svg>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-white/20 animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${12 + Math.random() * 8}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
        {/* Morphing industry icons visualization */}
        <ScrollReveal>
          <div className="flex justify-center mb-12">
            <div className="relative w-40 h-40">
              {/* Outer rotating rings */}
              <div className="absolute inset-0 border-2 border-dashed border-white/10 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 border border-white/5 rounded-full animate-reverse-spin" />
              
              {/* Central morphing icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                {industryIcons.map((Icon, i) => (
                  <div
                    key={i}
                    className="absolute transition-all duration-500"
                    style={{
                      opacity: i === activeIndex ? 1 : 0,
                      transform: i === activeIndex ? 'scale(1)' : 'scale(0.5)',
                    }}
                  >
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${industries[i].themeColor}30 0%, ${industries[i].themeColor}10 100%)`,
                        boxShadow: `0 0 40px ${industries[i].themeColor}40`,
                      }}
                    >
                      <Icon className="w-10 h-10" style={{ color: industries[i].themeColor }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Orbiting mini icons */}
              {industryIcons.map((Icon, i) => {
                const angle = (i * 60 - 90) * (Math.PI / 180);
                const radius = 70;
                return (
                  <div
                    key={`orbit-${i}`}
                    className="absolute w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{
                      left: `calc(50% + ${Math.cos(angle) * radius}px - 16px)`,
                      top: `calc(50% + ${Math.sin(angle) * radius}px - 16px)`,
                      background: i === activeIndex ? `${industries[i].themeColor}30` : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${i === activeIndex ? industries[i].themeColor : 'rgba(255,255,255,0.1)'}`,
                      boxShadow: i === activeIndex ? `0 0 15px ${industries[i].themeColor}40` : 'none',
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: i === activeIndex ? industries[i].themeColor : '#71717a' }} />
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Headline */}
        <ScrollReveal delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Every Industry.</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-shift">
              Transformed by Voice.
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto">
            Discover how AI voice agents revolutionize your sector with intelligent conversations that understand context, speak naturally, and deliver measurable results.
          </p>
        </ScrollReveal>

        {/* Industry quick-jump pills */}
        <ScrollReveal delay={300}>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((industry, i) => {
              const Icon = industry.icon;
              return (
                <button
                  key={industry.id}
                  onClick={() => scrollToIndustry(industry.id)}
                  className="group flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-300 hover:scale-105"
                  style={{
                    background: i === activeIndex ? `${industry.themeColor}15` : 'rgba(255,255,255,0.03)',
                    borderColor: i === activeIndex ? industry.themeColor : 'rgba(255,255,255,0.1)',
                    boxShadow: i === activeIndex ? `0 0 20px ${industry.themeColor}20` : 'none',
                  }}
                >
                  <Icon className="w-4 h-4" style={{ color: industry.themeColor }} />
                  <span className={`text-sm font-medium ${i === activeIndex ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>
                    {industry.name}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Scroll indicator */}
        <ScrollReveal delay={400}>
          <div className="mt-16 flex flex-col items-center gap-2 text-zinc-500">
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// INDUSTRY DEEP DIVE SECTION
// =====================================================

interface IndustrySectionProps {
  industry: IndustryData;
  index: number;
}

const IndustrySection = ({ industry, index }: IndustrySectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);
  const Icon = industry.icon;

  // Auto-play conversation demo
  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setTimeout(() => {
      if (currentMessage < industry.conversation.length - 1) {
        setCurrentMessage(prev => prev + 1);
      } else {
        setIsPlaying(false);
        setCurrentMessage(0);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isPlaying, currentMessage, industry.conversation.length]);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      setCurrentMessage(0);
    } else {
      setIsPlaying(true);
      setCurrentMessage(0);
    }
  };

  return (
    <section
      id={industry.id}
      className="relative py-32 overflow-hidden"
    >
      {/* Background gradient based on industry color */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(ellipse at ${index % 2 === 0 ? '20%' : '80%'} 50%, ${industry.themeColor}20 0%, transparent 50%),
            linear-gradient(to bottom, transparent 0%, rgba(8,9,10,0.5) 50%, transparent 100%)
          `,
        }}
      />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated line patterns */}
        <svg className="absolute top-0 left-0 w-full h-32 opacity-10">
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke={industry.themeColor} strokeWidth="1" strokeDasharray="8 8" className="animate-dash" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-10">
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke={industry.themeColor} strokeWidth="1" strokeDasharray="8 8" className="animate-dash-reverse" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-16">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${industry.themeColor}30 0%, ${industry.themeColor}10 100%)`,
                boxShadow: `0 0 50px ${industry.themeColor}30`,
              }}
            >
              <Icon className="w-10 h-10" style={{ color: industry.themeColor }} />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {industry.name}
              </h2>
              <p
                className="text-2xl font-medium"
                style={{ color: industry.themeColor }}
              >
                {industry.headline}
              </p>
            </div>
            {industry.complianceBadge && (
              <div
                className="lg:ml-auto px-4 py-2 rounded-lg flex items-center gap-2"
                style={{
                  background: `${industry.themeColor}15`,
                  border: `1px solid ${industry.themeColor}30`,
                }}
              >
                <Shield className="w-4 h-4" style={{ color: industry.themeColor }} />
                <span className="text-sm font-semibold text-white">{industry.complianceBadge} Compliant</span>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left column - Pain points & Solutions */}
          <div className="space-y-8">
            {/* Pain Points */}
            <ScrollReveal delay={100}>
              <div className="rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Common Pain Points</h3>
                </div>
                <ul className="space-y-3">
                  {industry.painPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Solutions */}
            <ScrollReveal delay={200}>
              <div
                className="rounded-2xl p-6"
                style={{
                  background: `linear-gradient(135deg, ${industry.themeColor}08 0%, transparent 100%)`,
                  border: `1px solid ${industry.themeColor}20`,
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${industry.themeColor}15` }}
                  >
                    <Sparkles className="w-5 h-5" style={{ color: industry.themeColor }} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">How Lena Helps</h3>
                </div>
                <ul className="space-y-3">
                  {industry.solutions.map((solution, i) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-300">
                      <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: industry.themeColor }} />
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Key Stats */}
            <ScrollReveal delay={300}>
              <div className="grid grid-cols-3 gap-4">
                {industry.keyStats.map((stat, i) => (
                  <div
                    key={i}
                    className="text-center p-4 rounded-xl"
                    style={{
                      background: stat.highlight ? `${industry.themeColor}10` : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${stat.highlight ? industry.themeColor + '30' : 'rgba(255,255,255,0.05)'}`,
                    }}
                  >
                    <div
                      className="text-3xl font-bold mb-1"
                      style={{ color: stat.highlight ? industry.themeColor : 'white' }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right column - Demo & Testimonial */}
          <div className="space-y-8">
            {/* Live Demo Card */}
            <ScrollReveal delay={150}>
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: `linear-gradient(145deg, ${industry.themeColor}08 0%, rgba(8,9,10,0.8) 100%)`,
                  border: `1px solid ${industry.themeColor}20`,
                }}
              >
                {/* Demo header */}
                <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/70" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                      <div className="w-3 h-3 rounded-full bg-green-500/70" />
                    </div>
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">Live Conversation Demo</span>
                  </div>
                  <button
                    onClick={togglePlay}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all hover:bg-white/5"
                    style={{ color: industry.themeColor }}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                </div>

                {/* Conversation */}
                <div className="p-6 min-h-[280px]">
                  <div className="space-y-4">
                    {industry.conversation.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'} transition-all duration-500`}
                        style={{
                          opacity: isPlaying && i > currentMessage ? 0.3 : 1,
                          transform: isPlaying && i === currentMessage ? 'scale(1.02)' : 'scale(1)',
                        }}
                      >
                        <div
                          className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                            msg.role === 'ai' ? 'rounded-bl-md' : 'rounded-br-md'
                          }`}
                          style={{
                            background: msg.role === 'ai' ? 'rgba(255,255,255,0.05)' : `${industry.themeColor}20`,
                            border: msg.role === 'ai' ? '1px solid rgba(255,255,255,0.05)' : `1px solid ${industry.themeColor}30`,
                          }}
                        >
                          <div
                            className="text-xs font-medium mb-1"
                            style={{ color: msg.role === 'ai' ? industry.themeColor : 'rgba(255,255,255,0.7)' }}
                          >
                            {msg.role === 'ai' ? 'Lena' : 'Customer'}
                          </div>
                          <p className="text-zinc-300 text-sm leading-relaxed">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Voice waveform indicator */}
                  {isPlaying && (
                    <div className="mt-6 flex items-center justify-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-full animate-voice-bar"
                          style={{
                            background: industry.themeColor,
                            animationDelay: `${i * 0.1}s`,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>

            {/* Testimonial */}
            <ScrollReveal delay={250}>
              <div
                className="rounded-2xl p-6 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${industry.themeColor}05 0%, transparent 100%)`,
                  border: `1px solid ${industry.themeColor}15`,
                }}
              >
                {/* Quote mark */}
                <div
                  className="absolute top-4 right-6 text-6xl font-serif opacity-10"
                  style={{ color: industry.themeColor }}
                >
                  "
                </div>
                <div className="relative z-10">
                  <p className="text-lg text-zinc-300 italic mb-4 leading-relaxed">
                    "{industry.testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: `${industry.themeColor}15` }}
                    >
                      <Building2 className="w-5 h-5" style={{ color: industry.themeColor }} />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{industry.testimonial.company}</div>
                      <div className="text-sm text-zinc-500">{industry.testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Integrations */}
            <ScrollReveal delay={350}>
              <div className="flex items-center gap-4">
                <span className="text-xs text-zinc-500 uppercase tracking-wider">Integrations:</span>
                <div className="flex gap-2">
                  {industry.integrations.map((int) => (
                    <div
                      key={int}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-zinc-400"
                    >
                      {int}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// CROSS-INDUSTRY BENEFITS
// =====================================================

const CrossIndustryBenefits = () => {
  const benefits = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Never miss a customer call. Lena works around the clock, across all time zones.",
      stats: ["40% after-hours handling", "Global coverage", "Zero downtime"],
      color: "#06b6d4",
    },
    {
      icon: TrendingUp,
      title: "Instant Scalability",
      description: "Handle 10 calls or 10,000 calls with the same consistent quality and speed.",
      stats: ["10K+ concurrent calls", "Auto-scaling", "Peak handling"],
      color: "#8b5cf6",
    },
    {
      icon: BarChart3,
      title: "Consistent Quality",
      description: "Every interaction follows best practices. No bad days, no training gaps.",
      stats: ["99.9% accuracy", "Brand consistency", "Quality assurance"],
      color: "#ec4899",
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <defs>
            <pattern id="benefitsGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#benefitsGrid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-zinc-400">Universal Benefits</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Benefits That Transcend Industry
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              These advantages apply to every sector, delivering measurable impact regardless of your business type.
            </p>
          </div>
        </ScrollReveal>

        {/* Three pillars */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className="group relative rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 h-full transition-all duration-300 hover:border-opacity-50 hover:bg-zinc-900/70"
                  style={{ '--benefit-color': benefit.color } as React.CSSProperties}
                >
                  {/* Glow effect on hover */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${benefit.color}10 0%, transparent 60%)`,
                    }}
                  />

                  <div className="relative z-10">
                    {/* Icon with animation */}
                    <div className="mb-6">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, ${benefit.color}20 0%, ${benefit.color}05 100%)`,
                          boxShadow: `0 0 30px ${benefit.color}20`,
                        }}
                      >
                        <Icon className="w-8 h-8" style={{ color: benefit.color }} />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">{benefit.title}</h3>
                    <p className="text-zinc-400 mb-6 leading-relaxed">{benefit.description}</p>

                    {/* Stats */}
                    <ul className="space-y-2">
                      {benefit.stats.map((stat, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4" style={{ color: benefit.color }} />
                          <span className="text-zinc-300">{stat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Connection line */}
        <ScrollReveal delay={400}>
          <div className="mt-12 text-center">
            <p className="text-zinc-500 text-sm">
              These benefits apply to <span className="text-white">EVERY</span> industry Lena serves
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// COMPLIANCE CENTER
// =====================================================

const ComplianceCenter = () => {
  const [activeCert, setActiveCert] = useState<string | null>(null);

  const certifications = [
    { id: "iso27001", name: "ISO 27001", description: "International security management standard", industries: ["all"] },
    { id: "soc2", name: "SOC 2", description: "Service organization security controls", industries: ["all"] },
    { id: "gdpr", name: "GDPR", description: "European data protection regulation", industries: ["all"] },
    { id: "hipaa", name: "HIPAA", description: "US healthcare data protection", industries: ["healthcare"] },
    { id: "ccpa", name: "CCPA", description: "California consumer privacy act", industries: ["all"] },
    { id: "pcidss", name: "PCI DSS", description: "Payment card industry security", industries: ["finance", "ecommerce"] },
  ];

  const industryReqs: Record<string, string[]> = {
    healthcare: ["ISO 27001", "SOC 2", "HIPAA", "GDPR"],
    logistics: ["ISO 27001", "SOC 2", "GDPR"],
    ecommerce: ["ISO 27001", "SOC 2", "PCI DSS", "GDPR", "CCPA"],
    finance: ["ISO 27001", "SOC 2", "PCI DSS", "GDPR", "CCPA"],
    hr: ["ISO 27001", "SOC 2", "GDPR", "CCPA"],
    education: ["ISO 27001", "SOC 2", "GDPR"],
  };

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-purple-500/5" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">Security & Compliance</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Compliance Center
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Every industry has unique compliance requirements. We've got you covered.
            </p>
          </div>
        </ScrollReveal>

        {/* Shield visualization with certs */}
        <ScrollReveal delay={100}>
          <div className="flex flex-col items-center mb-16">
            {/* Central shield */}
            <div className="relative w-40 h-48 mb-8">
              {/* Shield shape */}
              <svg viewBox="0 0 100 120" className="w-full h-full">
                <defs>
                  <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 5 L90 20 L90 60 Q90 100 50 115 Q10 100 10 60 L10 20 Z"
                  fill="url(#shieldGrad)"
                  stroke="#10b981"
                  strokeWidth="2"
                  className="animate-pulse-slow"
                />
                <path
                  d="M50 15 L80 27 L80 58 Q80 90 50 103 Q20 90 20 58 L20 27 Z"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                />
              </svg>
              
              {/* Lock icon in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Lock className="w-10 h-10 text-emerald-400" />
              </div>
            </div>

            {/* Certification badges row */}
            <div className="flex flex-wrap justify-center gap-3">
              {certifications.map((cert) => (
                <button
                  key={cert.id}
                  onClick={() => setActiveCert(activeCert === cert.id ? null : cert.id)}
                  className={`px-4 py-2 rounded-lg border transition-all duration-300 ${
                    activeCert === cert.id
                      ? 'bg-emerald-500/20 border-emerald-500/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <span className={`text-sm font-semibold ${activeCert === cert.id ? 'text-emerald-400' : 'text-zinc-300'}`}>
                    {cert.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Active cert description */}
            {activeCert && (
              <div className="mt-6 text-center animate-fade-in">
                <p className="text-zinc-400">
                  {certifications.find(c => c.id === activeCert)?.description}
                </p>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Industry compliance matrix */}
        <ScrollReveal delay={200}>
          <div className="rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 overflow-hidden">
            <div className="p-6 border-b border-zinc-800">
              <h3 className="text-lg font-semibold text-white">Industry Compliance Requirements</h3>
              <p className="text-sm text-zinc-500 mt-1">See which certifications matter for your sector</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-800">
                    <th className="text-left p-4 text-sm font-medium text-zinc-400">Industry</th>
                    {certifications.map((cert) => (
                      <th key={cert.id} className="p-4 text-center text-sm font-medium text-zinc-400">
                        {cert.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {industries.map((industry) => {
                    const Icon = industry.icon;
                    const reqs = industryReqs[industry.id] || [];
                    return (
                      <tr key={industry.id} className="border-b border-zinc-800/50 hover:bg-white/[0.02]">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center"
                              style={{ background: `${industry.themeColor}15` }}
                            >
                              <Icon className="w-4 h-4" style={{ color: industry.themeColor }} />
                            </div>
                            <span className="text-sm text-white font-medium">{industry.name}</span>
                          </div>
                        </td>
                        {certifications.map((cert) => (
                          <td key={cert.id} className="p-4 text-center">
                            {reqs.includes(cert.name) ? (
                              <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20">
                                <Check className="w-4 h-4 text-emerald-400" />
                              </div>
                            ) : (
                              <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-800/50">
                                <div className="w-2 h-0.5 rounded-full bg-zinc-600" />
                              </div>
                            )}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <p className="text-center text-zinc-500 text-sm mt-6">
            All certifications are maintained and audited annually. SOC 2 Type II reports available upon request.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// NOT LISTED SECTION
// =====================================================

const NotListedSection = () => {
  const [formData, setFormData] = useState({ industry: '', challenge: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10" />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <ScrollReveal>
          <div className="rounded-3xl bg-zinc-900/70 backdrop-blur-sm border border-zinc-800 p-8 md:p-12 text-center">
            {!isSubmitted ? (
              <>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-purple-400">Custom Solutions</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Don't See Your Industry?
                </h2>
                <p className="text-lg text-zinc-400 mb-8 max-w-xl mx-auto">
                  Lena adapts to any business. Tell us about your unique challenges and we'll create a custom assessment.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 text-left max-w-md mx-auto">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Your Industry</label>
                    <input
                      type="text"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      placeholder="e.g., Real Estate, Insurance, Travel..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 border border-zinc-700 text-white placeholder:text-zinc-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Your Challenge</label>
                    <textarea
                      value={formData.challenge}
                      onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                      placeholder="What communication challenges do you face?"
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 border border-zinc-700 text-white placeholder:text-zinc-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all resize-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-800/50 border border-zinc-700 text-white placeholder:text-zinc-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Get Custom Assessment
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Thank You!</h3>
                <p className="text-zinc-400 mb-6">
                  We've received your request. Our team will reach out within 24 hours with a custom assessment for your industry.
                </p>
                <button
                  onClick={() => { setIsSubmitted(false); setFormData({ industry: '', challenge: '', email: '' }); }}
                  className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
                >
                  Submit another request
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// MAIN PAGE COMPONENT
// =====================================================

export default function Industries() {
  return (
    <div className="min-h-screen bg-[#08090a] text-white">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Industry Deep Dives - Full immersive sections */}
      {industries.map((industry, index) => (
        <IndustrySection key={industry.id} industry={industry} index={index} />
      ))}

      {/* Cross-Industry Benefits */}
      <CrossIndustryBenefits />

      {/* Compliance Center */}
      <ComplianceCenter />

      {/* Not Listed Section */}
      <NotListedSection />
      
      <Footer />

      {/* Custom animations */}
      <style>{`
        @keyframes float-particle {
          0%, 100% { 
            transform: translateY(0) translateX(0);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-30px) translateX(10px);
            opacity: 0.5;
          }
          50% { 
            transform: translateY(-20px) translateX(-10px);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-40px) translateX(5px);
            opacity: 0.4;
          }
        }
        .animate-float-particle {
          animation: float-particle 15s ease-in-out infinite;
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }
        .animate-reverse-spin {
          animation: spin-slow 25s linear infinite reverse;
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-shift {
          background-size: 200% auto;
          animation: gradient-shift 4s ease infinite;
        }
        
        @keyframes voice-flow {
          from { stroke-dashoffset: 1000; }
          to { stroke-dashoffset: 0; }
        }
        .animate-voice-flow {
          stroke-dasharray: 50 50;
          animation: voice-flow 10s linear infinite;
        }
        
        @keyframes dash {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -100; }
        }
        .animate-dash {
          animation: dash 10s linear infinite;
        }
        .animate-dash-reverse {
          animation: dash 10s linear infinite reverse;
        }
        
        @keyframes voice-bar {
          0%, 100% { height: 8px; }
          50% { height: 24px; }
        }
        .animate-voice-bar {
          animation: voice-bar 0.5s ease-in-out infinite;
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
