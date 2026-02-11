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
  Package,
  Sparkles,
  Timer,
  DollarSign,
  Users,
  Bot,
  Activity,
  Rocket,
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

// =====================================================
// HERO - TRANSFORMATION PORTAL
// =====================================================

const TransformationPortalHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Deep void background */}
      <div className="absolute inset-0 bg-[#06080a]">
        {/* Radial gradient from portal center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05)_0%,transparent_60%)]" />
      </div>

      {/* Portal Ring System */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none">
        {/* Outermost ring - slow rotation */}
        <div className="absolute inset-0 animate-spin-very-slow">
          <div 
            className="absolute inset-0 rounded-full border border-cyan-500/10"
            style={{ borderStyle: 'dashed', borderWidth: '1px' }}
          />
        </div>
        
        {/* Second ring - opposite rotation */}
        <div className="absolute inset-12 animate-reverse-spin-slow">
          <div className="absolute inset-0 rounded-full border-2 border-purple-500/15" />
          {/* Orbiting dots on this ring */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-purple-400/60"
              style={{
                left: '50%',
                top: '0',
                transform: `rotate(${deg}deg) translateY(-50%) translateX(-50%)`,
                transformOrigin: '0 calc(50% + 250px)',
              }}
            />
          ))}
        </div>
        
        {/* Third ring - with glow */}
        <div className="absolute inset-24 animate-spin-medium">
          <div className="absolute inset-0 rounded-full border border-cyan-400/20 shadow-[0_0_30px_rgba(6,182,212,0.15)]" />
        </div>
        
        {/* Fourth ring - pulse */}
        <div className="absolute inset-36">
          <div className="absolute inset-0 rounded-full border border-white/10 animate-pulse-slow" />
        </div>
        
        {/* Inner glow core */}
        <div className="absolute inset-48">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-purple-500/10 blur-2xl animate-pulse-glow" />
        </div>

        {/* Portal center - voice transformation visualization */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32">
          {/* Central energy core */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 blur-xl animate-pulse" />
          
          {/* Voice wave transforming to action icons */}
          <div className="absolute inset-2 rounded-full bg-[#0a0c10]/80 border border-white/10 overflow-hidden flex items-center justify-center">
            {/* Animated voice bars in center */}
            <div className="flex items-end gap-[3px] h-10">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full bg-gradient-to-t from-cyan-400 to-purple-400 animate-voice-bar"
                  style={{
                    animationDelay: `${i * 0.08}s`,
                    height: `${30 + Math.sin((i / 8) * Math.PI) * 70}%`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Floating action icons emerging from portal */}
        <div className="absolute w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 backdrop-blur-sm border border-cyan-500/20 flex items-center justify-center animate-float-emerge-1" style={{ left: '20%', top: '25%' }}>
          <Calendar className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="absolute w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-sm border border-purple-500/20 flex items-center justify-center animate-float-emerge-2" style={{ right: '22%', top: '30%' }}>
          <Package className="w-4 h-4 text-purple-400" />
        </div>
        <div className="absolute w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500/20 to-pink-600/10 backdrop-blur-sm border border-pink-500/20 flex items-center justify-center animate-float-emerge-3" style={{ right: '18%', bottom: '28%' }}>
          <UserCheck className="w-5 h-5 text-pink-400" />
        </div>
        <div className="absolute w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm border border-blue-500/20 flex items-center justify-center animate-float-emerge-4" style={{ left: '18%', bottom: '32%' }}>
          <Headphones className="w-5 h-5 text-blue-400" />
        </div>
      </div>

      {/* Particle flow into portal */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-cyan-400/40 animate-particle-inward"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-zinc-400">Use Cases</span>
          </div>
        </ScrollReveal>

        {/* Artistic headline split */}
        <ScrollReveal delay={100}>
          <h1 className="mb-8">
            <span className="block text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent leading-[0.9]">
              Transform
            </span>
            <span className="block text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white/60 mt-2" style={{ WebkitTextStroke: '0.5px rgba(255,255,255,0.2)' }}>
              Your Business
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl font-semibold text-cyan-400 mt-2">
              With Voice AI
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover how Lena transforms every customer interaction into an opportunity for growth, efficiency, and exceptional experiences.
          </p>
        </ScrollReveal>

        {/* Quick stat pills floating */}
        <ScrollReveal delay={300}>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: Zap, value: "2M+", label: "Calls/month" },
              { icon: Users, value: "500+", label: "Businesses" },
              { icon: TrendingUp, value: "95%", label: "Satisfaction" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 px-5 py-3 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm hover:border-cyan-500/20 transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <stat.icon className="w-4 h-4 text-cyan-400" />
                <span className="text-lg font-bold text-white">{stat.value}</span>
                <span className="text-sm text-zinc-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// SOLUTION MODULE - Rich Visual Cards
// =====================================================

interface SolutionModuleProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  benefits: string[];
  metric: string;
  metricLabel: string;
  color: "cyan" | "purple" | "pink" | "blue";
  visualType: "support" | "calendar" | "package" | "funnel" | "diagnostic" | "clock";
  reverse?: boolean;
}

const SolutionModule = ({
  icon: Icon,
  title,
  description,
  benefits,
  metric,
  metricLabel,
  color,
  visualType,
  reverse = false,
}: SolutionModuleProps) => {
  const colorMap = {
    cyan: {
      border: "border-cyan-500/20 hover:border-cyan-500/40",
      glow: "shadow-cyan-500/20",
      bg: "from-cyan-500/10 to-cyan-600/5",
      text: "text-cyan-400",
      pill: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    },
    purple: {
      border: "border-purple-500/20 hover:border-purple-500/40",
      glow: "shadow-purple-500/20",
      bg: "from-purple-500/10 to-purple-600/5",
      text: "text-purple-400",
      pill: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    },
    pink: {
      border: "border-pink-500/20 hover:border-pink-500/40",
      glow: "shadow-pink-500/20",
      bg: "from-pink-500/10 to-pink-600/5",
      text: "text-pink-400",
      pill: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    },
    blue: {
      border: "border-blue-500/20 hover:border-blue-500/40",
      glow: "shadow-blue-500/20",
      bg: "from-blue-500/10 to-blue-600/5",
      text: "text-blue-400",
      pill: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
  };

  const styles = colorMap[color];

  // Custom visual for each use case type
  const renderVisual = () => {
    switch (visualType) {
      case "support":
        // Conversation flow visualization
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Chat bubbles animating */}
            <div className="space-y-3 w-48">
              <div className="flex justify-start animate-fade-in-up" style={{ animationDelay: '0s' }}>
                <div className="px-4 py-2 rounded-2xl rounded-bl-none bg-white/5 border border-white/10 text-sm text-zinc-400">
                  How can I help you?
                </div>
              </div>
              <div className="flex justify-end animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <div className="px-4 py-2 rounded-2xl rounded-br-none bg-cyan-500/20 border border-cyan-500/30 text-sm text-cyan-300">
                  I need to check my order...
                </div>
              </div>
              <div className="flex justify-start animate-fade-in-up" style={{ animationDelay: '1s' }}>
                <div className="px-4 py-2 rounded-2xl rounded-bl-none bg-white/5 border border-white/10 text-sm text-zinc-400 flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Found it! Order #12847...
                </div>
              </div>
            </div>
            {/* Waveform overlay */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-end gap-1 h-8 opacity-40">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full bg-cyan-400 animate-voice-bar"
                  style={{ animationDelay: `${i * 0.1}s`, height: `${20 + Math.random() * 80}%` }}
                />
              ))}
            </div>
          </div>
        );

      case "calendar":
        // Calendar with dates lighting up
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="grid grid-cols-7 gap-1 w-52">
              {/* Week header */}
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={i} className="text-[10px] text-zinc-600 text-center py-1">{day}</div>
              ))}
              {/* Calendar days */}
              {[...Array(31)].map((_, i) => {
                const isHighlighted = [5, 12, 15, 22, 28].includes(i);
                const isToday = i === 15;
                return (
                  <div
                    key={i}
                    className={`
                      w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all duration-500
                      ${isToday ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/50 animate-pulse' : ''}
                      ${isHighlighted && !isToday ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : ''}
                      ${!isHighlighted && !isToday ? 'text-zinc-600' : ''}
                    `}
                    style={{ animationDelay: isHighlighted ? `${i * 0.1}s` : '0s' }}
                  >
                    {i + 1}
                  </div>
                );
              })}
            </div>
            {/* Clock hands animation */}
            <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-purple-500/30 flex items-center justify-center">
              <div className="relative w-full h-full">
                <div className="absolute left-1/2 top-1/2 w-0.5 h-3 bg-purple-400 origin-bottom -translate-x-1/2 -translate-y-full animate-clock-minute" />
                <div className="absolute left-1/2 top-1/2 w-0.5 h-2 bg-white/60 origin-bottom -translate-x-1/2 -translate-y-full animate-clock-hour" />
                <div className="absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full bg-purple-400 -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>
        );

      case "package":
        // Package journey with tracking dots
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Journey path */}
            <div className="absolute inset-x-8 top-1/2 h-0.5 bg-gradient-to-r from-pink-500/20 via-pink-500/40 to-pink-500/20" />
            {/* Journey nodes */}
            <div className="flex items-center justify-between w-full px-4">
              {['Ordered', 'Shipped', 'In Transit', 'Delivered'].map((step, i) => (
                <div key={step} className="flex flex-col items-center z-10">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                      i <= 2 ? 'bg-pink-500/30 border border-pink-500/50 shadow-lg shadow-pink-500/30' : 'bg-white/5 border border-white/10'
                    }`}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  >
                    {i <= 2 ? (
                      <Check className="w-4 h-4 text-pink-400" />
                    ) : (
                      <Package className="w-4 h-4 text-zinc-600" />
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-500 mt-2">{step}</span>
                </div>
              ))}
            </div>
            {/* Moving package icon */}
            <div className="absolute top-1/2 -translate-y-1/2 animate-package-travel">
              <Package className="w-6 h-6 text-pink-400" />
            </div>
          </div>
        );

      case "funnel":
        // Lead funnel visualization
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="relative">
              {/* Funnel layers */}
              {[
                { width: 'w-48', label: 'Leads', count: '1,000', color: 'border-cyan-500/30 bg-cyan-500/5' },
                { width: 'w-40', label: 'Qualified', count: '450', color: 'border-cyan-500/40 bg-cyan-500/10' },
                { width: 'w-32', label: 'Hot', count: '180', color: 'border-cyan-500/50 bg-cyan-500/15' },
                { width: 'w-24', label: 'Closed', count: '72', color: 'border-cyan-500/60 bg-cyan-500/20' },
              ].map((layer, i) => (
                <div
                  key={layer.label}
                  className={`${layer.width} h-10 ${layer.color} border rounded-lg mb-2 mx-auto flex items-center justify-between px-3 transition-all duration-500 hover:scale-105`}
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  <span className="text-xs text-zinc-400">{layer.label}</span>
                  <span className="text-xs font-semibold text-cyan-400">{layer.count}</span>
                </div>
              ))}
              {/* Animated dots flowing down */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400/60 animate-funnel-flow"
                    style={{
                      left: `${30 + Math.random() * 40}%`,
                      animationDelay: `${i * 0.4}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case "diagnostic":
        // Troubleshooting flowchart
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="relative">
              {/* Start node */}
              <div className="w-20 h-8 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mb-4 mx-auto">
                <span className="text-xs text-blue-400">Issue</span>
              </div>
              {/* Arrow down */}
              <div className="w-0.5 h-4 bg-blue-500/30 mx-auto" />
              {/* Decision diamond */}
              <div className="w-24 h-24 mx-auto relative">
                <div className="absolute inset-0 rotate-45 bg-blue-500/10 border border-blue-500/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10px] text-blue-300 text-center">Check<br/>Config?</span>
                </div>
              </div>
              {/* Branch paths */}
              <div className="flex justify-center gap-16 mt-4">
                <div className="text-center">
                  <div className="w-0.5 h-4 bg-green-500/30 mx-auto" />
                  <div className="w-16 h-8 rounded-lg bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-[10px] text-zinc-500 mt-1">Resolved</span>
                </div>
                <div className="text-center">
                  <div className="w-0.5 h-4 bg-yellow-500/30 mx-auto" />
                  <div className="w-16 h-8 rounded-lg bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-yellow-400" />
                  </div>
                  <span className="text-[10px] text-zinc-500 mt-1">Escalate</span>
                </div>
              </div>
              {/* Animated path highlight */}
              <div className="absolute top-8 left-1/2 w-0.5 h-4 bg-blue-400 animate-diagnostic-flow -translate-x-1/2" />
            </div>
          </div>
        );

      case "clock":
        // 24-hour clock with active segments
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="relative w-40 h-40">
              {/* Clock face */}
              <div className="absolute inset-0 rounded-full border-2 border-white/10" />
              {/* Hour segments */}
              {[...Array(24)].map((_, i) => {
                const angle = (i * 15) - 90;
                const isActive = true; // 24/7
                return (
                  <div
                    key={i}
                    className={`absolute w-2 h-6 rounded-full origin-bottom transition-all duration-300 ${
                      isActive ? 'bg-gradient-to-t from-blue-500 to-cyan-400 shadow-lg shadow-cyan-500/30' : 'bg-white/10'
                    }`}
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translateX(-50%) rotate(${angle}deg) translateY(-60px)`,
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                );
              })}
              {/* Center */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 flex items-center justify-center">
                <span className="text-lg font-bold text-white">24/7</span>
              </div>
              {/* Glowing indicator */}
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 animate-pulse" />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${reverse ? '' : ''}`}>
      {/* Content Side */}
      <div className={`${reverse ? 'lg:order-2' : 'lg:order-1'} space-y-6`}>
        {/* Icon badge */}
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${styles.bg} border ${styles.border}`}>
          <Icon className={`w-8 h-8 ${styles.text}`} />
        </div>

        {/* Title */}
        <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-zinc-400 text-lg leading-relaxed">
          {description}
        </p>

        {/* Benefits as glowing pills */}
        <div className="flex flex-wrap gap-2">
          {benefits.map((benefit) => (
            <span
              key={benefit}
              className={`px-4 py-2 rounded-full text-sm font-medium border ${styles.pill} transition-all duration-300 hover:scale-105`}
            >
              {benefit}
            </span>
          ))}
        </div>

        {/* Metric callout */}
        <div className={`inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-gradient-to-r ${styles.bg} border ${styles.border} backdrop-blur-sm`}>
          <div className={`text-4xl font-black ${styles.text}`}>
            {metric}
          </div>
          <div className="text-sm text-zinc-400 leading-tight">
            {metricLabel}
          </div>
        </div>
      </div>

      {/* Visual Side */}
      <div className={`${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
        <div 
          className={`relative aspect-square max-w-[450px] mx-auto rounded-3xl bg-gradient-to-br from-[#0a0d12] to-[#06080a] border ${styles.border} overflow-hidden transition-all duration-500 hover:shadow-2xl ${styles.glow}`}
          style={{ 
            clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)'
          }}
        >
          {/* Background grid */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }} />
          
          {/* Corner accent */}
          <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${styles.bg} opacity-50`} />
          
          {/* Visual content */}
          <div className="relative z-10 w-full h-full p-6">
            {renderVisual()}
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// PROCESS PIPELINE - 3D Looking
// =====================================================

const ProcessPipeline = () => {
  const [activeStage, setActiveStage] = useState(0);
  
  const stages = [
    { icon: Phone, label: "Voice Input", desc: "Call received" },
    { icon: Bot, label: "AI Processing", desc: "Intent analysis" },
    { icon: MessageSquare, label: "Response", desc: "Natural reply" },
    { icon: Check, label: "Action", desc: "Task executed" },
  ];

  // Auto-advance stages
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08)_0%,transparent_50%)]" />
      
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-purple-400 tracking-wider uppercase mb-4">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Process Pipeline
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Watch voice transform into action through our intelligent processing chain
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative">
            {/* Pipeline container with 3D effect */}
            <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-[#0c0f15] to-[#08090c] border border-white/[0.06]" style={{
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.03)',
            }}>
              {/* Flowing connection line */}
              <div className="absolute top-1/2 left-16 right-16 h-1 -translate-y-1/2 bg-gradient-to-r from-purple-500/20 via-cyan-500/30 to-purple-500/20 rounded-full hidden md:block" />
              
              {/* Animated particle along the line */}
              <div className="absolute top-1/2 left-16 w-4 h-4 -translate-y-1/2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 animate-pipeline-particle hidden md:block" />

              {/* Stages */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
                {stages.map((stage, i) => (
                  <button
                    key={stage.label}
                    onClick={() => setActiveStage(i)}
                    className={`group flex flex-col items-center text-center transition-all duration-500 ${
                      activeStage === i ? 'scale-110' : 'opacity-60 hover:opacity-80'
                    }`}
                  >
                    {/* Chamber/Node */}
                    <div className={`relative w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                      activeStage === i
                        ? 'bg-gradient-to-br from-cyan-500/30 to-purple-500/30 border-2 border-cyan-500/50 shadow-xl shadow-cyan-500/30'
                        : 'bg-white/[0.03] border border-white/[0.08] group-hover:border-white/[0.15]'
                    }`}>
                      <stage.icon className={`w-8 h-8 transition-colors ${
                        activeStage === i ? 'text-cyan-400' : 'text-zinc-500 group-hover:text-zinc-400'
                      }`} />
                      
                      {/* Pulse effect when active */}
                      {activeStage === i && (
                        <>
                          <div className="absolute inset-0 rounded-2xl border-2 border-cyan-400/50 animate-ping-slow" />
                          <div className="absolute inset-0 rounded-2xl bg-cyan-400/10 animate-pulse" />
                        </>
                      )}
                    </div>

                    {/* Label */}
                    <div className="mt-4">
                      <div className={`text-sm font-semibold transition-colors ${
                        activeStage === i ? 'text-white' : 'text-zinc-500'
                      }`}>
                        {stage.label}
                      </div>
                      <div className={`text-xs mt-1 transition-colors ${
                        activeStage === i ? 'text-cyan-400' : 'text-zinc-600'
                      }`}>
                        {stage.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// IMPACT DASHBOARD - Mission Control Style
// =====================================================

const ImpactDashboard = () => {
  const metrics = [
    {
      label: "Wait Time",
      before: "8 min",
      after: "0 sec",
      improvement: "100%",
      icon: Timer,
      visual: "hourglass",
    },
    {
      label: "Resolution Rate",
      before: "65%",
      after: "92%",
      improvement: "+42%",
      icon: Check,
      visual: "progress",
    },
    {
      label: "Cost Per Call",
      before: "$12",
      after: "$2",
      improvement: "-83%",
      icon: DollarSign,
      visual: "savings",
    },
    {
      label: "Satisfaction",
      before: "3.2★",
      after: "4.8★",
      improvement: "+50%",
      icon: Star,
      visual: "stars",
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.08)_0%,transparent_50%)]" />
      
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-pink-400 tracking-wider uppercase mb-4">
            Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Before & After Dashboard
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Real metrics from businesses that transformed with Lena
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, i) => {
              const { count, ref } = useAnimatedCounter(parseInt(metric.improvement.replace(/[^0-9]/g, '')));
              
              return (
                <div
                  key={metric.label}
                  ref={ref}
                  className="group relative p-6 rounded-2xl bg-gradient-to-br from-[#0c0f15] to-[#08090c] border border-white/[0.06] hover:border-cyan-500/20 transition-all duration-500"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center">
                      <metric.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-2xl font-black text-green-400">
                      {metric.improvement.includes('-') ? '' : '+'}{count}%
                    </span>
                  </div>

                  {/* Label */}
                  <h4 className="text-lg font-semibold text-white mb-4">{metric.label}</h4>

                  {/* Before/After comparison */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">Before</span>
                      <span className="text-sm text-zinc-400 line-through">{metric.before}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-cyan-400">After</span>
                      <span className="text-lg font-bold text-cyan-400">{metric.after}</span>
                    </div>
                  </div>

                  {/* Visual bar */}
                  <div className="mt-4 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:shadow-cyan-500/30"
                      style={{ width: `${Math.min(parseInt(metric.improvement.replace(/[^0-9]/g, '')), 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// TESTIMONIALS - Voice of Success
// =====================================================

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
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

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.08)_0%,transparent_50%)]" />
      
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Voice of Success
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative">
            {/* Main testimonial card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c0f15] to-[#08090c] border border-white/[0.06] p-8 md:p-12">
              {/* Giant quote mark */}
              <div className="absolute top-8 left-8 text-[120px] font-serif text-white/[0.03] leading-none pointer-events-none">
                "
              </div>

              {/* Content */}
              <div 
                className="relative flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonials.map((testimonial, i) => (
                  <div key={i} className="w-full flex-shrink-0 px-4">
                    <div className="max-w-3xl mx-auto">
                      {/* Stars */}
                      <div className="flex gap-1 mb-6">
                        {[...Array(5)].map((_, j) => (
                          <Star
                            key={j}
                            className={`w-5 h-5 transition-all duration-300 ${
                              j < testimonial.rating
                                ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                                : 'text-zinc-700'
                            }`}
                            style={{ animationDelay: `${j * 0.1}s` }}
                          />
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="text-xl md:text-2xl text-zinc-300 leading-relaxed mb-8 font-light">
                        "{testimonial.quote}"
                      </blockquote>

                      {/* Author */}
                      <div className="flex items-center gap-4">
                        {/* Avatar with ring effect */}
                        <div className="relative">
                          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 animate-spin-slow blur-sm" />
                          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-white/10 flex items-center justify-center">
                            <span className="text-lg font-semibold text-cyan-400">
                              {testimonial.author.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-white">{testimonial.author}</div>
                          <div className="text-sm text-zinc-500">{testimonial.role} at {testimonial.company}</div>
                        </div>
                      </div>

                      {/* Metric badge */}
                      <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-center gap-4">
                        <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                          {testimonial.metric}
                        </div>
                        <div className="text-sm text-zinc-500">{testimonial.metricLabel}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-6 mt-8">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.08] hover:border-cyan-500/30 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-zinc-400" />
              </button>

              {/* Timeline dots with connecting line */}
              <div className="flex items-center gap-0">
                {testimonials.map((_, i) => (
                  <div key={i} className="flex items-center">
                    <button
                      onClick={() => setCurrentIndex(i)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentIndex === i
                          ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50 scale-125'
                          : 'bg-white/20 hover:bg-white/40'
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                    {i < testimonials.length - 1 && (
                      <div className={`w-8 h-0.5 transition-colors duration-300 ${
                        i < currentIndex ? 'bg-cyan-400/50' : 'bg-white/10'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.08] hover:border-cyan-500/30 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// =====================================================
// LAUNCH SEQUENCE CTA
// =====================================================

const LaunchSequenceCTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Radial burst background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.15)_0%,rgba(139,92,246,0.08)_30%,transparent_60%)]" />
      
      {/* Energy lines converging */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-40 bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent animate-converge"
            style={{
              left: `${(i / 12) * 100}%`,
              top: '0',
              transformOrigin: 'bottom center',
              transform: `rotate(${(i - 6) * 8}deg)`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center">
            {/* Countdown-style elements */}
            <div className="flex justify-center gap-4 mb-8">
              {['Ready', 'Set', 'Launch'].map((word, i) => (
                <div
                  key={word}
                  className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-sm font-mono text-cyan-400"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {word}
                </div>
              ))}
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> Transform?</span>
            </h2>

            <p className="text-zinc-400 text-lg mb-12 max-w-2xl mx-auto">
              Join hundreds of businesses already using Lena to deliver exceptional customer experiences at scale.
            </p>

            {/* Elevated platform for CTAs */}
            <div className="relative inline-block">
              {/* Platform glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl" />
              
              <div className="relative flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-[#0a0c10]/80 border border-white/[0.08]">
                <button className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/30 hover:scale-105">
                  <span className="relative z-10 flex items-center gap-2">
                    <Rocket className="w-5 h-5" />
                    Start Free Trial
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </button>

                <button className="px-8 py-4 rounded-xl border border-white/10 text-white font-semibold flex items-center gap-2 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                  <MessageSquare className="w-5 h-5" />
                  Talk to Sales
                </button>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                14-day free trial
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                Cancel anytime
              </div>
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
  const useCases = [
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Transform your customer support with AI that handles inquiries 24/7, resolves issues instantly, and seamlessly escalates complex cases to human agents when needed.",
      benefits: ["24/7 Availability", "Instant Resolution", "Smart Escalation"],
      metric: "2M+",
      metricLabel: "calls handled monthly",
      color: "cyan" as const,
      visualType: "support" as const,
    },
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      description: "Let AI handle all your booking, rescheduling, and reminder calls. Integrates with any calendar system and handles complex scheduling logic effortlessly.",
      benefits: ["Calendar Sync", "Auto Reminders", "Conflict Resolution"],
      metric: "95%",
      metricLabel: "booking completion rate",
      color: "purple" as const,
      visualType: "calendar" as const,
    },
    {
      icon: ShoppingCart,
      title: "Order Management",
      description: "Handle order status inquiries, process modifications, and manage returns through natural conversation. Real-time inventory and tracking integration.",
      benefits: ["Live Tracking", "Easy Modifications", "Streamlined Returns"],
      metric: "60%",
      metricLabel: "reduction in support tickets",
      color: "pink" as const,
      visualType: "package" as const,
    },
    {
      icon: UserCheck,
      title: "Lead Qualification",
      description: "Qualify leads automatically with intelligent conversations that feel personal. Score, prioritize, and route leads directly to your CRM.",
      benefits: ["Smart Scoring", "CRM Integration", "Priority Routing"],
      metric: "3x",
      metricLabel: "more qualified leads",
      color: "cyan" as const,
      visualType: "funnel" as const,
    },
    {
      icon: Headphones,
      title: "Technical Support",
      description: "Guide users through troubleshooting with intelligent diagnostics. Solve technical issues through natural conversation and step-by-step guidance.",
      benefits: ["Guided Diagnostics", "Step-by-Step Help", "Smart Routing"],
      metric: "45%",
      metricLabel: "first-call resolution increase",
      color: "blue" as const,
      visualType: "diagnostic" as const,
    },
    {
      icon: Moon,
      title: "After-Hours Support",
      description: "Never miss a customer call again. Our AI handles all after-hours inquiries with the same quality as your best human agents.",
      benefits: ["Always Available", "Consistent Quality", "Emergency Routing"],
      metric: "100%",
      metricLabel: "call coverage",
      color: "blue" as const,
      visualType: "clock" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-[#06080a]">
      <Navigation />

      {/* Hero - Transformation Portal */}
      <TransformationPortalHero />

      {/* Solution Modules */}
      <section className="py-32 relative">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-20">
            <span className="inline-block text-sm font-semibold text-cyan-400 tracking-wider uppercase mb-4">
              Solutions
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Built for Every Need
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
          </ScrollReveal>

          <div className="space-y-40">
            {useCases.map((useCase, index) => (
              <ScrollReveal key={useCase.title} delay={100}>
                <SolutionModule
                  {...useCase}
                  reverse={index % 2 === 1}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Pipeline */}
      <ProcessPipeline />

      {/* Impact Dashboard */}
      <ImpactDashboard />

      {/* Testimonials */}
      <TestimonialCarousel />

      {/* Launch Sequence CTA */}
      <LaunchSequenceCTA />

      <Footer />
    </div>
  );
}
