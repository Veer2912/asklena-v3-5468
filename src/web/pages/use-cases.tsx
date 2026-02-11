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
  MessageSquare,
  Moon,
  Package,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Globe,
  Languages,
  Shield,
  Award,
  Trophy,
  Target,
  Heart,
  Building2,
  Briefcase,
  GraduationCap,
  Truck,
  CreditCard,
  Stethoscope,
  Play,
  Pause,
  Volume2,
  Mic,
  Bot,
  CircleDot,
  ChevronDown,
} from "lucide-react";

// =====================================================
// UTILITY HOOKS & COMPONENTS
// =====================================================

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
// HERO - "IMAGINE THE POSSIBILITIES"
// Day-to-night timeline showing AI handling everything
// =====================================================

const PossibilitiesHero = () => {
  const [timeProgress, setTimeProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeProgress((prev) => (prev + 0.5) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Time-based gradient (dawn to dusk)
  const skyGradient = `linear-gradient(to bottom, 
    ${timeProgress < 25 ? 'rgb(45, 55, 72)' : timeProgress < 50 ? 'rgb(56, 189, 248)' : timeProgress < 75 ? 'rgb(251, 146, 60)' : 'rgb(30, 41, 59)'} 0%,
    ${timeProgress < 25 ? 'rgb(251, 191, 36)' : timeProgress < 50 ? 'rgb(147, 197, 253)' : timeProgress < 75 ? 'rgb(217, 70, 239)' : 'rgb(15, 23, 42)'} 50%,
    ${timeProgress < 25 ? 'rgb(30, 41, 59)' : timeProgress < 50 ? 'rgb(219, 234, 254)' : timeProgress < 75 ? 'rgb(30, 41, 59)' : 'rgb(3, 7, 18)'} 100%
  )`;

  const scenarios = [
    { time: "7:00 AM", icon: Calendar, label: "Appointment Booking", desc: "Dr. Chen's office" },
    { time: "10:30 AM", icon: Headphones, label: "Support Call", desc: "Order inquiry" },
    { time: "2:00 PM", icon: UserCheck, label: "Lead Qualification", desc: "Enterprise prospect" },
    { time: "6:00 PM", icon: Package, label: "Order Update", desc: "Delivery tracking" },
    { time: "11:00 PM", icon: Moon, label: "After-Hours", desc: "Emergency support" },
  ];

  const currentScenario = Math.floor((timeProgress / 100) * scenarios.length) % scenarios.length;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated sky background */}
      <div 
        className="absolute inset-0 transition-all duration-1000"
        style={{ background: skyGradient }}
      />
      
      {/* Stars (visible at night) */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${timeProgress > 70 || timeProgress < 25 ? 'opacity-100' : 'opacity-0'}`}>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Sun/Moon */}
      <div 
        className="absolute w-20 h-20 rounded-full transition-all duration-500"
        style={{
          background: timeProgress > 70 || timeProgress < 25 
            ? 'radial-gradient(circle, #f8fafc 0%, #94a3b8 100%)' 
            : 'radial-gradient(circle, #fbbf24 0%, #f97316 100%)',
          boxShadow: timeProgress > 70 || timeProgress < 25 
            ? '0 0 60px rgba(248, 250, 252, 0.3)' 
            : '0 0 80px rgba(251, 191, 36, 0.5)',
          left: `${20 + timeProgress * 0.6}%`,
          top: `${30 + Math.sin(timeProgress / 100 * Math.PI) * -20}%`,
        }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/80" />

      {/* Timeline Track */}
      <div className="absolute bottom-32 left-0 right-0 px-8 md:px-16">
        <div className="relative max-w-5xl mx-auto">
          {/* Track line */}
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-white/10" />
          <div 
            className="absolute top-6 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300"
            style={{ width: `${timeProgress}%` }}
          />
          
          {/* Scenario markers */}
          <div className="flex justify-between">
            {scenarios.map((scenario, i) => {
              const isActive = i === currentScenario;
              const isPast = i < currentScenario;
              const Icon = scenario.icon;
              
              return (
                <div 
                  key={scenario.time}
                  className={`relative flex flex-col items-center transition-all duration-500 ${isActive ? 'scale-110' : ''}`}
                >
                  {/* Node */}
                  <div 
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      isActive 
                        ? 'bg-gradient-to-br from-cyan-500 to-purple-500 shadow-lg shadow-cyan-500/30' 
                        : isPast 
                          ? 'bg-cyan-500/20 border border-cyan-500/30' 
                          : 'bg-white/5 border border-white/10'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : isPast ? 'text-cyan-400' : 'text-zinc-500'}`} />
                  </div>
                  
                  {/* Time label */}
                  <span className={`text-xs mt-3 font-medium ${isActive ? 'text-white' : 'text-zinc-500'}`}>
                    {scenario.time}
                  </span>
                  
                  {/* Active popup */}
                  {isActive && (
                    <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 p-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 animate-fade-in">
                      <div className="text-sm font-semibold text-white">{scenario.label}</div>
                      <div className="text-xs text-zinc-400 mt-1">{scenario.desc}</div>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
                        <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white/10" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.12] mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/80">One AI. Endless Possibilities.</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6">
            <span className="block text-white/90">Imagine</span>
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              The Possibilities
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10">
            From dawn to dusk, Lena handles every customer interaction seamlessly. 
            Watch how AI transforms your entire day.
          </p>
        </ScrollReveal>

        {/* Time indicator */}
        <ScrollReveal delay={300}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
            {timeProgress < 25 && <Sunrise className="w-5 h-5 text-amber-400" />}
            {timeProgress >= 25 && timeProgress < 50 && <Sun className="w-5 h-5 text-yellow-400" />}
            {timeProgress >= 50 && timeProgress < 75 && <Sunset className="w-5 h-5 text-orange-400" />}
            {timeProgress >= 75 && <Moon className="w-5 h-5 text-slate-300" />}
            <span className="text-white font-mono">
              {scenarios[currentScenario]?.time || "12:00 PM"}
            </span>
            <span className="text-zinc-400">•</span>
            <span className="text-cyan-400">{scenarios[currentScenario]?.label}</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// SCENARIO EXPLORER - Interactive scenario builder
// =====================================================

interface Scenario {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  conversation: { role: 'customer' | 'ai'; text: string }[];
  metrics: { label: string; value: string }[];
  integrations: string[];
  flow: string[];
}

const scenarios: Scenario[] = [
  {
    id: 'support',
    title: 'Handle customer support',
    icon: Headphones,
    conversation: [
      { role: 'customer', text: "Hi, I need help with my recent order." },
      { role: 'ai', text: "Of course! I found your order #4829. It shipped yesterday and will arrive by Friday. Would you like tracking details?" },
      { role: 'customer', text: "Yes please, and can I change the delivery address?" },
      { role: 'ai', text: "I've sent the tracking link to your email. For the address change, I've updated it to your new location. You're all set!" },
    ],
    metrics: [
      { label: 'Resolution Rate', value: '94%' },
      { label: 'Avg Handle Time', value: '2.3 min' },
      { label: 'CSAT Score', value: '4.8/5' },
    ],
    integrations: ['Shopify', 'Zendesk', 'Twilio'],
    flow: ['Call Received', 'Intent Detected', 'Data Retrieved', 'Issue Resolved'],
  },
  {
    id: 'appointments',
    title: 'Book appointments automatically',
    icon: Calendar,
    conversation: [
      { role: 'customer', text: "I'd like to schedule a dental checkup." },
      { role: 'ai', text: "I'd be happy to help! Dr. Martinez has availability this Thursday at 2 PM or Friday at 10 AM. Which works better?" },
      { role: 'customer', text: "Thursday at 2 works perfectly." },
      { role: 'ai', text: "Wonderful! You're confirmed for Thursday, March 14th at 2 PM with Dr. Martinez. I'll send a confirmation text with all the details." },
    ],
    metrics: [
      { label: 'Booking Rate', value: '95%' },
      { label: 'No-Show Rate', value: '8%' },
      { label: 'Time Saved', value: '40 hrs/wk' },
    ],
    integrations: ['Calendly', 'Google Calendar', 'Zoom'],
    flow: ['Availability Checked', 'Slot Reserved', 'Confirmation Sent', 'Reminder Scheduled'],
  },
  {
    id: 'orders',
    title: 'Manage orders and deliveries',
    icon: Package,
    conversation: [
      { role: 'customer', text: "Where's my package? I ordered it 3 days ago." },
      { role: 'ai', text: "Let me check that for you, Maria. Your order is currently in transit and 20 minutes away. Would you like me to notify you when it arrives?" },
      { role: 'customer', text: "Yes, that would be great!" },
      { role: 'ai', text: "Perfect! I've set up a delivery notification for you. You'll receive a text when the driver is 5 minutes away." },
    ],
    metrics: [
      { label: 'Inquiries Handled', value: '10K/day' },
      { label: 'Live Updates', value: '100%' },
      { label: 'Escalation Rate', value: '3%' },
    ],
    integrations: ['Shopify', 'FedEx', 'UPS'],
    flow: ['Order Located', 'Status Retrieved', 'ETA Calculated', 'Updates Enabled'],
  },
  {
    id: 'leads',
    title: 'Qualify leads 24/7',
    icon: UserCheck,
    conversation: [
      { role: 'customer', text: "I'm interested in your enterprise plan." },
      { role: 'ai', text: "Great choice! To recommend the best solution, could you tell me about your team size and main use case?" },
      { role: 'customer', text: "We're a 200-person company looking for customer support automation." },
      { role: 'ai', text: "Perfect fit! Based on your needs, I'm connecting you with Sarah, our enterprise specialist. She'll reach out within the hour with a customized proposal." },
    ],
    metrics: [
      { label: 'Qualified Rate', value: '45%' },
      { label: 'Response Time', value: '<30 sec' },
      { label: 'Pipeline Value', value: '+320%' },
    ],
    integrations: ['HubSpot', 'Salesforce', 'Slack'],
    flow: ['Lead Captured', 'Questions Asked', 'Score Calculated', 'Sales Notified'],
  },
  {
    id: 'technical',
    title: 'Provide technical help',
    icon: Headphones,
    conversation: [
      { role: 'customer', text: "My internet isn't working after the storm." },
      { role: 'ai', text: "I'm sorry to hear that! Let me check your connection... I see your modem is offline. Could you try unplugging it for 30 seconds?" },
      { role: 'customer', text: "Done. Now the lights are blinking." },
      { role: 'ai', text: "Excellent! It's reconnecting now. In about 2 minutes you should be back online. I'll stay on to confirm everything works." },
    ],
    metrics: [
      { label: 'First Call Fix', value: '67%' },
      { label: 'Diagnostic Time', value: '90 sec' },
      { label: 'Tech Dispatch', value: '-40%' },
    ],
    integrations: ['ServiceNow', 'Jira', 'PagerDuty'],
    flow: ['Issue Identified', 'Diagnostics Run', 'Solution Applied', 'Fix Confirmed'],
  },
  {
    id: 'afterhours',
    title: 'Never miss an after-hours call',
    icon: Moon,
    conversation: [
      { role: 'customer', text: "Is anyone there? I have a billing emergency!" },
      { role: 'ai', text: "Hi! Even though it's 2 AM, I'm here to help. What's the billing issue you're experiencing?" },
      { role: 'customer', text: "I was charged twice for my subscription!" },
      { role: 'ai', text: "I see the duplicate charge. I've processed a refund immediately - you'll see it in 2-3 business days. Is there anything else I can help with tonight?" },
    ],
    metrics: [
      { label: 'Coverage', value: '24/7/365' },
      { label: 'Night Calls', value: '100%' },
      { label: 'Wait Time', value: '0 sec' },
    ],
    integrations: ['Stripe', 'Twilio', 'Email'],
    flow: ['Call Answered', 'Priority Assessed', 'Action Taken', 'Follow-up Scheduled'],
  },
];

const ScenarioExplorer = () => {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [conversationIndex, setConversationIndex] = useState(0);
  const activeScenario = scenarios.find(s => s.id === selectedScenario);

  useEffect(() => {
    if (activeScenario && conversationIndex < activeScenario.conversation.length) {
      const timer = setTimeout(() => {
        setConversationIndex(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [selectedScenario, conversationIndex, activeScenario]);

  const handleSelectScenario = (id: string) => {
    setSelectedScenario(id);
    setConversationIndex(0);
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#06080a]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.05)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            Explore Use Cases
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            What do you want to achieve?
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Select a scenario and watch how Lena transforms your operations
          </p>
        </ScrollReveal>

        {/* Scenario selector dropdown */}
        <ScrollReveal delay={100} className="max-w-md mx-auto mb-12">
          <div className="relative">
            <div className="flex items-center gap-3 p-1 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <span className="pl-4 text-zinc-400">I want to...</span>
              <select
                value={selectedScenario || ''}
                onChange={(e) => handleSelectScenario(e.target.value)}
                className="flex-1 px-4 py-3 bg-transparent text-white rounded-xl appearance-none cursor-pointer focus:outline-none font-medium"
              >
                <option value="" disabled>Select a use case</option>
                {scenarios.map(s => (
                  <option key={s.id} value={s.id} className="bg-[#0a0c10] text-white">
                    {s.title}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-5 h-5 text-zinc-400 mr-4 pointer-events-none" />
            </div>
          </div>
        </ScrollReveal>

        {/* Scenario quick select pills */}
        <ScrollReveal delay={150} className="flex flex-wrap justify-center gap-3 mb-16">
          {scenarios.map((s) => {
            const Icon = s.icon;
            const isActive = selectedScenario === s.id;
            return (
              <button
                key={s.id}
                onClick={() => handleSelectScenario(s.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 text-white'
                    : 'bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:border-white/[0.12] hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : ''}`} />
                <span className="text-sm font-medium">{s.title.replace(/^[a-z]/, c => c.toUpperCase())}</span>
              </button>
            );
          })}
        </ScrollReveal>

        {/* Dynamic scenario display */}
        {activeScenario && (
          <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
            {/* Conversation simulation */}
            <div className="rounded-3xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border border-white/[0.06] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Live Conversation</h3>
                  <p className="text-xs text-zinc-500">Watch AI in action</p>
                </div>
              </div>

              <div className="space-y-4 min-h-[280px]">
                {activeScenario.conversation.slice(0, conversationIndex).map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === 'customer' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                        msg.role === 'customer'
                          ? 'bg-cyan-500/20 border border-cyan-500/30 rounded-br-none'
                          : 'bg-white/[0.05] border border-white/[0.08] rounded-bl-none'
                      }`}
                    >
                      <p className={`text-sm ${msg.role === 'customer' ? 'text-cyan-100' : 'text-zinc-300'}`}>
                        {msg.text}
                      </p>
                    </div>
                  </div>
                ))}
                
                {conversationIndex < activeScenario.conversation.length && (
                  <div className="flex justify-start">
                    <div className="px-4 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.08] rounded-bl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 rounded-full bg-cyan-400/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Voice waveform */}
              <div className="mt-6 pt-6 border-t border-white/[0.06]">
                <div className="flex items-center justify-center gap-1 h-8">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-full bg-gradient-to-t from-cyan-500 to-purple-500 animate-voice-bar"
                      style={{
                        height: `${20 + Math.sin((i / 20) * Math.PI * 2) * 60}%`,
                        animationDelay: `${i * 0.05}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Metrics & Info panel */}
            <div className="space-y-6">
              {/* Metrics */}
              <div className="rounded-2xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border border-white/[0.06] p-6">
                <h4 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-4">Performance Metrics</h4>
                <div className="grid grid-cols-3 gap-4">
                  {activeScenario.metrics.map((m, i) => (
                    <div key={m.label} className="text-center">
                      <div className="text-2xl md:text-3xl font-bold text-white">{m.value}</div>
                      <div className="text-xs text-zinc-500 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Workflow */}
              <div className="rounded-2xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border border-white/[0.06] p-6">
                <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-4">How It Works</h4>
                <div className="flex items-center justify-between">
                  {activeScenario.flow.map((step, i) => (
                    <div key={step} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                          i < conversationIndex ? 'bg-purple-500/30 text-purple-300 border border-purple-500/40' : 'bg-white/5 text-zinc-500 border border-white/10'
                        }`}>
                          {i + 1}
                        </div>
                        <span className="text-[10px] text-zinc-500 mt-2 text-center max-w-16">{step}</span>
                      </div>
                      {i < activeScenario.flow.length - 1 && (
                        <div className={`w-8 h-0.5 mx-1 ${i < conversationIndex - 1 ? 'bg-purple-500/40' : 'bg-white/10'}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Integrations */}
              <div className="rounded-2xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border border-white/[0.06] p-6">
                <h4 className="text-sm font-semibold text-pink-400 uppercase tracking-wider mb-4">Integrations Used</h4>
                <div className="flex flex-wrap gap-2">
                  {activeScenario.integrations.map((int) => (
                    <span key={int} className="px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-sm text-pink-300">
                      {int}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Placeholder when no scenario selected */}
        {!activeScenario && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-zinc-600" />
            </div>
            <p className="text-zinc-500 text-lg">Select a use case above to see it in action</p>
          </div>
        )}
      </div>
    </section>
  );
};

// =====================================================
// CONVERSATION THEATER - Immersive conversation view
// =====================================================

const ConversationTheater = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentLine, setCurrentLine] = useState(0);
  const [selectedConvo, setSelectedConvo] = useState(0);

  const conversations = [
    {
      title: "Healthcare Appointment",
      lines: [
        { role: 'customer', text: "Hi, I need to reschedule my appointment with Dr. Patel.", time: "0:02" },
        { role: 'ai', text: "Of course! I see you have an appointment on March 15th at 3 PM. When would you like to reschedule?", time: "0:05", sentiment: "Helpful", language: "EN-US" },
        { role: 'customer', text: "Can I move it to the following Monday?", time: "0:09" },
        { role: 'ai', text: "Monday March 18th at 3 PM is available. I've updated your appointment. You'll receive a confirmation text shortly.", time: "0:12", sentiment: "Positive", language: "EN-US" },
      ]
    },
    {
      title: "E-commerce Support",
      lines: [
        { role: 'customer', text: "My order hasn't arrived and it's been 5 days.", time: "0:02" },
        { role: 'ai', text: "I apologize for the delay. Let me check your order... I see it's stuck at the local facility. I'm expediting it now.", time: "0:06", sentiment: "Apologetic", language: "EN-US" },
        { role: 'customer', text: "Will I get a refund for the shipping?", time: "0:10" },
        { role: 'ai', text: "Absolutely! I've credited $12.99 shipping back to your card. Your package will arrive tomorrow.", time: "0:13", sentiment: "Reassuring", language: "EN-US" },
      ]
    },
    {
      title: "Lead Qualification",
      lines: [
        { role: 'customer', text: "Estoy interesado en su plan empresarial.", time: "0:02" },
        { role: 'ai', text: "¡Excelente elección! ¿Podría decirme el tamaño de su equipo y su caso de uso principal?", time: "0:05", sentiment: "Engaging", language: "ES" },
        { role: 'customer', text: "Somos 150 personas y necesitamos automatización de soporte.", time: "0:09" },
        { role: 'ai', text: "Perfecto. Conectaré con Miguel, nuestro especialista en empresas, quien le enviará una propuesta personalizada.", time: "0:13", sentiment: "Professional", language: "ES" },
      ]
    },
  ];

  const activeConvo = conversations[selectedConvo];

  useEffect(() => {
    if (isPlaying && currentLine < activeConvo.lines.length) {
      const timer = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, currentLine, activeConvo.lines.length]);

  const handleConvoChange = (index: number) => {
    setSelectedConvo(index);
    setCurrentLine(0);
    setIsPlaying(true);
  };

  return (
    <section className="py-32 relative overflow-hidden bg-[#050608]">
      {/* Dramatic lighting */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            The Conversation Theater
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Watch AI Handle Real Conversations
          </h2>
        </ScrollReveal>

        {/* Conversation type selector */}
        <ScrollReveal delay={100} className="flex justify-center gap-4 mb-12">
          {conversations.map((c, i) => (
            <button
              key={c.title}
              onClick={() => handleConvoChange(i)}
              className={`px-5 py-2 rounded-full transition-all duration-300 ${
                selectedConvo === i
                  ? 'bg-white/10 border border-white/20 text-white'
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              {c.title}
            </button>
          ))}
        </ScrollReveal>

        {/* Theater display */}
        <ScrollReveal delay={200}>
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Customer phone mockup */}
            <div className="lg:col-span-2">
              <div className="relative mx-auto w-64 md:w-72">
                {/* Phone frame */}
                <div className="relative rounded-[40px] bg-gradient-to-b from-zinc-800 to-zinc-900 p-2 shadow-2xl">
                  <div className="rounded-[32px] bg-[#0a0c10] overflow-hidden">
                    {/* Phone header */}
                    <div className="flex items-center justify-between px-6 py-3 bg-[#0c0e12] border-b border-white/5">
                      <span className="text-xs text-zinc-500">Customer View</span>
                      <Phone className="w-4 h-4 text-green-400" />
                    </div>
                    
                    {/* Conversation */}
                    <div className="p-4 min-h-[350px] space-y-3">
                      {activeConvo.lines.slice(0, currentLine).map((line, i) => (
                        <div
                          key={i}
                          className={`flex ${line.role === 'customer' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                        >
                          <div
                            className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${
                              line.role === 'customer'
                                ? 'bg-blue-500 text-white rounded-br-sm'
                                : 'bg-zinc-800 text-zinc-200 rounded-bl-sm'
                            }`}
                          >
                            {line.text}
                          </div>
                        </div>
                      ))}
                      
                      {currentLine < activeConvo.lines.length && isPlaying && (
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
                          <span>Agent is typing...</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Phone footer */}
                    <div className="px-4 py-3 bg-[#0c0e12] border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <Mic className="w-5 h-5 text-zinc-600" />
                        <div className="flex-1 h-8 rounded-full bg-zinc-800" />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Phone notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-black" />
              </div>
            </div>

            {/* AI Processing visualization */}
            <div className="lg:col-span-3">
              <div className="h-full rounded-3xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border border-white/[0.06] p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">AI Processing</h3>
                      <p className="text-xs text-green-400 flex items-center gap-1">
                        <CircleDot className="w-3 h-3" /> Live
                      </p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white" />}
                  </button>
                </div>

                {/* Real-time metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {currentLine > 0 && (
                    <>
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Sentiment</div>
                        <div className="text-sm font-medium text-green-400 mt-1">
                          {activeConvo.lines[currentLine - 1]?.sentiment || 'Analyzing...'}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Language</div>
                        <div className="text-sm font-medium text-cyan-400 mt-1">
                          {activeConvo.lines[currentLine - 1]?.language || 'Detecting...'}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Latency</div>
                        <div className="text-sm font-medium text-purple-400 mt-1">187ms</div>
                      </div>
                    </>
                  )}
                </div>

                {/* Waveform visualization */}
                <div className="h-24 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-center overflow-hidden">
                  <div className="flex items-center gap-0.5 h-full p-4">
                    {[...Array(60)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 rounded-full bg-gradient-to-t from-cyan-500/50 to-purple-500/50 animate-voice-bar"
                        style={{
                          height: `${15 + Math.sin((i / 60) * Math.PI * 4 + Date.now() / 200) * 35 + Math.random() * 20}%`,
                          animationDelay: `${i * 0.02}s`,
                          opacity: isPlaying ? 1 : 0.3,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Transcript */}
                <div className="mt-6 p-4 rounded-xl bg-black/30 border border-white/5">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">Live Transcript</div>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {activeConvo.lines.slice(0, currentLine).map((line, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          line.role === 'customer' ? 'bg-blue-500/20 text-blue-300' : 'bg-purple-500/20 text-purple-300'
                        }`}>
                          {line.role === 'customer' ? 'USER' : 'LENA'}
                        </span>
                        <span className="text-zinc-400">{line.text}</span>
                      </div>
                    ))}
                  </div>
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
// RESULTS GALLERY - Trophy/medal style achievements
// =====================================================

const ResultsGallery = () => {
  const achievements = [
    {
      icon: TrendingUp,
      value: "60%",
      label: "Cost Reduction",
      description: "Average reduction in operational costs for our clients",
      color: "cyan",
      visual: "graph"
    },
    {
      icon: Globe,
      value: "24/7",
      label: "Coverage",
      description: "Round-the-clock availability across all time zones",
      color: "purple",
      visual: "globe"
    },
    {
      icon: Languages,
      value: "40+",
      label: "Languages",
      description: "Native-level conversations in over 40 languages",
      color: "pink",
      visual: "speech"
    },
    {
      icon: Shield,
      value: "99.9%",
      label: "Uptime",
      description: "Enterprise-grade reliability and security",
      color: "blue",
      visual: "chain"
    },
  ];

  const colorMap = {
    cyan: { border: 'border-cyan-500/30', bg: 'from-cyan-500/20 to-cyan-500/5', text: 'text-cyan-400', glow: 'shadow-cyan-500/20' },
    purple: { border: 'border-purple-500/30', bg: 'from-purple-500/20 to-purple-500/5', text: 'text-purple-400', glow: 'shadow-purple-500/20' },
    pink: { border: 'border-pink-500/30', bg: 'from-pink-500/20 to-pink-500/5', text: 'text-pink-400', glow: 'shadow-pink-500/20' },
    blue: { border: 'border-blue-500/30', bg: 'from-blue-500/20 to-blue-500/5', text: 'text-blue-400', glow: 'shadow-blue-500/20' },
  };

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#06080a]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            Proven Results
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Results Speak for Themselves
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Every number has a story of transformation behind it
          </p>
        </ScrollReveal>

        {/* Horizontal scrolling gallery */}
        <div className="relative">
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
            {achievements.map((achievement, i) => {
              const Icon = achievement.icon;
              const colors = colorMap[achievement.color as keyof typeof colorMap];
              
              return (
                <ScrollReveal key={achievement.label} delay={i * 100}>
                  <div 
                    className={`relative flex-shrink-0 w-72 md:w-80 snap-center group cursor-pointer`}
                  >
                    {/* Trophy card */}
                    <div className={`relative rounded-3xl bg-gradient-to-b ${colors.bg} border ${colors.border} p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${colors.glow}`}>
                      {/* Ribbon */}
                      <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full ${colors.border} bg-[#0a0c10] border`}>
                        <Trophy className={`w-4 h-4 ${colors.text}`} />
                      </div>
                      
                      {/* Icon */}
                      <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${colors.bg} border ${colors.border} flex items-center justify-center mb-6`}>
                        <Icon className={`w-8 h-8 ${colors.text}`} />
                      </div>
                      
                      {/* Value */}
                      <div className={`text-5xl font-black ${colors.text} text-center mb-2`}>
                        {achievement.value}
                      </div>
                      
                      {/* Label */}
                      <div className="text-xl font-bold text-white text-center mb-3">
                        {achievement.label}
                      </div>
                      
                      {/* Description */}
                      <p className="text-sm text-zinc-400 text-center">
                        {achievement.description}
                      </p>
                      
                      {/* Hover story reveal */}
                      <div className="absolute inset-0 rounded-3xl bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                        <div className="text-center">
                          <div className={`text-3xl font-bold ${colors.text} mb-2`}>{achievement.value}</div>
                          <p className="text-sm text-zinc-300">{achievement.description}</p>
                          <button className={`mt-4 px-4 py-2 rounded-full border ${colors.border} ${colors.text} text-sm hover:bg-white/5 transition-colors`}>
                            Read the story →
                          </button>
                        </div>
                      </div>
                    </div>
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
// CUSTOMER JOURNEYS - Visual transformation stories
// =====================================================

const CustomerJourneys = () => {
  const journeys = [
    {
      company: "Regional Healthcare Network",
      industry: "Healthcare",
      icon: Stethoscope,
      challenge: "Missed 40% of patient calls, leading to appointment gaps and frustrated patients",
      steps: [
        "Deployed Lena for appointment scheduling",
        "Integrated with existing EMR system",
        "Trained on medical terminology",
        "Launched bilingual support"
      ],
      result: "98% call answer rate, 35% increase in appointments",
      quote: "Lena transformed our patient experience overnight.",
      color: "cyan"
    },
    {
      company: "E-commerce Retailer",
      industry: "Retail",
      icon: ShoppingCart,
      challenge: "Support team overwhelmed during peak seasons, 15-minute average wait times",
      steps: [
        "Implemented AI-first support",
        "Connected to inventory & shipping APIs",
        "Automated order status inquiries",
        "Enabled instant returns processing"
      ],
      result: "Wait time reduced to 0, 60% cost savings",
      quote: "We scaled 10x without hiring a single new agent.",
      color: "purple"
    },
    {
      company: "B2B SaaS Company",
      industry: "Technology",
      icon: Building2,
      challenge: "Losing leads due to slow follow-up times, especially after hours",
      steps: [
        "Deployed Lena for lead qualification",
        "Integrated with Salesforce CRM",
        "Set up instant prospect engagement",
        "Enabled smart routing to sales reps"
      ],
      result: "3x qualified leads, 50% faster deal cycles",
      quote: "Our pipeline has never been healthier.",
      color: "pink"
    },
  ];

  const colorMap = {
    cyan: { border: 'border-cyan-500/30', bg: 'bg-cyan-500/10', text: 'text-cyan-400', line: 'from-cyan-500' },
    purple: { border: 'border-purple-500/30', bg: 'bg-purple-500/10', text: 'text-purple-400', line: 'from-purple-500' },
    pink: { border: 'border-pink-500/30', bg: 'bg-pink-500/10', text: 'text-pink-400', line: 'from-pink-500' },
  };

  return (
    <section className="py-32 relative overflow-hidden bg-[#050608]">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            Customer Journeys
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Real Transformations
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Follow the journey from challenge to success
          </p>
        </ScrollReveal>

        <div className="space-y-16">
          {journeys.map((journey, i) => {
            const Icon = journey.icon;
            const colors = colorMap[journey.color as keyof typeof colorMap];
            
            return (
              <ScrollReveal key={journey.company} delay={i * 100}>
                <div className="relative">
                  {/* Journey path visualization */}
                  <div className={`rounded-3xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border border-white/[0.06] p-8 md:p-10`}>
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                          <Icon className={`w-7 h-7 ${colors.text}`} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{journey.company}</h3>
                          <span className={`text-sm ${colors.text}`}>{journey.industry}</span>
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-full ${colors.bg} border ${colors.border}`}>
                        <span className={`text-sm font-semibold ${colors.text}`}>{journey.result}</span>
                      </div>
                    </div>

                    {/* Journey visualization */}
                    <div className="grid md:grid-cols-3 gap-8 items-center">
                      {/* Challenge */}
                      <div className="text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium mb-3">
                          <Target className="w-3 h-3" /> Challenge
                        </div>
                        <p className="text-zinc-400">{journey.challenge}</p>
                      </div>

                      {/* Steps arrow */}
                      <div className="hidden md:block">
                        <div className="relative">
                          {/* Arrow line */}
                          <div className={`h-1 w-full bg-gradient-to-r ${colors.line} to-transparent rounded-full`} />
                          
                          {/* Steps on the line */}
                          <div className="absolute -top-8 left-0 right-0 flex justify-between">
                            {journey.steps.map((step, si) => (
                              <div key={si} className="group relative">
                                <div className={`w-4 h-4 rounded-full ${colors.bg} border-2 ${colors.border} cursor-pointer transition-transform hover:scale-125`} />
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 p-2 rounded-lg bg-black/90 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                  <p className="text-xs text-zinc-300 text-center">{step}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Result */}
                      <div className="text-center md:text-right">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium mb-3">
                          <Award className="w-3 h-3" /> Result
                        </div>
                        <p className="text-white font-semibold text-lg">{journey.result}</p>
                      </div>
                    </div>

                    {/* Quote */}
                    <div className="mt-8 pt-6 border-t border-white/[0.06]">
                      <blockquote className="flex items-start gap-3">
                        <Star className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-1`} />
                        <p className="text-zinc-300 italic">"{journey.quote}"</p>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// =====================================================
// BUILD YOUR SOLUTION CTA
// =====================================================

const BuildYourSolutionCTA = () => {
  const [industry, setIndustry] = useState('');
  const [useCase, setUseCase] = useState('');
  const [scale, setScale] = useState('');

  const industries = [
    { value: 'healthcare', label: 'Healthcare', icon: Stethoscope },
    { value: 'ecommerce', label: 'E-commerce', icon: ShoppingCart },
    { value: 'finance', label: 'Financial Services', icon: CreditCard },
    { value: 'logistics', label: 'Logistics', icon: Truck },
    { value: 'education', label: 'Education', icon: GraduationCap },
    { value: 'other', label: 'Other', icon: Building2 },
  ];

  const useCases = [
    { value: 'support', label: 'Customer Support' },
    { value: 'appointments', label: 'Appointment Scheduling' },
    { value: 'leads', label: 'Lead Qualification' },
    { value: 'orders', label: 'Order Management' },
    { value: 'technical', label: 'Technical Support' },
    { value: 'afterhours', label: 'After-Hours Coverage' },
  ];

  const scales = [
    { value: '1k', label: 'Up to 1,000 calls/month' },
    { value: '10k', label: '1,000 - 10,000 calls/month' },
    { value: '50k', label: '10,000 - 50,000 calls/month' },
    { value: '100k', label: '50,000+ calls/month' },
  ];

  const isComplete = industry && useCase && scale;

  const getSolution = () => {
    if (!isComplete) return null;
    
    const features = [];
    if (useCase === 'support') features.push('Smart ticket routing', 'Sentiment analysis', 'Multi-language support');
    if (useCase === 'appointments') features.push('Calendar integration', 'Automated reminders', 'Conflict resolution');
    if (useCase === 'leads') features.push('CRM integration', 'Lead scoring', 'Instant follow-up');
    if (useCase === 'orders') features.push('Real-time tracking', 'Return processing', 'Inventory sync');
    if (useCase === 'technical') features.push('Diagnostic workflows', 'Knowledge base', 'Escalation rules');
    if (useCase === 'afterhours') features.push('24/7 availability', 'Emergency routing', 'Call recording');

    return features;
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[#06080a]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.1)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.08)_0%,transparent_50%)]" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-cyan-400/30 animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            Build Your Solution
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Design Your Perfect Setup
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Tell us about your needs and we'll show you exactly how Lena can help
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="rounded-3xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border border-white/[0.06] p-8 md:p-10">
            <div className="space-y-8">
              {/* Industry selection */}
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-4">
                  1. What's your industry?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {industries.map((ind) => {
                    const Icon = ind.icon;
                    return (
                      <button
                        key={ind.value}
                        onClick={() => setIndustry(ind.value)}
                        className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-300 ${
                          industry === ind.value
                            ? 'bg-cyan-500/20 border-2 border-cyan-500/50 text-white'
                            : 'bg-white/[0.02] border border-white/[0.06] text-zinc-400 hover:border-white/[0.12]'
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${industry === ind.value ? 'text-cyan-400' : ''}`} />
                        <span className="text-sm font-medium">{ind.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Use case selection */}
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-4">
                  2. What's your primary use case?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {useCases.map((uc) => (
                    <button
                      key={uc.value}
                      onClick={() => setUseCase(uc.value)}
                      className={`p-4 rounded-xl transition-all duration-300 text-left ${
                        useCase === uc.value
                          ? 'bg-purple-500/20 border-2 border-purple-500/50 text-white'
                          : 'bg-white/[0.02] border border-white/[0.06] text-zinc-400 hover:border-white/[0.12]'
                      }`}
                    >
                      <span className="text-sm font-medium">{uc.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Scale selection */}
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-4">
                  3. What's your expected call volume?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {scales.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setScale(s.value)}
                      className={`p-4 rounded-xl transition-all duration-300 text-left ${
                        scale === s.value
                          ? 'bg-pink-500/20 border-2 border-pink-500/50 text-white'
                          : 'bg-white/[0.02] border border-white/[0.06] text-zinc-400 hover:border-white/[0.12]'
                      }`}
                    >
                      <span className="text-sm font-medium">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Solution preview */}
              {isComplete && (
                <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 animate-fade-in">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    ✨ Your custom solution includes:
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    {getSolution()?.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-zinc-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                      Get Your Custom Demo
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button className="px-8 py-4 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition-colors">
                      Talk to Sales
                    </button>
                  </div>
                </div>
              )}

              {!isComplete && (
                <div className="text-center py-8 text-zinc-500">
                  <Sparkles className="w-8 h-8 mx-auto mb-3 opacity-40" />
                  <p>Complete all selections to see your personalized solution</p>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// MAIN PAGE COMPONENT
// =====================================================

export default function UseCases() {
  return (
    <div className="min-h-screen bg-[#06080a]">
      <Navigation />

      {/* Hero - Imagine The Possibilities */}
      <PossibilitiesHero />

      {/* Scenario Explorer */}
      <ScenarioExplorer />

      {/* Conversation Theater */}
      <ConversationTheater />

      {/* Results Gallery */}
      <ResultsGallery />

      {/* Customer Journeys */}
      <CustomerJourneys />

      {/* Build Your Solution CTA */}
      <BuildYourSolutionCTA />

      <Footer />
    </div>
  );
}
