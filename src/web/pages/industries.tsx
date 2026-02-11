import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef, FormEvent } from "react";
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
  Activity,
  Clock,
  Phone,
  Sparkles,
  Send,
  Lock,
  Radio,
  Wifi,
  MapPin,
  Package,
  ShoppingCart,
  TrendingUp,
  Calendar,
  BookOpen,
  ChevronRight,
  Signal,
  Zap,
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

// Global Operations Hub - Massive Globe Visualization
const GlobalOperationsHub = () => {
  return (
    <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px]">
      {/* Deep space glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-cyan-500/10 via-transparent to-transparent blur-3xl" />
      
      {/* Globe sphere with latitude/longitude grid */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="globeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
          <filter id="globeGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Main globe circle */}
        <circle cx="200" cy="200" r="150" fill="none" stroke="url(#globeGradient)" strokeWidth="1" filter="url(#globeGlow)" />
        
        {/* Latitude lines */}
        {[-60, -30, 0, 30, 60].map((lat) => {
          const y = 200 + (lat / 90) * 150;
          const radiusAtLat = Math.sqrt(150 * 150 - (y - 200) * (y - 200));
          return (
            <ellipse
              key={lat}
              cx="200"
              cy={y}
              rx={radiusAtLat}
              ry={radiusAtLat * 0.3}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="0.5"
              strokeOpacity="0.3"
              className="animate-pulse-subtle"
            />
          );
        })}
        
        {/* Longitude lines */}
        {[0, 30, 60, 90, 120, 150].map((lon, i) => (
          <ellipse
            key={lon}
            cx="200"
            cy="200"
            rx={150 * Math.cos((lon * Math.PI) / 180)}
            ry="150"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="0.5"
            strokeOpacity="0.25"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}

        {/* Data arcs connecting continents */}
        <path
          d="M100,180 Q200,100 300,160"
          fill="none"
          stroke="url(#arcGradient)"
          strokeWidth="2"
          strokeDasharray="4 2"
          className="animate-dash-flow"
        />
        <path
          d="M80,220 Q200,300 320,200"
          fill="none"
          stroke="url(#arcGradient)"
          strokeWidth="2"
          strokeDasharray="4 2"
          className="animate-dash-flow-reverse"
        />
        <path
          d="M150,280 Q300,250 280,120"
          fill="none"
          stroke="url(#arcGradient)"
          strokeWidth="2"
          strokeDasharray="4 2"
          className="animate-dash-flow"
          style={{ animationDelay: '1s' }}
        />
      </svg>

      {/* Hotspot dots pulsing on globe */}
      {[
        { x: 25, y: 35, color: 'cyan', delay: 0 },
        { x: 65, y: 40, color: 'purple', delay: 0.3 },
        { x: 45, y: 55, color: 'pink', delay: 0.6 },
        { x: 75, y: 60, color: 'cyan', delay: 0.9 },
        { x: 30, y: 50, color: 'purple', delay: 1.2 },
        { x: 55, y: 30, color: 'pink', delay: 1.5 },
        { x: 80, y: 45, color: 'cyan', delay: 1.8 },
        { x: 40, y: 70, color: 'purple', delay: 2.1 },
      ].map((dot, i) => (
        <div
          key={i}
          className="absolute"
          style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
        >
          {/* Pulse ring */}
          <div
            className={`absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              dot.color === 'cyan' ? 'bg-cyan-400' : dot.color === 'purple' ? 'bg-purple-400' : 'bg-pink-400'
            } opacity-30 animate-ping`}
            style={{ animationDelay: `${dot.delay}s`, animationDuration: '2s' }}
          />
          {/* Core dot */}
          <div
            className={`absolute w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              dot.color === 'cyan' ? 'bg-cyan-400 shadow-cyan-400/50' : dot.color === 'purple' ? 'bg-purple-400 shadow-purple-400/50' : 'bg-pink-400 shadow-pink-400/50'
            } shadow-lg`}
          />
        </div>
      ))}

      {/* Orbiting satellites/icons */}
      <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '40s' }}>
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 backdrop-blur-sm border border-cyan-500/20 flex items-center justify-center">
            <Heart className="w-4 h-4 text-cyan-400" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '35s' }}>
        <div className="absolute top-1/2 right-[5%] -translate-y-1/2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-500/5 backdrop-blur-sm border border-purple-500/20 flex items-center justify-center">
            <Truck className="w-4 h-4 text-purple-400" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '45s' }}>
        <div className="absolute bottom-[15%] left-[10%]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500/20 to-pink-500/5 backdrop-blur-sm border border-pink-500/20 flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-pink-400" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0 animate-reverse-spin" style={{ animationDuration: '50s' }}>
        <div className="absolute bottom-[25%] right-[15%]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 backdrop-blur-sm border border-emerald-500/20 flex items-center justify-center">
            <Banknote className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Central core glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-xl animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 flex items-center justify-center backdrop-blur-sm border border-white/10">
        <Globe className="w-6 h-6 text-cyan-400" />
      </div>
    </div>
  );
};

