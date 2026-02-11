import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import {
  Check,
  ArrowRight,
  Crown,
  ChevronDown,
  Shield,
  Zap,
  Users,
  Settings,
  Sparkles,
  TrendingUp,
  Calculator,
  Phone,
  Clock,
  Cpu,
  Database,
  Lock,
  Star,
  Rocket,
  Target,
  Award,
} from "lucide-react";

// =====================================================
// SCROLL REVEAL COMPONENT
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
// ANIMATED NUMBER COUNTER
// =====================================================
const AnimatedCounter = ({
  value,
  prefix = "",
  suffix = "",
  duration = 1500,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(value * eased));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          animate();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
};

// =====================================================
// ENERGY PORTAL VISUALIZATION
// =====================================================
const EnergyPortal = () => {
  return (
    <div className="relative w-64 h-64 mx-auto">
      {/* Outer spinning ring */}
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-soft-cyan/30 animate-spin-slow" />
      
      {/* Middle pulsing ring */}
      <div className="absolute inset-4 rounded-full border border-soft-purple/40 animate-pulse-subtle" />
      
      {/* Inner portal */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-soft-cyan/20 via-soft-purple/10 to-soft-pink/20 animate-pulse-subtle">
        {/* Core glow */}
        <div className="absolute inset-4 rounded-full bg-gradient-radial from-soft-cyan/30 to-transparent" />
        
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-soft-cyan/20 rounded-full blur-xl animate-pulse-subtle" />
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-soft-cyan to-soft-purple flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-soft-cyan/60"
          style={{
            top: `${20 + Math.sin(i * 60 * Math.PI / 180) * 40}%`,
            left: `${50 + Math.cos(i * 60 * Math.PI / 180) * 45}%`,
            animation: `float-gentle ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
};

// =====================================================
// POWER CORE PRICING CARD
// =====================================================
const PowerCoreCard = ({
  name,
  price,
  period,
  description,
  features,
  highlighted,
  ctaText,
  tier,
  icon: Icon,
}: {
  name: string;
  price: string;
  period: string;
  description: string;
  features: { text: string; included: boolean }[];
  highlighted?: boolean;
  ctaText: string;
  tier: "standard" | "volume" | "enterprise";
  icon: React.ComponentType<{ className?: string }>;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const tierColors = {
    standard: {
      glow: "from-soft-cyan/20 to-soft-cyan/5",
      border: "border-soft-cyan/20",
      ring: "border-soft-cyan/30",
      icon: "text-soft-cyan",
      iconBg: "from-soft-cyan/20 to-soft-cyan/5",
    },
    volume: {
      glow: "from-soft-purple/30 to-soft-cyan/20",
      border: "border-soft-purple/30",
      ring: "border-soft-purple/40",
      icon: "text-soft-purple",
      iconBg: "from-soft-purple/30 to-soft-cyan/10",
    },
    enterprise: {
      glow: "from-amber-500/20 to-soft-pink/10",
      border: "border-amber-500/30",
      ring: "border-amber-500/30",
      icon: "text-amber-400",
      iconBg: "from-amber-500/20 to-soft-pink/10",
    },
  };

  const colors = tierColors[tier];

  return (
    <div
      className={`relative rounded-3xl transition-all duration-500 ${
        highlighted ? "scale-[1.02] md:scale-105 z-10" : "z-0"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated glow effect */}
      <div
        className={`absolute -inset-[2px] rounded-3xl bg-gradient-to-b ${colors.glow} blur-md transition-opacity duration-500 ${
          isHovered || highlighted ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Orbiting rings for highlighted */}
      {highlighted && (
        <>
          <div className="absolute -inset-8 rounded-full border border-dashed border-soft-purple/20 animate-spin-slow pointer-events-none" />
          <div className="absolute -inset-12 rounded-full border border-dashed border-soft-cyan/10 animate-reverse-spin pointer-events-none" />
        </>
      )}

      <div
        className={`relative h-full rounded-3xl p-6 md:p-8 border backdrop-blur-xl transition-all duration-500 ${
          highlighted
            ? `bg-gradient-to-b from-white/[0.1] to-white/[0.02] ${colors.border}`
            : `bg-white/[0.03] border-white/[0.06] hover:border-white/10 hover:bg-white/[0.05]`
        } ${isHovered && !highlighted ? "transform -translate-y-2 shadow-2xl shadow-black/50" : ""}`}
      >
        {/* Badge for highlighted */}
        {highlighted && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-soft-purple to-soft-cyan blur-lg opacity-50 animate-pulse-subtle" />
              <div className="relative flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-soft-purple to-soft-cyan text-white text-sm font-semibold shadow-lg">
                <Crown className="w-4 h-4" />
                RECOMMENDED
              </div>
            </div>
          </div>
        )}

        {/* Enterprise badge */}
        {tier === "enterprise" && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 text-white text-sm font-semibold shadow-lg shadow-amber-500/30">
              <Star className="w-4 h-4" />
              ELITE
            </div>
          </div>
        )}

        <div className="relative z-10">
          {/* Energy Core Visualization */}
          <div className="flex justify-center mb-6 pt-4">
            <div className="relative">
              {/* Pulsing outer ring */}
              <div className={`absolute -inset-4 rounded-full border ${colors.ring} animate-ping-slow opacity-30`} />
              
              {/* Stable ring */}
              <div className={`absolute -inset-2 rounded-full border ${colors.ring}`} />
              
              {/* Core icon */}
              <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.iconBg} flex items-center justify-center border border-white/10`}>
                <Icon className={`w-8 h-8 ${colors.icon}`} />
              </div>
              
              {/* Extra rings for volume tier */}
              {tier === "volume" && (
                <>
                  <div className="absolute -inset-6 rounded-full border border-dashed border-soft-purple/30 animate-spin-slow" />
                  <div className="absolute -inset-8 rounded-full border border-dashed border-soft-cyan/20 animate-reverse-spin" />
                </>
              )}
              
              {/* Complex orbital for enterprise */}
              {tier === "enterprise" && (
                <>
                  <div className="absolute -inset-6 rounded-full border border-amber-500/30 animate-spin-slow" />
                  <div className="absolute -inset-8 rounded-full border border-dashed border-amber-500/20 animate-reverse-spin" />
                  <div className="absolute -inset-10 rounded-full border border-dotted border-soft-pink/20 animate-spin-slow" style={{ animationDuration: '40s' }} />
                </>
              )}
            </div>
          </div>

          {/* Name */}
          <h3 className="text-xl font-bold text-center mb-4">{name}</h3>

          {/* Price with animated display effect */}
          <div className="mb-4 text-center">
            <div className="inline-flex items-baseline gap-1 relative">
              <span
                className={`text-4xl md:text-5xl font-bold tracking-tight ${
                  highlighted ? "gradient-text-soft" : tier === "enterprise" ? "text-amber-400" : "text-white"
                }`}
              >
                {price}
              </span>
              <span className="text-foreground/40 text-sm">/{period}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-foreground/60 text-sm text-center mb-6 leading-relaxed min-h-[40px]">
            {description}
          </p>

          {/* CTA Button styled as activation switch */}
          <button
            className={`w-full py-4 rounded-xl text-sm font-semibold transition-all duration-300 mb-8 relative overflow-hidden group ${
              highlighted
                ? "bg-gradient-to-r from-soft-purple to-soft-cyan text-white"
                : tier === "enterprise"
                ? "bg-gradient-to-r from-amber-600 to-amber-500 text-white"
                : "bg-white/10 text-white hover:bg-white/15 border border-white/10"
            }`}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {ctaText}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </button>

          {/* Features as power outputs */}
          <div className="space-y-3">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${
                  feature.included ? "" : "opacity-40"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    feature.included
                      ? tier === "enterprise"
                        ? "bg-amber-500/20"
                        : highlighted
                        ? "bg-soft-purple/20"
                        : "bg-soft-cyan/20"
                      : "bg-white/5"
                  }`}
                >
                  <Check
                    className={`w-3 h-3 ${
                      feature.included
                        ? tier === "enterprise"
                          ? "text-amber-400"
                          : highlighted
                          ? "text-soft-purple"
                          : "text-soft-cyan"
                        : "text-white/30"
                    }`}
                  />
                </div>
                <span
                  className={`text-sm ${
                    feature.included ? "text-foreground/70" : "text-foreground/40 line-through"
                  }`}
                >
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// COST ANATOMY 3D LAYERS
// =====================================================
const CostAnatomyLayer = ({
  label,
  percentage,
  amount,
  color,
  index,
  total,
  hoveredIndex,
  setHoveredIndex,
}: {
  label: string;
  percentage: number;
  amount: string;
  color: string;
  index: number;
  total: number;
  hoveredIndex: number | null;
  setHoveredIndex: (idx: number | null) => void;
}) => {
  const isHovered = hoveredIndex === index;
  const baseOffset = (total - 1 - index) * 8;
  const hoverOffset = isHovered ? 30 : 0;

  return (
    <div
      className="relative cursor-pointer transition-all duration-500"
      style={{
        transform: `translateY(${-baseOffset - hoverOffset}px) ${isHovered ? 'scale(1.02)' : 'scale(1)'}`,
        zIndex: isHovered ? 10 : total - index,
      }}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* Layer card */}
      <div
        className={`relative p-4 rounded-2xl border transition-all duration-300 ${
          isHovered
            ? "bg-white/10 border-white/20 shadow-2xl"
            : "bg-white/[0.03] border-white/[0.06]"
        }`}
        style={{
          boxShadow: isHovered ? `0 10px 40px ${color}30` : undefined,
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full transition-all duration-300"
              style={{
                backgroundColor: color,
                boxShadow: isHovered ? `0 0 15px ${color}` : undefined,
              }}
            />
            <span className={`text-sm font-medium transition-colors ${isHovered ? 'text-white' : 'text-foreground/70'}`}>
              {label}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-foreground/50">{percentage}%</span>
            <span className="text-sm font-bold" style={{ color }}>
              {amount}
            </span>
          </div>
        </div>
        
        {/* Expanded details on hover */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isHovered ? "max-h-20 mt-3 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: isHovered ? `${percentage}%` : "0%",
                backgroundColor: color,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// ROI CALCULATOR GAUGE
// =====================================================
const ROIGauge = ({ value, max = 500 }: { value: number; max?: number }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const angle = (percentage / 100) * 180 - 90;

  return (
    <div className="relative w-48 h-24 mx-auto">
      {/* Gauge background */}
      <svg className="w-full h-full" viewBox="0 0 100 50">
        {/* Background arc */}
        <path
          d="M 5 50 A 45 45 0 0 1 95 50"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Gradient arc */}
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <path
          d="M 5 50 A 45 45 0 0 1 95 50"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${percentage * 1.41} 141`}
          className="transition-all duration-700"
        />
        {/* Needle */}
        <g transform={`rotate(${angle} 50 50)`} className="transition-transform duration-700">
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="15"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="50" cy="50" r="4" fill="white" />
        </g>
      </svg>
      {/* Value display */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
        <div className="text-2xl font-bold gradient-text-soft">{value}%</div>
      </div>
    </div>
  );
};

// =====================================================
// PREMIUM SLIDER WITH GAUGE
// =====================================================
const ProjectionSlider = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  formatValue,
  icon: Icon,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  formatValue: (value: number) => string;
  icon: React.ComponentType<{ className?: string }>;
}) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="mb-8 last:mb-0">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-soft-cyan/10 to-soft-purple/10 flex items-center justify-center border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-soft-cyan/20 to-transparent" style={{ height: `${percentage}%` }} />
            <Icon className="w-6 h-6 text-soft-cyan relative z-10" />
          </div>
          <label className="text-sm font-medium text-foreground/80">{label}</label>
        </div>
        <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-soft-cyan/10 to-soft-purple/10 border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-soft-cyan/5 to-soft-purple/5 animate-pulse-subtle" />
          <span className="text-lg font-bold gradient-text-soft relative z-10">{formatValue(value)}</span>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 right-0 flex items-center pointer-events-none">
          <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-soft-cyan via-soft-purple to-soft-pink transition-all duration-200"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative w-full h-3 appearance-none bg-transparent cursor-pointer z-10 slider-premium"
        />
      </div>
    </div>
  );
};

