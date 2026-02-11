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
  Calendar,
  ChevronRight,
  ChevronLeft,
  Zap,
  MessageCircle,
  Headphones,
  FileCheck,
  Server,
  Eye,
  TrendingUp,
  DollarSign,
  Building2,
  Stethoscope,
  Package,
  CreditCard,
  BookOpen,
  Target,
  PieChart,
  BarChart3,
  HelpCircle,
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
// INDUSTRY DATA
// =====================================================

interface IndustryData {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  colorClass: string;
  bgGradient: string;
  tagline: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string; description: string }[];
  useCases: string[];
  integrations: { name: string; icon: React.ComponentType<{ className?: string }> }[];
  conversation: { role: "ai" | "user"; message: string }[];
  spotlight: { company: string; quote: string; role: string };
}

const industries: IndustryData[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: Heart,
    color: "#ec4899",
    colorClass: "pink",
    bgGradient: "from-pink-500/10 via-rose-500/5 to-transparent",
    tagline: "Compassionate care, automated efficiency",
    challenge: "Healthcare providers struggle with overwhelming call volumes, long patient wait times, and staff burnout. Appointment no-shows cost the industry billions annually while patients face barriers to timely care access.",
    solution: "Lena handles appointment scheduling, prescription refills, and patient triage with HIPAA-compliant empathy. Our AI understands medical terminology and routes urgent cases appropriately while maintaining the human touch patients need.",
    metrics: [
      { label: "Patient Satisfaction", value: "95%", description: "Patients rate AI interactions as helpful" },
      { label: "No-show Reduction", value: "40%", description: "Decrease in missed appointments" },
      { label: "Call Resolution", value: "87%", description: "Issues resolved without human transfer" },
    ],
    useCases: ["Appointment Scheduling", "Prescription Refills", "Insurance Verification", "Post-visit Follow-ups"],
    integrations: [
      { name: "Epic", icon: FileCheck },
      { name: "Cerner", icon: Server },
      { name: "Zoom Health", icon: MessageCircle },
    ],
    conversation: [
      { role: "ai", message: "Good morning! This is Lena from Riverside Medical. How can I help you today?" },
      { role: "user", message: "I need to schedule a follow-up with Dr. Chen." },
      { role: "ai", message: "I'd be happy to help you schedule that. I see your last visit was for your annual checkup. Dr. Chen has availability Thursday at 2pm or Friday at 10am. Which works better?" },
    ],
    spotlight: { company: "Regional Health Network", quote: "Lena reduced our call center burden by 60% while improving patient satisfaction scores.", role: "Chief Operations Officer" },
  },
  {
    id: "logistics",
    name: "Logistics",
    icon: Truck,
    color: "#06b6d4",
    colorClass: "cyan",
    bgGradient: "from-cyan-500/10 via-blue-500/5 to-transparent",
    tagline: "Every package tracked, every question answered",
    challenge: "Logistics companies handle thousands of 'Where is my package?' calls daily. Real-time tracking updates, delivery rescheduling, and exception handling overwhelm support teams, especially during peak seasons.",
    solution: "Lena integrates with your tracking systems to provide instant, accurate delivery updates. Customers can reschedule deliveries, report issues, and get proactive notifications—all through natural conversation.",
    metrics: [
      { label: "Faster Resolution", value: "60%", description: "Reduction in average handle time" },
      { label: "WISMO Calls", value: "75%", description: "Automated without human intervention" },
      { label: "Customer Effort", value: "-45%", description: "Decrease in customer effort score" },
    ],
    useCases: ["Delivery Tracking", "Rescheduling", "Route Updates", "Exception Handling"],
    integrations: [
      { name: "FedEx API", icon: Package },
      { name: "Shippo", icon: Globe },
      { name: "Twilio", icon: Phone },
    ],
    conversation: [
      { role: "ai", message: "Hi! This is Lena from Swift Logistics. How can I assist you today?" },
      { role: "user", message: "Where's my package? Order number 58291." },
      { role: "ai", message: "I found your package! It's currently out for delivery and expected between 2-4pm today. Would you like me to send you a text when it's delivered, or do you need to change the delivery instructions?" },
    ],
    spotlight: { company: "National Courier Service", quote: "Peak season used to mean 100+ temp hires. Now Lena handles the surge seamlessly.", role: "VP of Customer Experience" },
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    icon: ShoppingBag,
    color: "#8b5cf6",
    colorClass: "purple",
    bgGradient: "from-purple-500/10 via-violet-500/5 to-transparent",
    tagline: "24/7 shopping assistance that converts",
    challenge: "Online shoppers expect instant support, but scaling human agents for peaks is expensive. Abandoned carts, return queries, and product questions pile up, leaving revenue on the table.",
    solution: "Lena acts as your always-on shopping assistant. From product recommendations to order status and returns, customers get immediate help that drives conversions and loyalty.",
    metrics: [
      { label: "Cost Reduction", value: "40%", description: "Savings on customer support costs" },
      { label: "Cart Recovery", value: "28%", description: "Abandoned carts recovered via follow-up" },
      { label: "CSAT Score", value: "4.7/5", description: "Average customer satisfaction rating" },
    ],
    useCases: ["Order Status", "Returns & Refunds", "Product Recommendations", "Size & Fit Guidance"],
    integrations: [
      { name: "Shopify", icon: ShoppingBag },
      { name: "Stripe", icon: CreditCard },
      { name: "Klaviyo", icon: MessageCircle },
    ],
    conversation: [
      { role: "ai", message: "Welcome to StyleHouse! I'm Lena. Looking for something specific today?" },
      { role: "user", message: "I want to return a jacket. It's too small." },
      { role: "ai", message: "I'm sorry the fit wasn't right! I can help with that return. Based on your purchase, you might prefer a size up. Would you like me to start the return and reserve the larger size for you?" },
    ],
    spotlight: { company: "Fashion Direct", quote: "Lena handles 80% of our support tickets and actually increased our repeat purchase rate.", role: "Head of E-commerce" },
  },
  {
    id: "finance",
    name: "Financial Services",
    icon: Banknote,
    color: "#10b981",
    colorClass: "emerald",
    bgGradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
    tagline: "Bank-grade security, instant service",
    challenge: "Financial institutions must balance strict security requirements with customer demands for instant service. Fraud alerts, account inquiries, and application status calls create massive volumes.",
    solution: "Lena provides PCI-DSS compliant voice assistance for balance inquiries, fraud detection, and loan applications. Multi-factor authentication keeps accounts secure while customers get immediate answers.",
    metrics: [
      { label: "System Uptime", value: "99.9%", description: "Enterprise-grade reliability" },
      { label: "Fraud Detection", value: "95%", description: "Suspicious activity identified" },
      { label: "Application Time", value: "-50%", description: "Faster loan applications" },
    ],
    useCases: ["Account Inquiries", "Fraud Alerts", "Loan Applications", "Payment Status"],
    integrations: [
      { name: "Plaid", icon: Lock },
      { name: "Stripe", icon: CreditCard },
      { name: "Salesforce", icon: Building2 },
    ],
    conversation: [
      { role: "ai", message: "Thank you for calling First National. For security, please verify your identity using your PIN or the last 4 of your SSN." },
      { role: "user", message: "I got a fraud alert about a charge I didn't make." },
      { role: "ai", message: "I see a $459 charge at Electronics Plus in Miami from 2 hours ago. Should I block this card immediately and send you a new one, or did you authorize this purchase?" },
    ],
    spotlight: { company: "Regional Credit Union", quote: "Fraud response time went from minutes to seconds. Our members feel safer than ever.", role: "Chief Security Officer" },
  },
  {
    id: "hr",
    name: "Talent & HR",
    icon: Users,
    color: "#f59e0b",
    colorClass: "amber",
    bgGradient: "from-amber-500/10 via-orange-500/5 to-transparent",
    tagline: "Hire smarter, support better",
    challenge: "HR teams are buried in screening calls, benefits questions, and onboarding tasks. Great candidates slip away due to slow response times, while employees wait days for simple answers.",
    solution: "Lena handles initial candidate screening, schedules interviews, and answers employee benefits questions around the clock. Your HR team focuses on strategic work while routine interactions are automated.",
    metrics: [
      { label: "Time Saved", value: "75%", description: "Reduction in screening time" },
      { label: "Time-to-Hire", value: "-40%", description: "Faster from application to offer" },
      { label: "Employee Queries", value: "90%", description: "Resolved without HR intervention" },
    ],
    useCases: ["Candidate Screening", "Interview Scheduling", "Benefits Questions", "Onboarding Support"],
    integrations: [
      { name: "Workday", icon: Users },
      { name: "Greenhouse", icon: Calendar },
      { name: "BambooHR", icon: FileCheck },
    ],
    conversation: [
      { role: "ai", message: "Hi! I'm Lena from TechCorp's recruiting team. Thanks for applying to the Senior Developer role. Do you have a few minutes for some initial questions?" },
      { role: "user", message: "Sure, I have time now." },
      { role: "ai", message: "Great! First, can you tell me about your experience with React and Node.js? The role requires at least 3 years with modern JavaScript frameworks." },
    ],
    spotlight: { company: "Fast-Growth Startup", quote: "We scaled from 50 to 500 employees without adding a single recruiter. Lena made it possible.", role: "Head of People" },
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCap,
    color: "#6366f1",
    colorClass: "indigo",
    bgGradient: "from-indigo-500/10 via-blue-500/5 to-transparent",
    tagline: "Supporting learners at every step",
    challenge: "Educational institutions juggle enrollment inquiries, course registration, and student support with limited staff. International students face timezone barriers, and peak enrollment periods overwhelm admissions teams.",
    solution: "Lena assists prospective students 24/7, handles course registration queries, and provides campus information in 40+ languages. Students get instant help while staff focus on complex advising.",
    metrics: [
      { label: "Enrollment Increase", value: "35%", description: "Lift in application completion" },
      { label: "Response Time", value: "<30s", description: "Average query response" },
      { label: "Languages", value: "40+", description: "Supported for international students" },
    ],
    useCases: ["Admissions Inquiries", "Course Registration", "Financial Aid", "Campus Information"],
    integrations: [
      { name: "Canvas", icon: BookOpen },
      { name: "Ellucian", icon: Server },
      { name: "Google Workspace", icon: Calendar },
    ],
    conversation: [
      { role: "ai", message: "Welcome to State University! I'm Lena. How can I help you with your educational journey today?" },
      { role: "user", message: "I'm an international student. What are the visa requirements?" },
      { role: "ai", message: "Great question! For international students, you'll need an F-1 visa. I can walk you through the requirements: a valid passport, I-20 form (which we issue after admission), and proof of financial support. Would you like me to email you a detailed checklist?" },
    ],
    spotlight: { company: "State University System", quote: "International enrollment is up 45% since we implemented Lena for multilingual support.", role: "Director of Admissions" },
  },
];