// Sector Station Card - Healthcare
const HealthcareStation = () => {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] via-[#0a0f1a] to-[#080c14] border border-pink-500/10 p-8 transition-all duration-500 hover:border-pink-500/30 hover:shadow-2xl hover:shadow-pink-500/10">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <pattern id="healthGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ec4899" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#healthGrid)" />
        </svg>
      </div>

      {/* Animated medical cross with heartbeat */}
      <div className="relative mb-6">
        <div className="w-16 h-16 relative">
          {/* Cross */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-4 bg-gradient-to-r from-pink-500/20 to-pink-400/20 rounded-sm" />
            <div className="absolute w-4 h-12 bg-gradient-to-b from-pink-500/20 to-pink-400/20 rounded-sm" />
          </div>
          {/* Heartbeat line */}
          <svg className="absolute -bottom-2 left-0 w-32 h-8" viewBox="0 0 128 32">
            <path
              d="M0,16 L20,16 L25,16 L30,8 L35,24 L40,4 L45,28 L50,12 L55,16 L128,16"
              fill="none"
              stroke="#ec4899"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-heartbeat-line"
            />
          </svg>
        </div>
        {/* Floating medical icons */}
        <div className="absolute -right-2 top-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <Activity className="w-5 h-5 text-pink-400/60 animate-float-gentle" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">Healthcare</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
        HIPAA-compliant voice AI handling appointments, prescriptions, and patient follow-ups with empathetic care.
      </p>

      {/* Vital signs style stat */}
      <div className="flex items-end gap-4 mb-6">
        <div className="flex-1">
          <div className="text-xs text-pink-400 uppercase tracking-wider mb-1 flex items-center gap-2">
            <Activity className="w-3 h-3" />
            Patient Satisfaction
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
            95%
          </div>
        </div>
        {/* Mini heart rate animation */}
        <div className="flex gap-0.5 items-end h-12">
          {[40, 60, 45, 80, 50, 70, 55].map((h, i) => (
            <div
              key={i}
              className="w-1 bg-pink-500/40 rounded-full animate-waveform"
              style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>

      {/* Use cases */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Appointments', 'Prescriptions', 'Follow-ups', 'Insurance'].map((uc) => (
          <span key={uc} className="px-2.5 py-1 text-xs font-medium rounded-full bg-pink-500/10 text-pink-300 border border-pink-500/20">
            {uc}
          </span>
        ))}
      </div>

      <button className="flex items-center gap-2 text-sm font-medium text-pink-400 hover:text-pink-300 transition-colors group/btn">
        Enter Station
        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

// Sector Station Card - Logistics
const LogisticsStation = () => {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] via-[#0a0f1a] to-[#080c14] border border-cyan-500/10 p-8 transition-all duration-500 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10">
      {/* Animated map background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 200 200">
          {/* Route lines being drawn */}
          <path
            d="M20,150 Q60,100 100,120 T180,80"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2"
            strokeDasharray="200"
            className="animate-draw-route"
          />
          <path
            d="M40,180 Q80,140 140,160 T190,120"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="1.5"
            strokeDasharray="200"
            className="animate-draw-route"
            style={{ animationDelay: '0.5s' }}
          />
          {/* Location markers */}
          <circle cx="20" cy="150" r="3" fill="#06b6d4" className="animate-pulse" />
          <circle cx="100" cy="120" r="3" fill="#06b6d4" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
          <circle cx="180" cy="80" r="3" fill="#06b6d4" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
        </svg>
      </div>

      {/* Icon with package animation */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 flex items-center justify-center border border-cyan-500/20 relative overflow-hidden">
          <Truck className="w-8 h-8 text-cyan-400" />
          {/* Moving package indicator */}
          <div className="absolute -right-1 -top-1 w-4 h-4 rounded bg-cyan-400 flex items-center justify-center animate-bounce">
            <Package className="w-2.5 h-2.5 text-[#0c1220]" />
          </div>
        </div>
        <div className="absolute -right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <MapPin className="w-5 h-5 text-cyan-400/60 animate-float-gentle" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">Logistics</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
        Real-time delivery updates, route optimization, and customer inquiries handled at scale.
      </p>

      {/* Speed/tracking visualization */}
      <div className="flex items-end gap-4 mb-6">
        <div className="flex-1">
          <div className="text-xs text-cyan-400 uppercase tracking-wider mb-1 flex items-center gap-2">
            <Clock className="w-3 h-3" />
            Faster Resolution
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            60%
          </div>
        </div>
        {/* Progress tracker */}
        <div className="flex gap-1 items-center">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${i <= 3 ? 'bg-cyan-400' : 'bg-cyan-400/20'} transition-all duration-300`}
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      {/* Use cases */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Tracking', 'Route Updates', 'Dispatch', 'Support'].map((uc) => (
          <span key={uc} className="px-2.5 py-1 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            {uc}
          </span>
        ))}
      </div>

      <button className="flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors group/btn">
        Enter Station
        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

// Sector Station Card - E-commerce
const EcommerceStation = () => {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] via-[#0a0f1a] to-[#080c14] border border-purple-500/10 p-8 transition-all duration-500 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10">
      {/* Transaction flow background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-flow-right" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-flow-right" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-flow-right" style={{ animationDelay: '1s' }} />
      </div>

      {/* Shopping cart with items floating in */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center border border-purple-500/20 relative">
          <ShoppingCart className="w-8 h-8 text-purple-400" />
          {/* Floating item */}
          <div className="absolute -right-2 -top-2 w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-[10px] font-bold text-white animate-bounce">
            3
          </div>
        </div>
        {/* Revenue indicator */}
        <div className="absolute -right-4 top-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <TrendingUp className="w-5 h-5 text-purple-400/60 animate-float-gentle" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">E-commerce</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
        Instant order support, personalized recommendations, and shopping assistance 24/7.
      </p>

      {/* Revenue counter ticking */}
      <div className="flex items-end gap-4 mb-6">
        <div className="flex-1">
          <div className="text-xs text-purple-400 uppercase tracking-wider mb-1 flex items-center gap-2">
            <Banknote className="w-3 h-3" />
            Cost Reduction
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            40%
          </div>
        </div>
        {/* Mini bar chart */}
        <div className="flex gap-1 items-end h-12">
          {[30, 45, 60, 80, 95].map((h, i) => (
            <div
              key={i}
              className="w-2 bg-gradient-to-t from-purple-500/40 to-purple-400/60 rounded-t-sm transition-all duration-500 group-hover:scale-y-110"
              style={{ height: `${h}%`, transitionDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>

      {/* Use cases */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Order Status', 'Returns', 'Recommendations', 'Support'].map((uc) => (
          <span key={uc} className="px-2.5 py-1 text-xs font-medium rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
            {uc}
          </span>
        ))}
      </div>

      <button className="flex items-center gap-2 text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors group/btn">
        Enter Station
        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

// Sector Station Card - Finance
const FinanceStation = () => {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] via-[#0a0f1a] to-[#080c14] border border-emerald-500/10 p-8 transition-all duration-500 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10">
      {/* Stock chart background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20" viewBox="0 0 200 60" preserveAspectRatio="none">
          <path
            d="M0,50 L20,45 L40,48 L60,35 L80,40 L100,25 L120,30 L140,20 L160,22 L180,15 L200,18"
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            className="animate-draw-chart"
          />
          <path
            d="M0,50 L20,45 L40,48 L60,35 L80,40 L100,25 L120,30 L140,20 L160,22 L180,15 L200,18 L200,60 L0,60 Z"
            fill="url(#financeGradient)"
            className="animate-fill-chart"
          />
          <defs>
            <linearGradient id="financeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Security vault icon */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center border border-emerald-500/20 relative">
          <Banknote className="w-8 h-8 text-emerald-400" />
          {/* Security lock indicator */}
          <div className="absolute -right-1 -bottom-1 w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
            <Lock className="w-2.5 h-2.5 text-emerald-400" />
          </div>
        </div>
        {/* Currency floating */}
        <div className="absolute -right-4 top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-lg font-bold text-emerald-400/40 animate-float-gentle">
          $
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">Financial Services</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
        Bank-grade security for account inquiries, fraud alerts, and loan applications.
      </p>

      {/* Uptime stat */}
      <div className="flex items-end gap-4 mb-6">
        <div className="flex-1">
          <div className="text-xs text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-2">
            <Shield className="w-3 h-3" />
            System Uptime
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            99.9%
          </div>
        </div>
        {/* Security indicator */}
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400">SECURE</span>
        </div>
      </div>

      {/* Use cases */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Account Inquiries', 'Fraud Alerts', 'Loans', 'Payments'].map((uc) => (
          <span key={uc} className="px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            {uc}
          </span>
        ))}
      </div>

      <button className="flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors group/btn">
        Enter Station
        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

// Sector Station Card - HR/Talent
const HRStation = () => {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] via-[#0a0f1a] to-[#080c14] border border-amber-500/10 p-8 transition-all duration-500 hover:border-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/10">
      {/* Talent pipeline visualization */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/3 left-0 flex items-center gap-4 animate-flow-right">
          <Users className="w-4 h-4 text-amber-400" />
          <div className="w-8 h-px bg-amber-400" />
          <Users className="w-4 h-4 text-amber-400" />
          <div className="w-8 h-px bg-amber-400" />
          <Check className="w-4 h-4 text-emerald-400" />
        </div>
      </div>

      {/* Icon with people flow */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 flex items-center justify-center border border-amber-500/20 relative">
          <Users className="w-8 h-8 text-amber-400" />
          {/* Success indicator */}
          <div className="absolute -right-1 -top-1 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center">
            <Check className="w-2.5 h-2.5 text-white" />
          </div>
        </div>
        <div className="absolute -right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <Calendar className="w-5 h-5 text-amber-400/60 animate-float-gentle" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">Talent & HR</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
        Automate recruitment screening, employee support, and HR inquiries efficiently.
      </p>

      {/* Time saved stat */}
      <div className="flex items-end gap-4 mb-6">
        <div className="flex-1">
          <div className="text-xs text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-2">
            <Clock className="w-3 h-3" />
            Time Saved
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
            75%
          </div>
        </div>
        {/* Pipeline stages */}
        <div className="flex gap-1 items-center">
          {['Screen', 'Interview', 'Hire'].map((stage, i) => (
            <div key={stage} className="flex items-center">
              <div className={`w-2 h-2 rounded-full ${i < 2 ? 'bg-amber-400' : 'bg-amber-400/40'}`} />
              {i < 2 && <div className="w-3 h-px bg-amber-400/40" />}
            </div>
          ))}
        </div>
      </div>

      {/* Use cases */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Screening', 'Onboarding', 'HR Support', 'Scheduling'].map((uc) => (
          <span key={uc} className="px-2.5 py-1 text-xs font-medium rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
            {uc}
          </span>
        ))}
      </div>

      <button className="flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors group/btn">
        Enter Station
        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

// Sector Station Card - Education
const EducationStation = () => {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] via-[#0a0f1a] to-[#080c14] border border-blue-500/10 p-8 transition-all duration-500 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10">
      {/* Learning path visualization */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <path
            d="M20,180 Q50,150 80,160 T140,120 T180,80 T200,40"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="animate-draw-route"
          />
        </svg>
      </div>

      {/* Graduation cap with stars */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center border border-blue-500/20 relative">
          <GraduationCap className="w-8 h-8 text-blue-400" />
          {/* Achievement stars */}
          <div className="absolute -right-2 -top-2 flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <Sparkles
                key={i}
                className="w-3 h-3 text-yellow-400"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
        <div className="absolute -right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <BookOpen className="w-5 h-5 text-blue-400/60 animate-float-gentle" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">Education</h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-6">
        24/7 support for students and educators with intelligent voice assistance.
      </p>

      {/* Engagement meter */}
      <div className="flex items-end gap-4 mb-6">
        <div className="flex-1">
          <div className="text-xs text-blue-400 uppercase tracking-wider mb-1 flex items-center gap-2">
            <Activity className="w-3 h-3" />
            Availability
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            24/7
          </div>
        </div>
        {/* Engagement visual */}
        <div className="w-12 h-12 relative">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15" fill="none" stroke="#3b82f6" strokeWidth="2" strokeOpacity="0.2" />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="85, 100"
              className="animate-draw-circle"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-blue-400">85%</span>
        </div>
      </div>

      {/* Use cases */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Enrollment', 'Tutoring', 'Admin', 'Support'].map((uc) => (
          <span key={uc} className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
            {uc}
          </span>
        ))}
      </div>

      <button className="flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group/btn">
        Enter Station
        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

// Mission Report Card (Case Study)
const MissionReportCard = ({
  industry,
  companyType,
  challenge,
  solution,
  result,
  color,
}: {
  industry: string;
  companyType: string;
  challenge: string;
  solution: string;
  result: string;
  color: 'cyan' | 'purple' | 'pink' | 'emerald';
}) => {
  const colorClasses = {
    cyan: { border: 'border-cyan-500/20', text: 'text-cyan-400', bg: 'bg-cyan-500/10', tab: 'bg-cyan-500' },
    purple: { border: 'border-purple-500/20', text: 'text-purple-400', bg: 'bg-purple-500/10', tab: 'bg-purple-500' },
    pink: { border: 'border-pink-500/20', text: 'text-pink-400', bg: 'bg-pink-500/10', tab: 'bg-pink-500' },
    emerald: { border: 'border-emerald-500/20', text: 'text-emerald-400', bg: 'bg-emerald-500/10', tab: 'bg-emerald-500' },
  };
  const colors = colorClasses[color];

  return (
    <div className="group relative rotate-[-1deg] hover:rotate-0 transition-transform duration-300">
      {/* Folder tab */}
      <div className={`absolute -top-3 left-6 px-3 py-1 ${colors.tab} rounded-t-md`}>
        <span className="text-xs font-bold text-white uppercase tracking-wider">{industry}</span>
      </div>

      <div className={`relative overflow-hidden rounded-lg bg-gradient-to-br from-[#0c1220] to-[#080c14] ${colors.border} border p-6 pt-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
        {/* Confidential watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-20deg] opacity-[0.03] pointer-events-none">
          <span className="text-6xl font-bold tracking-widest">CLASSIFIED</span>
        </div>

        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10">
          <div className="text-xs text-zinc-500 mb-4">{companyType}</div>

          <div className="mb-4">
            <div className={`text-xs ${colors.text} uppercase tracking-wider font-semibold mb-2 flex items-center gap-2`}>
              <Radio className="w-3 h-3" />
              Mission Objective
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{challenge}</p>
          </div>

          <div className="mb-4">
            <div className={`text-xs ${colors.text} uppercase tracking-wider font-semibold mb-2 flex items-center gap-2`}>
              <Zap className="w-3 h-3" />
              Operation Details
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">{solution}</p>
          </div>

          <div className="pt-4 border-t border-white/5">
            <div className={`text-xs ${colors.text} uppercase tracking-wider font-semibold mb-2 flex items-center gap-2`}>
              <Check className="w-3 h-3" />
              Mission Success
            </div>
            <p className={`text-2xl font-bold ${colors.text}`}>{result}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Security Perimeter - Hexagonal Shield Grid
const SecurityPerimeter = () => {
  const certifications = [
    { name: 'ISO 27001', desc: 'Information Security' },
    { name: 'SOC 2', desc: 'Service Organization' },
    { name: 'GDPR', desc: 'Data Protection' },
    { name: 'HIPAA', desc: 'Healthcare Compliance' },
    { name: 'CCPA', desc: 'Consumer Privacy' },
    { name: 'PCI DSS', desc: 'Payment Security' },
  ];

  return (
    <div className="relative">
      {/* Central shield */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32">
        <div className="absolute inset-0 flex items-center justify-center">
          <Shield className="w-16 h-16 text-cyan-400/30" />
        </div>
        {/* Pulse rings */}
        <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-ping-slow" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-4 rounded-full border border-cyan-500/30 animate-ping-slow" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
      </div>

      {/* Hexagonal certification grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {certifications.map((cert, i) => (
          <div
            key={cert.name}
            className="group relative overflow-hidden"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {/* Hexagonal shape approximation */}
            <div className="relative rounded-xl bg-gradient-to-br from-[#0c1220] to-[#080c14] border border-cyan-500/10 p-6 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 clip-hex">
              {/* Connection line */}
              <div className="absolute top-1/2 right-0 w-1/2 h-px bg-gradient-to-r from-cyan-500/20 to-transparent group-hover:from-cyan-500/40 transition-colors" />
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500/20 transition-colors">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{cert.name}</div>
                  <div className="text-xs text-zinc-500">{cert.desc}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Security features */}
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        {[
          { icon: Lock, text: 'End-to-end encryption for all voice communications' },
          { icon: Globe, text: 'Data residency options for regulatory compliance' },
          { icon: Shield, text: 'Regular third-party security audits' },
          { icon: Activity, text: 'Role-based access control and audit logging' },
        ].map((feature, i) => (
          <div key={i} className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500/20 transition-colors flex-shrink-0">
              <feature.icon className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">{feature.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Establish Connection CTA - Transmission Interface
const TransmissionInterface = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    industry: '',
    message: '',
  });
  const [isTransmitting, setIsTransmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsTransmitting(true);
    setTimeout(() => setIsTransmitting(false), 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1220] via-[#0a0f1a] to-[#080c14] border border-cyan-500/20 p-8 md:p-12">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent animate-scan-vertical" />
      </div>

      {/* Status indicators */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 uppercase tracking-wider font-mono">Connection Secure</span>
        </div>
        <div className="flex items-center gap-2">
          <Signal className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-cyan-400 uppercase tracking-wider font-mono">Signal Strong</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-xs text-cyan-400 uppercase tracking-wider">Incoming Transmission</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Don't See Your <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Industry?</span>
          </h2>
          <p className="text-zinc-400 leading-relaxed mb-6">
            AskLena adapts to any sector. Establish a connection and let's discuss how voice AI can transform your specific business needs.
          </p>

          {/* Connection status */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Encryption</span>
              <span className="text-emerald-400 font-mono">AES-256</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Protocol</span>
              <span className="text-cyan-400 font-mono">SECURE-TLS</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Latency</span>
              <span className="text-purple-400 font-mono">&lt;50ms</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-zinc-500 uppercase tracking-wider block mb-2 font-mono">&gt; identifier:</label>
            <input
              type="text"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all font-mono text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-500 uppercase tracking-wider block mb-2 font-mono">&gt; channel:</label>
            <input
              type="email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all font-mono text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-500 uppercase tracking-wider block mb-2 font-mono">&gt; sector:</label>
            <select
              value={formState.industry}
              onChange={(e) => setFormState({ ...formState, industry: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-white focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all font-mono text-sm appearance-none"
            >
              <option value="" className="bg-[#0c1220]">Select your industry</option>
              <option value="healthcare" className="bg-[#0c1220]">Healthcare</option>
              <option value="logistics" className="bg-[#0c1220]">Logistics</option>
              <option value="ecommerce" className="bg-[#0c1220]">E-commerce</option>
              <option value="finance" className="bg-[#0c1220]">Financial Services</option>
              <option value="hr" className="bg-[#0c1220]">Talent & HR</option>
              <option value="education" className="bg-[#0c1220]">Education</option>
              <option value="other" className="bg-[#0c1220]">Other</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-zinc-500 uppercase tracking-wider block mb-2 font-mono">&gt; message:</label>
            <textarea
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Your transmission..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-600 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all font-mono text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isTransmitting}
            className="w-full group relative px-6 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 disabled:opacity-50"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-mono uppercase tracking-wider text-sm">
              {isTransmitting ? (
                <>
                  <Wifi className="w-4 h-4 animate-pulse" />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Send Transmission
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default function Industries() {
  const caseStudies = [
    {
      industry: 'Healthcare',
      companyType: 'Multi-location Clinic Network',
      challenge: 'Long wait times for appointment scheduling overwhelmed staff during peak hours, leading to missed appointments.',
      solution: 'Deployed Lena to handle 100% of appointment calls with intelligent scheduling, automatic reminders, and follow-up coordination.',
      result: '70% Reduction in Scheduling Calls',
      color: 'pink' as const,
    },
    {
      industry: 'E-commerce',
      companyType: 'Global Fashion Retailer',
      challenge: 'High volume of order status inquiries during peak seasons strained the support team and increased response times.',
      solution: 'Lena integrated with order management to provide instant status updates, process returns, and handle common inquiries.',
      result: '85% Auto-Resolution Rate',
      color: 'purple' as const,
    },
    {
      industry: 'Finance',
      companyType: 'Regional Credit Union',
      challenge: 'Fraud alert calls required immediate customer verification but long hold times delayed critical responses.',
      solution: 'Voice AI with secure identity verification processes fraud alerts in under 30 seconds with bank-grade security.',
      result: '90% Faster Fraud Response',
      color: 'emerald' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-[#08090a]">
      <Navigation />

      {/* Hero Section - Global Operations Hub */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Deep space background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(6,182,212,0.08)_0%,_transparent_70%)]" />
          <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] rounded-full bg-purple-500/5 blur-[150px] animate-float-slow" />
          <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[120px] animate-float-medium" />
        </div>

        {/* Star field */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-px bg-white rounded-full animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: Math.random() * 0.7 + 0.3,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            {/* Left: Content */}
            <div className="flex-1 text-center lg:text-left">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8">
                  <Globe className="w-4 h-4 text-cyan-400 animate-spin-slow" style={{ animationDuration: '10s' }} />
                  <span className="text-sm text-zinc-300 font-mono">SECTOR COMMAND</span>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.05] tracking-tight">
                  <span className="text-white">Powering</span>
                  <br />
                  <span className="text-white">Industries</span>{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-shift">
                    Worldwide
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                  Tailored voice AI solutions that understand your industry's unique compliance requirements, workflows, and customer expectations.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-[1.02]">
                    <span className="relative z-10 flex items-center gap-2">
                      Explore Sectors
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                  <button className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold text-sm flex items-center gap-2 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300">
                    <Phone className="w-4 h-4" />
                    Schedule Briefing
                  </button>
                </div>
              </ScrollReveal>

              {/* Quick stats */}
              <ScrollReveal delay={400}>
                <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8">
                  {[
                    { value: '6+', label: 'Sectors' },
                    { value: '40+', label: 'Languages' },
                    { value: '99.9%', label: 'Uptime' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center lg:text-left">
                      <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        {stat.value}
                      </div>
                      <div className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Globe Visualization */}
            <ScrollReveal delay={400} className="flex-shrink-0">
              <GlobalOperationsHub />
            </ScrollReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-zinc-500 uppercase tracking-wider">Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-cyan-500 to-transparent" />
        </div>
      </section>

      {/* Sector Stations - Industry Showcase */}
      <section className="py-24 relative">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090a] via-[#0a0d12] to-[#08090a]" />

        <div className="relative max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-zinc-300">Industry Solutions</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Sector Stations</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Each industry has unique needs. Enter a station to discover tailored voice AI solutions.
            </p>
          </ScrollReveal>

          {/* Honeycomb-style grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <HealthcareStation />
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <LogisticsStation />
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <EcommerceStation />
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <FinanceStation />
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <HRStation />
            </ScrollReveal>
            <ScrollReveal delay={500}>
              <EducationStation />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission Reports - Case Studies */}
      <section className="py-24 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255,255,255,0.03) 50px, rgba(255,255,255,0.03) 51px)`,
          }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-6">
              <Radio className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-zinc-300 font-mono">DECLASSIFIED</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Mission Reports</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Real results from real deployments. See how organizations achieved their objectives.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <ScrollReveal key={study.industry} delay={index * 100}>
                <MissionReportCard {...study} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Security Perimeter - Compliance */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090a] via-[#0a0f14] to-[#08090a]" />

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-cyan-400 font-mono uppercase tracking-wider">Security Perimeter</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Enterprise-Grade Protection</h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                AskLena meets the strictest industry compliance standards. Our security-first architecture ensures peace of mind for regulated industries.
              </p>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Check className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="font-semibold text-white">Security Score: A+</div>
                  <div className="text-sm text-zinc-500">All systems operational • Last audit: 24h ago</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <SecurityPerimeter />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Establish Connection - CTA */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <TransmissionInterface />
          </ScrollReveal>
        </div>
      </section>

      <Footer />

      {/* Custom animations */}
      <style>{`
        @keyframes dash-flow {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-dash-flow {
          animation: dash-flow 2s linear infinite;
        }
        .animate-dash-flow-reverse {
          animation: dash-flow 2s linear infinite reverse;
        }
        @keyframes heartbeat-line {
          0%, 100% { stroke-dashoffset: 0; }
          50% { stroke-dashoffset: 20; }
        }
        .animate-heartbeat-line {
          stroke-dasharray: 200;
          animation: heartbeat-line 1.5s ease-in-out infinite;
        }
        @keyframes draw-route {
          from { stroke-dashoffset: 200; }
          to { stroke-dashoffset: 0; }
        }
        .animate-draw-route {
          animation: draw-route 3s ease-in-out infinite;
        }
        @keyframes flow-right {
          from { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 1; }
          to { transform: translateX(200%); opacity: 0; }
        }
        .animate-flow-right {
          animation: flow-right 4s ease-in-out infinite;
        }
        @keyframes draw-chart {
          from { stroke-dashoffset: 300; }
          to { stroke-dashoffset: 0; }
        }
        .animate-draw-chart {
          stroke-dasharray: 300;
          animation: draw-chart 2s ease-out forwards;
        }
        @keyframes fill-chart {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fill-chart {
          animation: fill-chart 2s ease-out 1s forwards;
          opacity: 0;
        }
        @keyframes draw-circle {
          from { stroke-dasharray: 0, 100; }
          to { stroke-dasharray: 85, 100; }
        }
        .animate-draw-circle {
          animation: draw-circle 1.5s ease-out forwards;
        }
        @keyframes scan-vertical {
          from { transform: translateY(-100%); }
          to { transform: translateY(100vh); }
        }
        .animate-scan-vertical {
          animation: scan-vertical 3s ease-in-out infinite;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
        .clip-hex {
          clip-path: polygon(5% 0%, 95% 0%, 100% 50%, 95% 100%, 5% 100%, 0% 50%);
        }
      `}</style>
    </div>
  );
}