// =====================================================
// TIMELINE PROJECTION CHART
// =====================================================
const TimelineProjection = ({
  projections,
}: {
  projections: { year: string; human: number; ai: number }[];
}) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const maxValue = Math.max(...projections.flatMap((p) => [p.human, p.ai]));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), 200);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* 3D perspective container */}
      <div className="relative" style={{ perspective: '1000px' }}>
        <div style={{ transform: 'rotateX(5deg)' }}>
          {/* Timeline track */}
          <div className="absolute left-0 right-0 top-1/2 h-1 bg-gradient-to-r from-soft-pink via-soft-purple to-soft-cyan opacity-30" />
          
          {/* Year waypoints */}
          <div className="flex justify-between items-end pt-8">
            {projections.map((proj, idx) => {
              const humanPercent = (proj.human / maxValue) * 100;
              const aiPercent = (proj.ai / maxValue) * 100;
              const savings = proj.human - proj.ai;

              return (
                <div key={proj.year} className="flex-1 px-2 relative">
                  {/* Waypoint flag */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-soft-cyan border-2 border-white/20 z-10" />
                  
                  {/* Bars */}
                  <div className="flex gap-2 mb-4 h-40 items-end justify-center">
                    {/* Human cost bar */}
                    <div className="w-12 relative">
                      <div
                        className="absolute bottom-0 w-full bg-gradient-to-t from-soft-pink/40 to-soft-pink rounded-t-lg transition-all duration-1000 ease-out"
                        style={{
                          height: animated ? `${humanPercent}%` : "0%",
                          transitionDelay: `${idx * 200}ms`,
                        }}
                      />
                    </div>
                    
                    {/* AI cost bar */}
                    <div className="w-12 relative">
                      <div
                        className="absolute bottom-0 w-full bg-gradient-to-t from-soft-cyan/40 to-soft-cyan rounded-t-lg transition-all duration-1000 ease-out"
                        style={{
                          height: animated ? `${aiPercent}%` : "0%",
                          transitionDelay: `${idx * 200 + 100}ms`,
                        }}
                      />
                      {/* Savings particle trail */}
                      {animated && (
                        <div 
                          className="absolute -right-8 top-1/2 flex items-center gap-1 opacity-0 animate-fade-in"
                          style={{ animationDelay: `${idx * 200 + 500}ms` }}
                        >
                          <div className="w-1 h-1 rounded-full bg-emerald-400" />
                          <div className="w-1 h-1 rounded-full bg-emerald-400 opacity-70" />
                          <div className="w-1 h-1 rounded-full bg-emerald-400 opacity-40" />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Year label */}
                  <div className="text-center">
                    <div className="text-sm font-semibold text-foreground/80 mb-1">{proj.year}</div>
                    <div className="text-xs text-emerald-400 font-medium">
                      Save ${savings.toLocaleString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-center gap-8 mt-8">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-soft-pink to-soft-pink/60" />
          <span className="text-sm text-foreground/60">Traditional</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-soft-cyan to-soft-cyan/60" />
          <span className="text-sm text-foreground/60">AskLena</span>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// FAQ ITEM - DATABASE QUERY STYLE
// =====================================================
const FAQQueryItem = ({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) => {
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShowAnswer(true), 300);
      return () => clearTimeout(timer);
    } else {
      setShowAnswer(false);
    }
  }, [isOpen]);

  return (
    <div className="border-b border-white/5 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-center gap-4 text-left group"
      >
        {/* Query number */}
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono transition-all duration-300 ${
          isOpen ? 'bg-soft-cyan/20 text-soft-cyan' : 'bg-white/5 text-foreground/40'
        }`}>
          {String(index + 1).padStart(2, '0')}
        </div>
        
        {/* Query text */}
        <div className="flex-1">
          <span className="text-soft-cyan/60 font-mono text-xs mr-2">&gt; query:</span>
          <span className="text-foreground/90 font-medium group-hover:text-soft-cyan transition-colors duration-300">
            '{question}'
          </span>
        </div>
        
        {/* Expand indicator */}
        <div
          className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            isOpen ? "bg-soft-cyan/20 rotate-180" : "group-hover:bg-white/10"
          }`}
        >
          <ChevronDown className={`w-4 h-4 ${isOpen ? "text-soft-cyan" : "text-foreground/40"}`} />
        </div>
      </button>
      
      {/* Response */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isOpen ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <div className="pl-12 pr-4">
          {/* Processing indicator */}
          <div className={`flex items-center gap-2 mb-3 text-xs transition-opacity duration-300 ${
            isOpen && !showAnswer ? 'opacity-100' : 'opacity-0 h-0'
          }`}>
            <div className="w-2 h-2 rounded-full bg-soft-cyan animate-pulse" />
            <span className="text-foreground/40 font-mono">processing...</span>
          </div>
          
          {/* Answer */}
          <div className={`transition-all duration-300 ${showAnswer ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-emerald-400/60 font-mono text-xs mr-2">&gt; response:</span>
            <p className="text-foreground/60 text-sm leading-relaxed mt-2 pl-4 border-l-2 border-soft-cyan/20">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// MAIN COMPONENT
// =====================================================
export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);

  // ROI Calculator state
  const [monthlyMinutes, setMonthlyMinutes] = useState(10000);
  const [teamSize, setTeamSize] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(25);

  // Calculations
  const humanMonthlyCost = teamSize * hourlyRate * 160;
  const aiMonthlyCost = monthlyMinutes * 0.5;
  const monthlySavings = Math.max(0, humanMonthlyCost - aiMonthlyCost);
  const annualSavings = monthlySavings * 12;
  const roiPercent = aiMonthlyCost > 0 ? Math.round(((humanMonthlyCost - aiMonthlyCost) / aiMonthlyCost) * 100) : 0;

  // 3-year projections
  const projections = [
    { year: "Year 1", human: humanMonthlyCost * 12, ai: aiMonthlyCost * 12 },
    { year: "Year 2", human: Math.round(humanMonthlyCost * 12 * 1.05), ai: aiMonthlyCost * 12 },
    { year: "Year 3", human: Math.round(humanMonthlyCost * 12 * 1.1), ai: aiMonthlyCost * 12 },
  ];
  const totalSavings = projections.reduce((sum, p) => sum + (p.human - p.ai), 0);

  const pricingPlans = [
    {
      name: "Standard Core",
      price: "$0.50",
      period: "minute",
      description: "Stable, reliable voice AI for growing businesses.",
      features: [
        { text: "Up to 10,000 minutes/month", included: true },
        { text: "40+ languages supported", included: true },
        { text: "Standard integrations", included: true },
        { text: "Email support (48h response)", included: true },
        { text: "Basic analytics dashboard", included: true },
        { text: "Custom voice models", included: false },
        { text: "Priority support", included: false },
      ],
      icon: Sparkles,
      ctaText: "Activate Core",
      tier: "standard" as const,
    },
    {
      name: "Volume Core",
      price: "Custom",
      period: "contact us",
      description: "High-capacity reactor for scaling operations.",
      features: [
        { text: "Unlimited minutes", included: true },
        { text: "Volume-based discounts", included: true },
        { text: "Advanced integrations", included: true },
        { text: "Priority support (4h response)", included: true },
        { text: "Advanced analytics & insights", included: true },
        { text: "Custom voice models", included: true },
        { text: "Dedicated account manager", included: false },
      ],
      icon: Rocket,
      ctaText: "Request Power Quote",
      tier: "volume" as const,
      highlighted: true,
    },
    {
      name: "Enterprise Core",
      price: "Custom",
      period: "contact us",
      description: "Premium fusion reactor for enterprise needs.",
      features: [
        { text: "Everything in Volume", included: true },
        { text: "Dedicated infrastructure", included: true },
        { text: "Custom SLAs (99.99% uptime)", included: true },
        { text: "24/7 premium support", included: true },
        { text: "On-premise deployment option", included: true },
        { text: "Security audit support", included: true },
        { text: "Dedicated account manager", included: true },
      ],
      icon: Crown,
      ctaText: "Request Access",
      tier: "enterprise" as const,
    },
  ];

  const costBreakdown = [
    { label: "Service & Support", value: 50, color: "#8b5cf6", amount: "$0.25" },
    { label: "Voice Generation", value: 24, color: "#06b6d4", amount: "$0.12" },
    { label: "Platform", value: 14, color: "#ec4899", amount: "$0.07" },
    { label: "AI Processing", value: 6, color: "#a855f7", amount: "$0.03" },
    { label: "Speech Recognition", value: 3, color: "#22d3ee", amount: "$0.015" },
    { label: "Voice Transport", value: 3, color: "#f472b6", amount: "$0.015" },
  ];

  const faqs = [
    {
      question: "How is usage calculated?",
      answer:
        "Usage is calculated per minute of conversation, rounded to the nearest second. You only pay for actual conversation time—setup and idle time are not charged.",
    },
    {
      question: "What's included in the base rate?",
      answer:
        "The base rate includes all AI processing, voice generation, speech recognition, platform access, and standard support. There are no hidden fees or surprise charges.",
    },
    {
      question: "Can I switch plans anytime?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Upgrades take effect immediately, while downgrades apply at your next billing cycle.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Yes! We offer a 14-day free trial with up to 1,000 minutes of usage. No credit card required to start—experience the full power of AskLena risk-free.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, ACH bank transfers, and wire transfers. Enterprise accounts can also set up custom billing arrangements.",
    },
    {
      question: "Do you offer volume discounts?",
      answer:
        "Absolutely. Our Volume and Enterprise plans include significant discounts based on usage. Contact our sales team for a custom quote tailored to your needs.",
    },
  ];

  const enterpriseFeatures = [
    {
      icon: Settings,
      title: "Bespoke Development",
      description: "Custom integrations and features built for your specific workflows.",
    },
    {
      icon: Shield,
      title: "Enterprise SLA",
      description: "99.99% uptime guarantee with proactive monitoring.",
    },
    {
      icon: Users,
      title: "VIP Concierge",
      description: "Dedicated account team with 24/7 priority access.",
    },
    {
      icon: Lock,
      title: "Advanced Security",
      description: "SOC 2, HIPAA, GDPR compliance with custom security options.",
    },
  ];

  return (
    <div className="min-h-screen bg-serene-dark">
      <Navigation />

      {/* =====================================================
          HERO SECTION - INVESTMENT PORTAL
          ===================================================== */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated gradient mesh background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-soft-cyan/5 via-soft-purple/5 to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-soft-cyan/8 rounded-full blur-[150px] animate-pulse-subtle" />
          <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-soft-purple/8 rounded-full blur-[120px] animate-float-slow" />
          <div className="absolute top-40 right-1/4 w-[300px] h-[300px] bg-soft-pink/5 rounded-full blur-[100px] animate-float-medium" />
        </div>

        {/* Flowing energy lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-soft-cyan/30 to-transparent"
              style={{
                top: `${20 + i * 15}%`,
                left: '-100%',
                right: '-100%',
                animation: `slideRight ${8 + i * 2}s linear infinite`,
                animationDelay: `${i * 1.5}s`,
              }}
            />
          ))}
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          {/* Energy Portal Visualization */}
          <ScrollReveal className="mb-8">
            <EnergyPortal />
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-cyan/10 border border-soft-cyan/20 mb-6">
                <Target className="w-4 h-4 text-soft-cyan" />
                <span className="text-sm text-soft-cyan font-medium">Value Engine</span>
              </div>
              
              {/* Headline */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="block">Invest Smart.</span>
                <span className="block gradient-text-soft">Scale Infinitely.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto mb-10">
                Transform every dollar into exponential value with AI-powered voice automation
              </p>

              {/* Billing Toggle */}
              <div className="inline-flex items-center gap-4 p-2 rounded-2xl bg-white/[0.03] border border-white/10">
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    !isAnnual
                      ? "bg-gradient-to-r from-soft-cyan to-soft-purple text-white shadow-lg shadow-soft-cyan/20"
                      : "text-foreground/60 hover:text-white"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setIsAnnual(true)}
                  className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative ${
                    isAnnual
                      ? "bg-gradient-to-r from-soft-cyan to-soft-purple text-white shadow-lg shadow-soft-cyan/20"
                      : "text-foreground/60 hover:text-white"
                  }`}
                >
                  Annual
                  {/* Savings badge */}
                  <span className={`absolute -top-3 -right-3 px-2 py-0.5 rounded-full text-xs font-bold transition-all duration-300 ${
                    isAnnual ? "bg-emerald-500 text-white animate-pulse-subtle" : "bg-emerald-500/20 text-emerald-400"
                  }`}>
                    -20%
                  </span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          PRICING CARDS - POWER CORES
          ===================================================== */}
      <section className="py-12 relative">
        {/* Connection lines between cards */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          <div className="absolute top-1/2 left-1/4 right-1/4 h-px bg-gradient-to-r from-soft-cyan/20 via-soft-purple/20 to-soft-pink/20" />
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 md:gap-4 lg:gap-8 items-stretch">
            {pricingPlans.map((plan, index) => (
              <ScrollReveal key={plan.name} delay={index * 100}>
                <PowerCoreCard {...plan} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          COST ANATOMY - 3D EXPLODED LAYERS
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-purple/10 border border-soft-purple/20 mb-6">
              <Database className="w-4 h-4 text-soft-purple" />
              <span className="text-sm text-soft-purple font-medium">Resource Allocation</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cost <span className="gradient-text-soft">Anatomy</span>
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              Hover to explore each layer of your investment
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              {/* Total display */}
              <div className="text-center mb-12">
                <div className="text-sm text-foreground/50 mb-2 uppercase tracking-wider">Total Cost</div>
                <div className="text-5xl md:text-6xl font-bold gradient-text-soft">$0.50</div>
                <div className="text-foreground/40 text-sm mt-2">per minute</div>
              </div>

              {/* Stacked layers */}
              <div className="relative py-8">
                {costBreakdown.map((item, index) => (
                  <CostAnatomyLayer
                    key={item.label}
                    label={item.label}
                    percentage={item.value}
                    amount={item.amount}
                    color={item.color}
                    index={index}
                    total={costBreakdown.length}
                    hoveredIndex={hoveredLayer}
                    setHoveredIndex={setHoveredLayer}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          ROI CALCULATOR - PROJECTION ENGINE
          ===================================================== */}
      <section className="py-24 relative">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-soft-purple/5 rounded-full blur-[200px]" />
        </div>

        <div className="max-w-5xl mx-auto px-6 relative">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-cyan/10 border border-soft-cyan/20 mb-6">
              <Calculator className="w-4 h-4 text-soft-cyan" />
              <span className="text-sm text-soft-cyan font-medium">Projection Engine</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Calculate Your <span className="gradient-text-soft">Transformation</span>
            </h2>
            <p className="text-foreground/60">
              See your savings multiply in real-time
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl relative overflow-hidden">
              {/* Calculation processing effect */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-foreground/40 font-mono">CALCULATING</span>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Input Controls */}
                <div>
                  <h3 className="text-lg font-semibold mb-8 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-soft-cyan/20 flex items-center justify-center">
                      <Cpu className="w-4 h-4 text-soft-cyan" />
                    </div>
                    Input Parameters
                  </h3>
                  <ProjectionSlider
                    label="Monthly Call Minutes"
                    value={monthlyMinutes}
                    onChange={setMonthlyMinutes}
                    min={1000}
                    max={100000}
                    step={1000}
                    formatValue={(v) => v.toLocaleString()}
                    icon={Phone}
                  />
                  <ProjectionSlider
                    label="Team Size"
                    value={teamSize}
                    onChange={setTeamSize}
                    min={1}
                    max={50}
                    formatValue={(v) => `${v} agents`}
                    icon={Users}
                  />
                  <ProjectionSlider
                    label="Hourly Rate"
                    value={hourlyRate}
                    onChange={setHourlyRate}
                    min={10}
                    max={75}
                    formatValue={(v) => `$${v}/hr`}
                    icon={Clock}
                  />
                </div>

                {/* Results - Holographic Projections */}
                <div>
                  <h3 className="text-lg font-semibold mb-8 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-soft-purple/20 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-soft-purple" />
                    </div>
                    Projection Output
                  </h3>

                  <div className="space-y-4">
                    {/* Current Cost - Red tint */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-soft-pink/5 to-transparent border border-soft-pink/20 relative overflow-hidden">
                      <div className="absolute inset-0 bg-soft-pink/5" />
                      <div className="relative">
                        <div className="text-xs text-soft-pink/60 uppercase tracking-wider mb-1 font-mono">
                          Current Annual Cost
                        </div>
                        <div className="text-2xl font-bold text-soft-pink">
                          <AnimatedCounter value={humanMonthlyCost * 12} prefix="$" />
                        </div>
                      </div>
                    </div>

                    {/* AI Cost - Green tint */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-soft-cyan/5 to-transparent border border-soft-cyan/20 relative overflow-hidden">
                      <div className="absolute inset-0 bg-soft-cyan/5" />
                      <div className="relative">
                        <div className="text-xs text-soft-cyan/60 uppercase tracking-wider mb-1 font-mono">
                          AskLena Annual Cost
                        </div>
                        <div className="text-2xl font-bold text-soft-cyan">
                          <AnimatedCounter value={aiMonthlyCost * 12} prefix="$" />
                        </div>
                      </div>
                    </div>

                    {/* Savings - Gold celebration */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-soft-cyan/10 border border-emerald-500/30 relative overflow-hidden">
                      <div className="absolute top-2 right-2">
                        <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                      </div>
                      <div className="relative">
                        <div className="text-xs text-emerald-400/80 uppercase tracking-wider mb-1 font-mono">
                          Annual Savings
                        </div>
                        <div className="text-3xl font-bold text-emerald-400">
                          <AnimatedCounter value={annualSavings} prefix="$" />
                        </div>
                      </div>
                    </div>

                    {/* ROI Gauge */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-soft-purple/10 to-soft-pink/5 border border-soft-purple/20">
                      <div className="text-xs text-soft-purple/60 uppercase tracking-wider mb-4 font-mono text-center">
                        Return on Investment
                      </div>
                      <ROIGauge value={Math.min(roiPercent, 500)} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          3-YEAR PROJECTION - TIMELINE FORECAST
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">Timeline Forecast</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your <span className="gradient-text-soft">Future Savings</span>
            </h2>
            <p className="text-foreground/60">
              Watch your investment compound over time
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl p-8 md:p-10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              <TimelineProjection projections={projections} />

              {/* Total Savings Celebration */}
              <div className="mt-12 pt-8 border-t border-white/10 text-center relative">
                {/* Particle burst background */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]" />
                </div>
                
                <div className="relative">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs text-emerald-400 font-medium uppercase tracking-wider">3-Year Total</span>
                  </div>
                  <div className="text-5xl md:text-6xl font-bold text-emerald-400 mb-2">
                    ${Math.max(0, Math.round(totalSavings)).toLocaleString()}
                  </div>
                  <p className="text-foreground/50 text-sm">
                    Reinvest in growth, not support costs
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          ENTERPRISE - COMMAND SUITE
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Enterprise <span className="text-amber-400">Command Suite</span>
            </h2>
            <p className="text-foreground/60">
              Premium features for organizations that demand excellence
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Animated premium border */}
              <div className="absolute inset-0 rounded-3xl">
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-amber-500/30 via-soft-purple/30 to-amber-500/30 animate-gradient-rotate" style={{ backgroundSize: '200% 100%' }} />
              </div>
              
              {/* Inner content */}
              <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-8 md:p-10 border border-white/10">
                {/* Elite badge */}
                <div className="flex justify-center mb-8">
                  <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-600/20 to-amber-500/10 border border-amber-500/30">
                    <Crown className="w-5 h-5 text-amber-400" />
                    <span className="text-sm font-semibold text-amber-400 uppercase tracking-wider">Elite Access</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {enterpriseFeatures.map((feature, idx) => (
                    <div key={feature.title} className="flex gap-4 group">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-soft-purple/10 flex items-center justify-center flex-shrink-0 border border-amber-500/20 group-hover:border-amber-500/40 transition-colors">
                        <feature.icon className="w-7 h-7 text-amber-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1.5 group-hover:text-amber-400 transition-colors">{feature.title}</h4>
                        <p className="text-foreground/60 text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-white/10 text-center">
                  <button className="bg-gradient-to-r from-amber-600 to-amber-500 text-white px-8 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 hover:-translate-y-0.5 group">
                    <Lock className="w-4 h-4" />
                    Request Elite Access
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          FAQ - INTELLIGENCE DATABASE
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-cyan/10 border border-soft-cyan/20 mb-6">
              <Database className="w-4 h-4 text-soft-cyan" />
              <span className="text-sm text-soft-cyan font-medium font-mono">v2.0</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Intelligence <span className="gradient-text-soft">Database</span>
            </h2>
            <p className="text-foreground/60">
              Query our knowledge base for answers
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-3xl overflow-hidden bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] backdrop-blur-xl">
              {/* Terminal header */}
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-soft-pink/60" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/60" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400/60" />
                  </div>
                  <span className="text-sm text-foreground/40 font-mono">LENA_KNOWLEDGE_BASE</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-foreground/40 font-mono">ONLINE</span>
                </div>
              </div>

              {/* FAQ items */}
              <div className="p-6">
                {faqs.map((faq, index) => (
                  <FAQQueryItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFAQ === index}
                    onToggle={() => setOpenFAQ(openFAQ === index ? null : index)}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================
          CTA SECTION - ACTIVATION
          ===================================================== */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="relative rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-soft-cyan/10 via-soft-purple/10 to-soft-pink/10" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-soft-cyan/10 rounded-full blur-[100px] animate-pulse-subtle" />
              
              {/* Converging energy lines */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-px h-32 bg-gradient-to-b from-soft-cyan/30 to-transparent"
                    style={{
                      left: `${25 + i * 18}%`,
                      top: 0,
                      transform: `rotate(${-20 + i * 13}deg)`,
                      transformOrigin: 'bottom center',
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                  <Rocket className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm text-emerald-400 font-medium">Ready for Launch</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Transform Your Support?
                </h2>
                <p className="text-foreground/60 mb-8 max-w-xl mx-auto">
                  Start your free trial today and experience the future of customer communication.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="bg-gradient-to-r from-soft-cyan to-soft-purple text-white px-8 py-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:shadow-lg hover:shadow-soft-cyan/25 transition-all duration-300 hover:-translate-y-0.5 group">
                    Activate Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="px-8 py-4 rounded-xl text-sm font-semibold border border-white/20 text-white hover:bg-white/5 transition-all duration-300">
                    Talk to Sales
                  </button>
                </div>
                <p className="text-xs text-foreground/40 mt-6">
                  No credit card required • 14-day free trial • 1,000 minutes included
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />

      {/* CSS Keyframes for new animations */}
      <style>{`
        @keyframes slideRight {
          0% { transform: translateX(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes gradient-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-gradient-rotate {
          animation: gradient-rotate 3s ease infinite;
        }
      `}</style>
    </div>
  );
}