// =====================================================
// HERO - MORPHING VISUALIZATION
// =====================================================

const HeroMorphingVisualization = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % industries.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentIndustry = industries[currentIndex];
  const IconComponent = currentIndustry.icon;

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Dynamic background that changes with industry */}
      <div 
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse at center, ${currentIndustry.color}15 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, ${currentIndustry.color}10 0%, transparent 40%)`
        }}
      />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full">
          <defs>
            <pattern id="heroGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-zinc-700" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
        </svg>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full animate-float-gentle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: currentIndustry.color,
              opacity: 0.3 + Math.random() * 0.4,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-zinc-400">6 Industries, One Platform</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                <span className="text-zinc-400">Every Industry.</span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  One Voice.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-xl text-zinc-400 mb-8 max-w-xl mx-auto lg:mx-0">
                Transforming how industries connect with their customers through intelligent voice AI that understands context, speaks naturally, and delivers results.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a 
                  href="#industries" 
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                >
                  Explore Industries
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#calculator" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  Calculate ROI
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Morphing icon visualization */}
          <div className="relative flex justify-center">
            <ScrollReveal delay={200}>
              <div 
                className="relative w-80 h-80 md:w-96 md:h-96 rounded-full flex items-center justify-center"
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              >
                {/* Outer rings */}
                <div className="absolute inset-0 rounded-full border border-dashed border-white/10 animate-spin-slow" style={{ animationDuration: '60s' }} />
                <div className="absolute inset-4 rounded-full border border-white/5" />
                <div className="absolute inset-8 rounded-full border border-dashed border-white/10 animate-reverse-spin" style={{ animationDuration: '45s' }} />
                
                {/* Inner glow */}
                <div 
                  className="absolute inset-16 rounded-full transition-all duration-1000"
                  style={{
                    background: `radial-gradient(circle, ${currentIndustry.color}30 0%, ${currentIndustry.color}10 50%, transparent 70%)`
                  }}
                />
                
                {/* Main icon container */}
                <div 
                  className="relative w-32 h-32 rounded-2xl flex items-center justify-center transition-all duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${currentIndustry.color}20 0%, ${currentIndustry.color}05 100%)`,
                    boxShadow: `0 0 60px ${currentIndustry.color}30`,
                    border: `1px solid ${currentIndustry.color}30`,
                  }}
                >
                  <IconComponent 
                    className="w-16 h-16 transition-all duration-500" 
                    style={{ color: currentIndustry.color }}
                  />
                </div>

                {/* Floating industry indicators */}
                {industries.map((industry, i) => {
                  const angle = (i * 60 - 90) * (Math.PI / 180);
                  const radius = 160;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const isActive = i === currentIndex;
                  const IndustryIcon = industry.icon;

                  return (
                    <button
                      key={industry.id}
                      onClick={() => setCurrentIndex(i)}
                      className={`absolute w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isActive 
                          ? 'scale-110 shadow-lg' 
                          : 'opacity-50 hover:opacity-80 hover:scale-105'
                      }`}
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                        background: isActive ? `${industry.color}20` : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${isActive ? industry.color : 'rgba(255,255,255,0.1)'}`,
                        boxShadow: isActive ? `0 0 20px ${industry.color}40` : 'none',
                      }}
                    >
                      <IndustryIcon className="w-5 h-5" style={{ color: industry.color }} />
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Industry name tag */}
            <div 
              className="absolute bottom-0 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 transition-all duration-500"
            >
              <div className="text-center">
                <div className="text-lg font-bold text-white mb-1">{currentIndustry.name}</div>
                <div className="text-sm text-zinc-400">{currentIndustry.tagline}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// INDUSTRY DEEP DIVES - TABBED EXPERIENCE
// =====================================================

const IndustryDeepDives = () => {
  const [activeIndustry, setActiveIndustry] = useState(industries[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleIndustryChange = (industry: IndustryData) => {
    if (industry.id === activeIndustry.id) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndustry(industry);
      setIsTransitioning(false);
    }, 200);
  };

  const IconComponent = activeIndustry.icon;

  return (
    <section id="industries" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Deep Dive Into Your Industry
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Discover how voice AI transforms specific challenges into competitive advantages
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Vertical tabs */}
          <ScrollReveal delay={100}>
            <div className="lg:sticky lg:top-24 space-y-2">
              {industries.map((industry) => {
                const IndustryIcon = industry.icon;
                const isActive = industry.id === activeIndustry.id;
                
                return (
                  <button
                    key={industry.id}
                    onClick={() => handleIndustryChange(industry)}
                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 text-left ${
                      isActive
                        ? 'bg-white/10 border-l-4'
                        : 'bg-white/5 hover:bg-white/8 border-l-4 border-transparent'
                    }`}
                    style={{
                      borderLeftColor: isActive ? industry.color : 'transparent',
                    }}
                  >
                    <div 
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                        isActive ? 'scale-110' : ''
                      }`}
                      style={{
                        background: `${industry.color}20`,
                      }}
                    >
                      <IndustryIcon className="w-5 h-5" style={{ color: industry.color }} />
                    </div>
                    <div>
                      <div className={`font-semibold ${isActive ? 'text-white' : 'text-zinc-400'}`}>
                        {industry.name}
                      </div>
                      {isActive && (
                        <div className="text-xs text-zinc-500 mt-0.5">{industry.tagline}</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Content area */}
          <div 
            className={`transition-all duration-200 ${
              isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
            }`}
          >
            {/* Industry hero */}
            <div 
              className="rounded-2xl p-8 md:p-12 mb-8 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${activeIndustry.color}10 0%, transparent 50%)`,
                border: `1px solid ${activeIndustry.color}20`,
              }}
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-30">
                <svg className="w-full h-full">
                  <defs>
                    <pattern id={`grid-${activeIndustry.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="1" fill={activeIndustry.color} opacity="0.3" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-${activeIndustry.id})`} />
                </svg>
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center"
                    style={{ 
                      background: `${activeIndustry.color}20`,
                      boxShadow: `0 0 30px ${activeIndustry.color}30`,
                    }}
                  >
                    <IconComponent className="w-8 h-8" style={{ color: activeIndustry.color }} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-white">{activeIndustry.name}</h3>
                    <p className="text-zinc-400">{activeIndustry.tagline}</p>
                  </div>
                </div>

                {/* Metrics row */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  {activeIndustry.metrics.map((metric, i) => (
                    <div 
                      key={i}
                      className="bg-black/20 rounded-xl p-5 backdrop-blur-sm border border-white/5"
                    >
                      <div 
                        className="text-4xl font-bold mb-1"
                        style={{ color: activeIndustry.color }}
                      >
                        {metric.value}
                      </div>
                      <div className="text-white font-medium">{metric.label}</div>
                      <div className="text-xs text-zinc-500 mt-1">{metric.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Challenge & Solution */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-red-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white">The Challenge</h4>
                </div>
                <p className="text-zinc-400 leading-relaxed">{activeIndustry.challenge}</p>
              </div>
              
              <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${activeIndustry.color}15` }}
                  >
                    <Sparkles className="w-5 h-5" style={{ color: activeIndustry.color }} />
                  </div>
                  <h4 className="text-lg font-semibold text-white">The Solution</h4>
                </div>
                <p className="text-zinc-400 leading-relaxed">{activeIndustry.solution}</p>
              </div>
            </div>

            {/* Live conversation example */}
            <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${activeIndustry.color}15` }}
                >
                  <MessageCircle className="w-5 h-5" style={{ color: activeIndustry.color }} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">Live Example</h4>
                  <p className="text-xs text-zinc-500">See how Lena handles real conversations</p>
                </div>
              </div>

              <div className="space-y-4">
                {activeIndustry.conversation.map((msg, i) => (
                  <div 
                    key={i}
                    className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div 
                      className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                        msg.role === 'ai'
                          ? 'bg-white/5 rounded-bl-md'
                          : 'rounded-br-md'
                      }`}
                      style={{
                        background: msg.role === 'user' ? `${activeIndustry.color}20` : undefined,
                      }}
                    >
                      <div className="text-xs font-medium mb-1" style={{ color: msg.role === 'ai' ? activeIndustry.color : 'white' }}>
                        {msg.role === 'ai' ? 'Lena' : 'Customer'}
                      </div>
                      <p className="text-zinc-300">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Use cases & Integrations */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
                <h4 className="text-lg font-semibold text-white mb-4">Key Use Cases</h4>
                <div className="flex flex-wrap gap-2">
                  {activeIndustry.useCases.map((uc) => (
                    <span 
                      key={uc}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium"
                      style={{
                        background: `${activeIndustry.color}15`,
                        color: activeIndustry.color,
                        border: `1px solid ${activeIndustry.color}30`,
                      }}
                    >
                      {uc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
                <h4 className="text-lg font-semibold text-white mb-4">Integrations</h4>
                <div className="flex gap-3">
                  {activeIndustry.integrations.map((int) => {
                    const IntIcon = int.icon;
                    return (
                      <div 
                        key={int.name}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10"
                      >
                        <IntIcon className="w-4 h-4 text-zinc-400" />
                        <span className="text-sm text-zinc-300">{int.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Customer spotlight */}
            <div 
              className="rounded-xl p-6 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${activeIndustry.color}08 0%, transparent 100%)`,
                border: `1px solid ${activeIndustry.color}20`,
              }}
            >
              <div className="flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${activeIndustry.color}20` }}
                >
                  <Building2 className="w-6 h-6" style={{ color: activeIndustry.color }} />
                </div>
                <div>
                  <p className="text-lg text-zinc-200 italic mb-3">"{activeIndustry.spotlight.quote}"</p>
                  <div>
                    <div className="text-white font-semibold">{activeIndustry.spotlight.company}</div>
                    <div className="text-sm text-zinc-500">{activeIndustry.spotlight.role}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// CROSS-INDUSTRY INSIGHTS
// =====================================================

const CrossIndustryInsights = () => {
  const [hoveredBenefit, setHoveredBenefit] = useState<string | null>(null);

  const universalBenefits = [
    { 
      id: 'availability', 
      label: '24/7 Availability', 
      icon: Clock,
      stats: {
        healthcare: '40% after-hours calls handled',
        logistics: 'Peak season coverage maintained',
        ecommerce: '35% sales from off-hours',
        finance: 'Fraud alerts any time',
        hr: 'Global candidate screening',
        education: 'International student support',
      }
    },
    { 
      id: 'cost', 
      label: 'Cost Reduction', 
      icon: TrendingUp,
      stats: {
        healthcare: '50% lower cost-per-call',
        logistics: '60% reduction in support costs',
        ecommerce: '40% customer service savings',
        finance: '45% operational savings',
        hr: '75% screening cost reduction',
        education: '55% admin cost savings',
      }
    },
    { 
      id: 'satisfaction', 
      label: 'Customer Satisfaction', 
      icon: Heart,
      stats: {
        healthcare: '95% patient satisfaction',
        logistics: '4.6/5 delivery experience',
        ecommerce: '4.7/5 CSAT score',
        finance: '92% trust rating',
        hr: '88% candidate experience',
        education: '90% student satisfaction',
      }
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Universal Benefits
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Some advantages transcend industry boundaries. Hover to see industry-specific impact.
            </p>
          </div>
        </ScrollReveal>

        {/* Network visualization */}
        <div className="relative">
          {/* Center hub */}
          <div className="flex justify-center mb-16">
            <ScrollReveal delay={100}>
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center border border-white/10">
                  <Globe className="w-12 h-12 text-cyan-400" />
                </div>
                <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping-slow" />
              </div>
            </ScrollReveal>
          </div>

          {/* Benefit cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {universalBenefits.map((benefit, i) => {
              const BenefitIcon = benefit.icon;
              const isHovered = hoveredBenefit === benefit.id;
              
              return (
                <ScrollReveal key={benefit.id} delay={i * 100}>
                  <div
                    className={`relative rounded-2xl p-6 transition-all duration-300 cursor-pointer ${
                      isHovered ? 'bg-white/10 scale-105' : 'bg-white/5 hover:bg-white/8'
                    }`}
                    style={{
                      border: `1px solid ${isHovered ? 'rgba(6,182,212,0.3)' : 'rgba(255,255,255,0.1)'}`,
                    }}
                    onMouseEnter={() => setHoveredBenefit(benefit.id)}
                    onMouseLeave={() => setHoveredBenefit(null)}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                        <BenefitIcon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{benefit.label}</h3>
                    </div>

                    {/* Industry stats on hover */}
                    <div className={`space-y-2 transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-70'}`}>
                      {industries.slice(0, 3).map((industry) => {
                        const stat = benefit.stats[industry.id as keyof typeof benefit.stats];
                        return (
                          <div key={industry.id} className="flex items-center gap-2 text-sm">
                            <div 
                              className="w-2 h-2 rounded-full"
                              style={{ background: industry.color }}
                            />
                            <span className="text-zinc-400">{industry.name}:</span>
                            <span className="text-zinc-200">{stat}</span>
                          </div>
                        );
                      })}
                      {isHovered && industries.slice(3).map((industry) => {
                        const stat = benefit.stats[industry.id as keyof typeof benefit.stats];
                        return (
                          <div key={industry.id} className="flex items-center gap-2 text-sm animate-fade-in">
                            <div 
                              className="w-2 h-2 rounded-full"
                              style={{ background: industry.color }}
                            />
                            <span className="text-zinc-400">{industry.name}:</span>
                            <span className="text-zinc-200">{stat}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Connection line to center */}
                    <div 
                      className={`absolute -top-8 left-1/2 w-px h-8 bg-gradient-to-b from-transparent via-cyan-500/30 to-cyan-500/50 transition-opacity ${
                        isHovered ? 'opacity-100' : 'opacity-30'
                      }`}
                    />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// COMPLIANCE MATRIX
// =====================================================

const ComplianceMatrix = () => {
  const [hoveredCert, setHoveredCert] = useState<string | null>(null);

  const certifications = [
    { id: 'iso27001', name: 'ISO 27001', description: 'International security management standard', color: '#06b6d4' },
    { id: 'soc2', name: 'SOC 2', description: 'Service organization security controls', color: '#8b5cf6' },
    { id: 'gdpr', name: 'GDPR', description: 'European data protection regulation', color: '#ec4899' },
    { id: 'hipaa', name: 'HIPAA', description: 'US healthcare data protection', color: '#10b981' },
    { id: 'ccpa', name: 'CCPA', description: 'California consumer privacy act', color: '#f59e0b' },
    { id: 'pcidss', name: 'PCI DSS', description: 'Payment card industry data security', color: '#6366f1' },
  ];

  const industryCompliance: Record<string, string[]> = {
    healthcare: ['iso27001', 'soc2', 'gdpr', 'hipaa'],
    logistics: ['iso27001', 'soc2', 'gdpr'],
    ecommerce: ['iso27001', 'soc2', 'gdpr', 'ccpa', 'pcidss'],
    finance: ['iso27001', 'soc2', 'gdpr', 'ccpa', 'pcidss'],
    hr: ['iso27001', 'soc2', 'gdpr', 'ccpa'],
    education: ['iso27001', 'soc2', 'gdpr'],
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">Enterprise-Grade Compliance</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Compliance Matrix
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              We maintain the certifications your industry requires. Hover over a certification to learn more.
            </p>
          </div>
        </ScrollReveal>

        {/* Matrix table */}
        <ScrollReveal delay={100}>
          <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[200px_repeat(6,1fr)] bg-zinc-900/80 border-b border-zinc-800">
              <div className="p-4 font-semibold text-white">Industry</div>
              {certifications.map((cert) => (
                <div 
                  key={cert.id}
                  className="p-4 text-center relative cursor-pointer group"
                  onMouseEnter={() => setHoveredCert(cert.id)}
                  onMouseLeave={() => setHoveredCert(null)}
                >
                  <div 
                    className="text-sm font-semibold transition-colors"
                    style={{ color: hoveredCert === cert.id ? cert.color : '#a1a1aa' }}
                  >
                    {cert.name}
                  </div>
                  
                  {/* Tooltip */}
                  {hoveredCert === cert.id && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-xs text-zinc-300 whitespace-nowrap z-10 animate-fade-in">
                      {cert.description}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Rows */}
            {industries.map((industry) => {
              const IndustryIcon = industry.icon;
              const compliance = industryCompliance[industry.id];
              
              return (
                <div 
                  key={industry.id}
                  className="grid grid-cols-[200px_repeat(6,1fr)] border-b border-zinc-800/50 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <div className="p-4 flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: `${industry.color}20` }}
                    >
                      <IndustryIcon className="w-4 h-4" style={{ color: industry.color }} />
                    </div>
                    <span className="font-medium text-white">{industry.name}</span>
                  </div>
                  
                  {certifications.map((cert) => {
                    const hasCompliance = compliance.includes(cert.id);
                    return (
                      <div key={cert.id} className="p-4 flex items-center justify-center">
                        {hasCompliance ? (
                          <div 
                            className="w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ background: `${cert.color}20` }}
                          >
                            <Check className="w-4 h-4" style={{ color: cert.color }} />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-zinc-800/50 flex items-center justify-center">
                            <div className="w-2 h-0.5 bg-zinc-600 rounded" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* All certifications note */}
        <ScrollReveal delay={200}>
          <div className="mt-6 text-center text-zinc-500 text-sm">
            All certifications are maintained and audited annually. SOC 2 Type II reports available upon request.
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// INDUSTRY ROI CALCULATOR
// =====================================================

const IndustryCalculator = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]);
  const [metrics, setMetrics] = useState({
    volume: 1000,
    currentCost: 15,
    avgDuration: 5,
  });

  // Industry-specific multipliers and labels
  const industryLabels: Record<string, { volumeLabel: string; volumeUnit: string; benchmark: string }> = {
    healthcare: { volumeLabel: 'Monthly patient calls', volumeUnit: 'calls', benchmark: 'Top 20% of clinics handle 2000+ calls' },
    logistics: { volumeLabel: 'Daily tracking inquiries', volumeUnit: 'inquiries', benchmark: 'Peak season averages 3x normal volume' },
    ecommerce: { volumeLabel: 'Monthly support tickets', volumeUnit: 'tickets', benchmark: 'Best-in-class handle 5000+ monthly' },
    finance: { volumeLabel: 'Monthly customer calls', volumeUnit: 'calls', benchmark: 'Leading banks automate 70%+ of calls' },
    hr: { volumeLabel: 'Monthly candidate screens', volumeUnit: 'screens', benchmark: 'High-growth companies screen 500+' },
    education: { volumeLabel: 'Enrollment inquiries/month', volumeUnit: 'inquiries', benchmark: 'Peak enrollment sees 4x volume' },
  };

  const labels = industryLabels[selectedIndustry.id];
  
  // Calculate savings
  const currentMonthlyCost = metrics.volume * (metrics.avgDuration / 60) * metrics.currentCost;
  const aiMonthlyCost = metrics.volume * 0.50 * metrics.avgDuration; // $0.50 per minute
  const monthlySavings = currentMonthlyCost - aiMonthlyCost;
  const savingsPercent = ((monthlySavings / currentMonthlyCost) * 100).toFixed(0);
  const yearlySavings = monthlySavings * 12;

  return (
    <section id="calculator" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
              <PieChart className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-400">ROI Calculator</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Calculate Your Savings
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              See industry-specific ROI projections based on your actual metrics
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-8">
            {/* Industry selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-zinc-400 mb-3">Select your industry</label>
              <div className="flex flex-wrap gap-2">
                {industries.map((industry) => {
                  const IndustryIcon = industry.icon;
                  const isSelected = industry.id === selectedIndustry.id;
                  
                  return (
                    <button
                      key={industry.id}
                      onClick={() => setSelectedIndustry(industry)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                        isSelected
                          ? 'bg-white/10'
                          : 'bg-white/5 hover:bg-white/8'
                      }`}
                      style={{
                        border: `1px solid ${isSelected ? industry.color : 'rgba(255,255,255,0.1)'}`,
                      }}
                    >
                      <IndustryIcon className="w-4 h-4" style={{ color: industry.color }} />
                      <span className={isSelected ? 'text-white' : 'text-zinc-400'}>{industry.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inputs */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">{labels.volumeLabel}</label>
                <input
                  type="number"
                  value={metrics.volume}
                  onChange={(e) => setMetrics({ ...metrics, volume: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                />
                <p className="text-xs text-zinc-500 mt-2">{labels.benchmark}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Current cost per agent hour ($)</label>
                <input
                  type="number"
                  value={metrics.currentCost}
                  onChange={(e) => setMetrics({ ...metrics, currentCost: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                />
                <p className="text-xs text-zinc-500 mt-2">Include benefits & overhead</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Average interaction (minutes)</label>
                <input
                  type="number"
                  value={metrics.avgDuration}
                  onChange={(e) => setMetrics({ ...metrics, avgDuration: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                />
                <p className="text-xs text-zinc-500 mt-2">Time spent per {labels.volumeUnit.slice(0, -1)}</p>
              </div>
            </div>

            {/* Results */}
            <div 
              className="rounded-xl p-6 mb-6"
              style={{
                background: `linear-gradient(135deg, ${selectedIndustry.color}10 0%, transparent 100%)`,
                border: `1px solid ${selectedIndustry.color}30`,
              }}
            >
              <div className="grid md:grid-cols-4 gap-6">
                <div>
                  <div className="text-sm text-zinc-400 mb-1">Current Monthly Cost</div>
                  <div className="text-2xl font-bold text-zinc-300">
                    ${currentMonthlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-zinc-400 mb-1">With Lena</div>
                  <div className="text-2xl font-bold" style={{ color: selectedIndustry.color }}>
                    ${aiMonthlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-zinc-400 mb-1">Monthly Savings</div>
                  <div className="text-2xl font-bold text-emerald-400">
                    ${monthlySavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    <span className="text-sm ml-1">({savingsPercent}%)</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-zinc-400 mb-1">Annual Savings</div>
                  <div className="text-3xl font-bold text-white">
                    ${yearlySavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison bar */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-zinc-400">Human Team Cost</span>
                  <span className="text-zinc-300">${currentMonthlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</span>
                </div>
                <div className="h-4 rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-zinc-400">Lena AI Cost</span>
                  <span className="text-zinc-300">${aiMonthlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</span>
                </div>
                <div className="h-4 rounded-full bg-zinc-800 overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500" 
                    style={{ 
                      width: `${(aiMonthlyCost / currentMonthlyCost) * 100}%`,
                      background: `linear-gradient(90deg, ${selectedIndustry.color}, ${selectedIndustry.color}80)`,
                    }} 
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// FIND YOUR FIT - QUIZ CTA
// =====================================================

const FindYourFitCTA = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ industry?: string; challenge?: string; size?: string }>({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "What industry are you in?",
      options: industries.map(i => ({ value: i.id, label: i.name, icon: i.icon, color: i.color })),
    },
    {
      question: "What's your biggest communication challenge?",
      options: [
        { value: 'volume', label: 'High call volume', icon: Phone, color: '#06b6d4' },
        { value: 'hours', label: 'After-hours support', icon: Clock, color: '#8b5cf6' },
        { value: 'cost', label: 'Support costs', icon: DollarSign, color: '#ec4899' },
        { value: 'quality', label: 'Inconsistent quality', icon: Target, color: '#10b981' },
      ],
    },
    {
      question: "What's your team size?",
      options: [
        { value: 'small', label: '1-10 agents', icon: Users, color: '#06b6d4' },
        { value: 'medium', label: '11-50 agents', icon: Users, color: '#8b5cf6' },
        { value: 'large', label: '51-200 agents', icon: Building2, color: '#ec4899' },
        { value: 'enterprise', label: '200+ agents', icon: Globe, color: '#10b981' },
      ],
    },
  ];

  const handleAnswer = (value: string) => {
    const keys = ['industry', 'challenge', 'size'] as const;
    setAnswers({ ...answers, [keys[step]]: value });
    
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = () => {
    const industry = industries.find(i => i.id === answers.industry) || industries[0];
    const sizeMultiplier = answers.size === 'enterprise' ? 500000 : answers.size === 'large' ? 150000 : answers.size === 'medium' ? 50000 : 15000;
    
    return {
      industry,
      savings: sizeMultiplier,
      percentile: answers.size === 'enterprise' ? 'top 5%' : answers.size === 'large' ? 'top 15%' : 'top 30%',
    };
  };

  const result = getResult();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10" />
      
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          {!showResult ? (
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-8 md:p-12 backdrop-blur-sm">
              {/* Progress */}
              <div className="flex items-center gap-2 mb-8">
                {questions.map((_, i) => (
                  <div 
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      i <= step ? 'bg-gradient-to-r from-cyan-500 to-purple-500' : 'bg-zinc-700'
                    }`}
                  />
                ))}
              </div>

              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
                  <HelpCircle className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-purple-400">Step {step + 1} of {questions.length}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  {questions[step].question}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {questions[step].options.map((option) => {
                  const OptionIcon = option.icon;
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ background: `${option.color}20` }}
                      >
                        <OptionIcon className="w-6 h-6" style={{ color: option.color }} />
                      </div>
                      <span className="font-medium text-white">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-8 md:p-12 backdrop-blur-sm text-center">
              <div className="mb-8">
                <div 
                  className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6"
                  style={{ background: `${result.industry.color}20`, boxShadow: `0 0 40px ${result.industry.color}30` }}
                >
                  <Sparkles className="w-10 h-10" style={{ color: result.industry.color }} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Your Personalized Insight
                </h2>
                <p className="text-xl text-zinc-400">
                  Based on {result.industry.name} companies like yours
                </p>
              </div>

              <div 
                className="rounded-xl p-6 mb-8"
                style={{
                  background: `linear-gradient(135deg, ${result.industry.color}10 0%, transparent 100%)`,
                  border: `1px solid ${result.industry.color}30`,
                }}
              >
                <div className="text-4xl font-bold text-white mb-2">
                  ${result.savings.toLocaleString()}+
                </div>
                <div className="text-zinc-400">Estimated annual savings</div>
                <div className="mt-4 text-sm" style={{ color: result.industry.color }}>
                  You'd be in the {result.percentile} of {result.industry.name} companies using voice AI
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
                >
                  Get Your Custom Quote
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => { setStep(0); setAnswers({}); setShowResult(false); }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all"
                >
                  Start Over
                </button>
              </div>
            </div>
          )}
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
      
      <HeroMorphingVisualization />
      <IndustryDeepDives />
      <CrossIndustryInsights />
      <ComplianceMatrix />
      <IndustryCalculator />
      <FindYourFitCTA />
      
      <Footer />

      {/* Custom animations */}
      <style>{`
        @keyframes float-gentle {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(10px, -10px); }
        }
        .animate-float-gentle {
          animation: float-gentle 6s ease-in-out infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }
        .animate-reverse-spin {
          animation: spin-slow 45s linear infinite reverse;
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.5; }
          75%, 100% { transform: scale(1.5); opacity: 0; }
        }
        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
