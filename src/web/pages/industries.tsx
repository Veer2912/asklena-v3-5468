import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState, useEffect, useRef } from "react";
import { 
  Building2, 
  Stethoscope, 
  GraduationCap, 
  ShoppingBag, 
  Landmark,
  Truck,
  Users,
  ArrowRight,
  Shield,
  Lock,
  Globe,
  Send,
  Radio,
  Zap,
  Target,
  Activity,
  CheckCircle2,
  FileText,
  Stamp,
  AlertTriangle,
  type LucideIcon
} from "lucide-react";

interface Industry {
  icon: LucideIcon;
  name: string;
  codeName: string;
  description: string;
  useCases: string[];
  stats: { label: string; value: string };
  integrations: string[];
  accentColor: string;
  missionStats: { label: string; value: string; status: 'optimal' | 'good' | 'active' }[];
  sectorId: string;
}

const INDUSTRIES: Industry[] = [
  {
    icon: Stethoscope,
    name: "Healthcare",
    codeName: "MEDIC-01",
    description: "HIPAA-compliant voice AI for patient scheduling, appointment reminders, prescription refills, and symptom triage.",
    useCases: ["Appointment Scheduling", "Prescription Refills", "Symptom Triage", "Insurance Verification"],
    stats: { label: "Patient Satisfaction", value: "95%" },
    integrations: ["Epic", "Cerner", "Athena"],
    accentColor: "cyan",
    missionStats: [
      { label: "Call Resolution", value: "89%", status: 'optimal' },
      { label: "Wait Reduction", value: "78%", status: 'optimal' },
      { label: "Cost Savings", value: "45%", status: 'good' },
    ],
    sectorId: "SEC-HLTH",
  },
  {
    icon: Truck,
    name: "Logistics",
    codeName: "CARGO-02",
    description: "Real-time shipment tracking, delivery scheduling, dispatch coordination, and automated customer updates.",
    useCases: ["Shipment Tracking", "Delivery Scheduling", "Dispatch Automation", "Route Updates"],
    stats: { label: "Delivery Accuracy", value: "99.2%" },
    integrations: ["SAP", "Oracle", "Salesforce"],
    accentColor: "purple",
    missionStats: [
      { label: "Query Resolution", value: "92%", status: 'optimal' },
      { label: "Call Volume Cut", value: "65%", status: 'good' },
      { label: "CSAT Score", value: "4.8/5", status: 'optimal' },
    ],
    sectorId: "SEC-LOGS",
  },
  {
    icon: ShoppingBag,
    name: "E-commerce",
    codeName: "RETAIL-03",
    description: "Order tracking, return processing, product recommendations, and personalized shopping assistance.",
    useCases: ["Order Status", "Returns Processing", "Product Queries", "Cart Recovery"],
    stats: { label: "Conversion Lift", value: "34%" },
    integrations: ["Shopify", "Magento", "WooCommerce"],
    accentColor: "pink",
    missionStats: [
      { label: "Cart Recovery", value: "28%", status: 'good' },
      { label: "Support Cost", value: "-52%", status: 'optimal' },
      { label: "Response Time", value: "0.8s", status: 'optimal' },
    ],
    sectorId: "SEC-ECOM",
  },
  {
    icon: Landmark,
    name: "Finance",
    codeName: "VAULT-04",
    description: "Secure voice authentication, account inquiries, transaction support, and fraud detection alerts.",
    useCases: ["Account Balance", "Transaction History", "Fraud Alerts", "Payment Support"],
    stats: { label: "Fraud Detection", value: "99.7%" },
    integrations: ["Plaid", "Stripe", "FIS"],
    accentColor: "cyan",
    missionStats: [
      { label: "Auth Success", value: "99.9%", status: 'optimal' },
      { label: "Call Duration", value: "-45%", status: 'good' },
      { label: "NPS Score", value: "+32", status: 'optimal' },
    ],
    sectorId: "SEC-FNCL",
  },
  {
    icon: Users,
    name: "Talent & HR",
    codeName: "HUMAN-05",
    description: "Automated screening calls, interview scheduling, onboarding support, and employee self-service.",
    useCases: ["Candidate Screening", "Interview Scheduling", "Onboarding", "Benefits Inquiries"],
    stats: { label: "Time-to-Hire", value: "-40%" },
    integrations: ["Workday", "BambooHR", "ADP"],
    accentColor: "purple",
    missionStats: [
      { label: "Screen Rate", value: "3x", status: 'optimal' },
      { label: "No-Show Cut", value: "67%", status: 'good' },
      { label: "HR Efficiency", value: "+55%", status: 'optimal' },
    ],
    sectorId: "SEC-TLNT",
  },
  {
    icon: GraduationCap,
    name: "EdTech",
    codeName: "LEARN-06",
    description: "Admissions inquiries, course registration, student support, and learning assistance.",
    useCases: ["Admissions Info", "Course Registration", "Student Support", "Financial Aid"],
    stats: { label: "Enrollment Rate", value: "+28%" },
    integrations: ["Canvas", "Blackboard", "Moodle"],
    accentColor: "pink",
    missionStats: [
      { label: "Query Resolution", value: "94%", status: 'optimal' },
      { label: "Staff Saved", value: "35%", status: 'good' },
      { label: "Student CSAT", value: "4.7/5", status: 'optimal' },
    ],
    sectorId: "SEC-EDUC",
  },
];

const CASE_STUDIES = [
  {
    company: "Regional Healthcare Network",
    industry: "Healthcare",
    classification: "CASE-ALPHA-001",
    challenge: "Managing 50K+ monthly patient calls with limited staff",
    solution: "Deployed AskLena for appointment scheduling and prescription refills",
    results: ["78% reduction in wait times", "94% patient satisfaction", "$2.1M annual savings"],
    successRate: 94,
    color: "cyan",
  },
  {
    company: "National Logistics Provider",
    industry: "Logistics",
    classification: "CASE-BETA-002",
    challenge: "High call volume during peak delivery seasons",
    solution: "Automated shipment tracking and delivery updates with AI voice",
    results: ["65% fewer support calls", "99.2% tracking accuracy", "24/7 availability"],
    successRate: 99,
    color: "purple",
  },
  {
    company: "E-commerce Marketplace",
    industry: "E-commerce",
    classification: "CASE-GAMMA-003",
    challenge: "Cart abandonment and post-purchase support load",
    solution: "Voice AI for order status, returns, and personalized outreach",
    results: ["28% cart recovery rate", "52% support cost reduction", "34% conversion lift"],
    successRate: 87,
    color: "pink",
  },
];

const COMPLIANCE_BADGES = [
  { name: "ISO 27001", description: "Information Security", icon: Shield },
  { name: "SOC 2", description: "Service Organization Control", icon: Lock },
  { name: "GDPR", description: "Data Protection", icon: Globe },
  { name: "HIPAA", description: "Healthcare Compliance", icon: Stethoscope },
  { name: "CCPA", description: "Consumer Privacy", icon: Users },
  { name: "PCI DSS", description: "Payment Security", icon: Landmark },
];

// Sector Map Hero Component
const SectorMapHero = () => {
  const [activeSector, setActiveSector] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSector((prev) => (prev + 1) % 6);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      {/* Deep space background with grid */}
      <div className="absolute inset-0 bg-void" />
      
      {/* Animated sector grid */}
      <div className="absolute inset-0 opacity-40">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0, 240, 255, 0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 240, 255, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Highlighted grid cells that pulse */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`absolute w-[60px] h-[60px] border transition-all duration-1000 ${
              i === activeSector % 12 ? 'border-cyan/40 bg-cyan/10' : 'border-transparent'
            }`}
            style={{
              left: `${(i % 4) * 25 + 10}%`,
              top: `${Math.floor(i / 4) * 30 + 15}%`,
            }}
          />
        ))}
      </div>

      {/* Data streams flowing between sectors */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.4 }}>
        <defs>
          <linearGradient id="streamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#00f0ff" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {/* Horizontal data streams */}
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={`h-${i}`}>
            <line 
              x1="0%" 
              y1={`${20 + i * 15}%`} 
              x2="100%" 
              y2={`${20 + i * 15}%`}
              stroke="rgba(0, 240, 255, 0.1)"
              strokeWidth="1"
            />
            <circle 
              r="4" 
              fill="#00f0ff" 
              filter="url(#glow)"
              className="data-particle-h"
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <animateMotion
                dur={`${4 + i * 0.5}s`}
                repeatCount="indefinite"
                path={`M0,${window.innerHeight * (0.20 + i * 0.15)} L${window.innerWidth},${window.innerHeight * (0.20 + i * 0.15)}`}
              />
            </circle>
          </g>
        ))}
        {/* Vertical data streams */}
        {Array.from({ length: 4 }).map((_, i) => (
          <g key={`v-${i}`}>
            <line 
              x1={`${25 + i * 18}%`} 
              y1="0%" 
              x2={`${25 + i * 18}%`} 
              y2="100%"
              stroke="rgba(139, 92, 246, 0.1)"
              strokeWidth="1"
            />
            <circle 
              r="3" 
              fill="#8b5cf6" 
              filter="url(#glow)"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <animateMotion
                dur={`${5 + i * 0.4}s`}
                repeatCount="indefinite"
                path={`M${window.innerWidth * (0.25 + i * 0.18)},0 L${window.innerWidth * (0.25 + i * 0.18)},${window.innerHeight}`}
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* Sector nodes on map */}
      <div className="absolute inset-0 pointer-events-none">
        {INDUSTRIES.map((industry, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-500 ${
              activeSector === i ? 'scale-125' : 'scale-100'
            }`}
            style={{
              left: `${15 + (i % 3) * 30}%`,
              top: `${30 + Math.floor(i / 3) * 35}%`,
            }}
          >
            <div className={`relative w-4 h-4 rounded-full ${
              activeSector === i ? 'bg-cyan' : 'bg-cyan/40'
            }`}>
              <div className={`absolute inset-0 rounded-full ${
                activeSector === i ? 'animate-ping bg-cyan/60' : ''
              }`} />
            </div>
            {activeSector === i && (
              <div className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap">
                <span className="text-xs font-mono text-cyan">{industry.sectorId}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Central command display */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {/* Radar sweep */}
        <div className="relative w-[400px] h-[400px]">
          <div className="absolute inset-0 rounded-full border border-cyan/20" />
          <div className="absolute inset-8 rounded-full border border-purple/20" />
          <div className="absolute inset-16 rounded-full border border-pink/20" />
          <div 
            className="absolute inset-0 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0deg, rgba(0, 240, 255, 0.15) 30deg, transparent 60deg)',
              animation: 'spin 4s linear infinite',
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Command header */}
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-void/80 border border-cyan/30 mb-8 animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          <span className="text-xs font-mono text-cyan tracking-wider">SECTOR COMMAND ONLINE</span>
          <div className="w-px h-4 bg-cyan/30" />
          <span className="text-xs font-mono text-foreground/60">6 ACTIVE SECTORS</span>
        </div>
        
        {/* Animated headline */}
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 overflow-hidden">
          <span className="block animate-text-reveal" style={{ animationDelay: '0.1s' }}>
            Voice AI Across
          </span>
          <span className="block gradient-text animate-text-reveal" style={{ animationDelay: '0.3s' }}>
            Every Industry
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          Deploy mission-critical voice solutions tailored to your sector's unique requirements. 
          <br className="hidden md:block" />
          Global coverage. Enterprise-grade security. Real-time intelligence.
        </p>

        {/* Command buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <button className="glow-button px-8 py-4 rounded-lg text-base font-semibold text-void flex items-center gap-3 group">
            <Target className="w-4 h-4" />
            <span>Access Sector Dashboard</span>
          </button>
          <button className="px-8 py-4 rounded-lg glass border border-cyan/20 text-base font-semibold hover:border-cyan/40 transition-all flex items-center gap-3 group">
            <Radio className="w-4 h-4 text-cyan" />
            <span>Request Mission Brief</span>
          </button>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent" />
    </section>
  );
};

// Sector Station Card (Space station control panel style)
const SectorStationCard = ({ industry, index }: { industry: Industry; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotation({ x: y * 10, y: -x * 10 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const accentColors = {
    cyan: { bg: 'bg-cyan', border: 'border-cyan', text: 'text-cyan', glow: 'shadow-cyan/30' },
    purple: { bg: 'bg-purple', border: 'border-purple', text: 'text-purple', glow: 'shadow-purple/30' },
    pink: { bg: 'bg-pink', border: 'border-pink', text: 'text-pink', glow: 'shadow-pink/30' },
  };
  const colors = accentColors[industry.accentColor as keyof typeof accentColors];

  return (
    <div 
      ref={cardRef}
      className="group perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className="relative h-[480px] rounded-2xl overflow-hidden transition-all duration-300"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Station panel background */}
        <div className={`absolute inset-0 bg-gradient-to-b from-surface/90 via-void/95 to-void border ${
          isHovered ? `${colors.border}/40` : 'border-white/5'
        } rounded-2xl transition-colors duration-300`}>
          {/* Scanlines overlay */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
            }}
          />
        </div>

        {/* Panel header */}
        <div className="relative p-6 border-b border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Radar icon display */}
              <div className="relative w-14 h-14">
                <div className={`absolute inset-0 rounded-lg ${colors.bg}/20 border ${colors.border}/30`}>
                  {/* Radar sweep inside icon */}
                  <div 
                    className={`absolute inset-0 rounded-lg overflow-hidden`}
                    style={{
                      background: isHovered 
                        ? `conic-gradient(from 0deg, transparent 0deg, ${industry.accentColor === 'cyan' ? 'rgba(0, 240, 255, 0.3)' : industry.accentColor === 'purple' ? 'rgba(139, 92, 246, 0.3)' : 'rgba(236, 72, 153, 0.3)'} 45deg, transparent 90deg)`
                        : 'transparent',
                      animation: isHovered ? 'spin 2s linear infinite' : 'none',
                    }}
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <industry.icon className={`w-6 h-6 ${colors.text}`} />
                </div>
              </div>
              <div>
                <div className="text-xs font-mono text-foreground/40 mb-0.5">{industry.codeName}</div>
                <div className={`text-lg font-bold ${colors.text}`}>{industry.name}</div>
              </div>
            </div>
            {/* Status badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${colors.bg}/10 border ${colors.border}/20`}>
              <div className={`w-2 h-2 rounded-full ${colors.bg} animate-pulse`} />
              <span className="text-xs font-mono text-foreground/60">SECTOR ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Mission stats holographic display */}
        <div className="relative p-6">
          <div className="text-xs font-mono text-foreground/40 uppercase tracking-wider mb-4">Mission Metrics</div>
          <div className="space-y-3">
            {industry.missionStats.map((stat, i) => (
              <div 
                key={i}
                className="relative p-3 rounded-lg bg-white/[0.02] border border-white/5 overflow-hidden"
              >
                {/* Holographic scan line */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent ${
                    isHovered ? 'animate-shimmer' : ''
                  }`}
                  style={{ backgroundSize: '200% 100%' }}
                />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      stat.status === 'optimal' ? 'bg-green-400' : 
                      stat.status === 'good' ? 'bg-yellow-400' : 'bg-cyan'
                    }`} />
                    <span className="text-sm text-foreground/60">{stat.label}</span>
                  </div>
                  <span className={`text-lg font-bold font-mono ${colors.text}`}>{stat.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deployment status */}
        <div className="relative px-6 pb-6">
          <div className="text-xs font-mono text-foreground/40 uppercase tracking-wider mb-3">Active Deployments</div>
          <div className="flex flex-wrap gap-2">
            {industry.useCases.slice(0, 3).map((useCase, i) => (
              <span
                key={i}
                className={`px-3 py-1.5 rounded-md text-xs bg-white/[0.03] border border-white/10 text-foreground/60 
                  hover:${colors.bg}/20 hover:${colors.border}/30 transition-colors`}
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/5 bg-gradient-to-t from-void/50 to-transparent">
          <button className={`w-full py-3 rounded-lg ${colors.bg}/10 border ${colors.border}/20 
            hover:${colors.bg}/20 hover:${colors.border}/40 transition-all flex items-center justify-center gap-2
            font-semibold text-sm ${colors.text}`}
          >
            <Zap className="w-4 h-4" />
            <span>Access Sector Intel</span>
          </button>
        </div>

        {/* Corner brackets */}
        <div className={`absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 ${colors.border}/30 rounded-tl transition-colors ${isHovered ? `${colors.border}` : ''}`} />
        <div className={`absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 ${colors.border}/30 rounded-tr transition-colors ${isHovered ? `${colors.border}` : ''}`} />
        <div className={`absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 ${colors.border}/30 rounded-bl transition-colors ${isHovered ? `${colors.border}` : ''}`} />
        <div className={`absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 ${colors.border}/30 rounded-br transition-colors ${isHovered ? `${colors.border}` : ''}`} />
      </div>
    </div>
  );
};

// Mission Briefing Card (Classified document style)
const MissionBriefingCard = ({ study, index }: { study: typeof CASE_STUDIES[0]; index: number }) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const colors = {
    cyan: { bg: 'bg-cyan', border: 'border-cyan', text: 'text-cyan' },
    purple: { bg: 'bg-purple', border: 'border-purple', text: 'text-purple' },
    pink: { bg: 'bg-pink', border: 'border-pink', text: 'text-pink' },
  };
  const color = colors[study.color as keyof typeof colors];

  return (
    <div 
      className="group relative"
      onMouseEnter={() => setIsRevealed(true)}
      onMouseLeave={() => setIsRevealed(false)}
    >
      {/* Paper texture background */}
      <div className={`relative rounded-xl overflow-hidden border ${
        isRevealed ? `${color.border}/40` : 'border-white/10'
      } bg-gradient-to-br from-surface/80 via-void/90 to-surface/60 transition-all duration-300`}>
        
        {/* Classification stamp */}
        <div className="absolute top-4 right-4 transform rotate-12 opacity-30 group-hover:opacity-60 transition-opacity">
          <div className={`px-3 py-1 border-2 ${color.border} rounded text-xs font-bold ${color.text} uppercase tracking-wider`}>
            CLASSIFIED
          </div>
        </div>

        {/* Stamp watermark */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-5 group-hover:opacity-10 transition-opacity">
          <Stamp className="w-32 h-32 text-foreground" />
        </div>

        {/* Document header */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <FileText className={`w-4 h-4 ${color.text}`} />
            <span className="text-xs font-mono text-foreground/40">{study.classification}</span>
          </div>
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${color.bg}/20 ${color.text} border ${color.border}/30 mb-3`}>
            {study.industry}
          </div>
          <h3 className="text-lg font-bold group-hover:text-cyan transition-colors">
            {study.company}
          </h3>
        </div>

        {/* Mission details */}
        <div className="p-6 space-y-4">
          {/* Challenge - with redaction effect */}
          <div>
            <div className="flex items-center gap-2 text-xs text-foreground/40 uppercase tracking-wider mb-2">
              <AlertTriangle className="w-3 h-3" />
              <span>Initial Situation</span>
            </div>
            <p className={`text-sm text-foreground/70 ${isRevealed ? '' : 'mission-redacted'}`}>
              {study.challenge}
            </p>
          </div>

          {/* Solution */}
          <div>
            <div className="flex items-center gap-2 text-xs text-foreground/40 uppercase tracking-wider mb-2">
              <Zap className="w-3 h-3" />
              <span>Deployed Solution</span>
            </div>
            <p className="text-sm text-foreground/70">
              {study.solution}
            </p>
          </div>

          {/* Mission success gauge */}
          <div className="pt-4 border-t border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-foreground/40">MISSION SUCCESS RATE</span>
              <span className={`text-lg font-bold font-mono ${color.text}`}>{study.successRate}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <div 
                className={`h-full rounded-full ${color.bg} transition-all duration-1000`}
                style={{ width: isRevealed ? `${study.successRate}%` : '0%' }}
              />
            </div>
          </div>

          {/* Results */}
          <div className="space-y-2">
            {study.results.map((result, i) => (
              <div 
                key={i} 
                className={`flex items-center gap-2 text-sm transition-all duration-300 ${
                  isRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <CheckCircle2 className={`w-4 h-4 ${color.text}`} />
                <span className="text-foreground/70">{result}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Defense Grid Section (Hexagonal shields)
const DefenseGridSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background energy grid */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(0, 240, 255, 0.1) 0%, transparent 50%),
              linear-gradient(to right, rgba(0, 240, 255, 0.02) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 240, 255, 0.02) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 40px 40px, 40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-void/80 border border-purple/30 mb-6">
            <Shield className="w-3 h-3 text-purple" />
            <span className="text-xs font-mono text-purple tracking-wider">DEFENSE GRID ACTIVE</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Enterprise-Grade <span className="gradient-text">Protection</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Multi-layered security architecture protecting your data across all sectors
          </p>
        </div>

        {/* Hexagonal defense grid */}
        <div className="relative flex items-center justify-center py-12">
          {/* Central shield core */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* Outer rotating ring */}
              <div 
                className="absolute -inset-20 rounded-full border border-cyan/10"
                style={{ animation: 'spin 20s linear infinite' }}
              />
              <div 
                className="absolute -inset-16 rounded-full border border-purple/10"
                style={{ animation: 'spin 15s linear infinite reverse' }}
              />
              {/* Core glow */}
              <div className="w-24 h-24 rounded-full bg-gradient-radial from-cyan/20 via-purple/10 to-transparent blur-xl" />
            </div>
          </div>

          {/* Hexagonal badge grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
            {COMPLIANCE_BADGES.map((badge, index) => (
              <div 
                key={index}
                className="group relative"
              >
                {/* Connection lines to center (visible on larger screens) */}
                <div className="hidden lg:block absolute top-1/2 left-1/2 w-20 h-px bg-gradient-to-r from-cyan/20 to-transparent transform -translate-y-1/2 origin-left"
                  style={{ 
                    transform: `translateY(-50%) rotate(${-30 + index * 12}deg)`,
                  }}
                />

                {/* Hexagonal shield shape */}
                <div className="relative p-6 rounded-xl overflow-hidden">
                  {/* Force field effect */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-b from-cyan/5 via-purple/5 to-transparent 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <div 
                    className="absolute inset-0 border border-cyan/10 rounded-xl 
                      group-hover:border-cyan/30 transition-all duration-300"
                  />
                  
                  {/* Energy pulse on hover */}
                  <div 
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.1) 0%, transparent 70%)',
                      animation: 'pulse 2s ease-in-out infinite',
                    }}
                  />

                  {/* Shield icon */}
                  <div className="relative flex flex-col items-center">
                    <div className="relative mb-4">
                      {/* Rotating border */}
                      <div 
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: 'conic-gradient(from 0deg, rgba(0, 240, 255, 0.3), rgba(139, 92, 246, 0.3), rgba(0, 240, 255, 0.3))',
                          animation: 'spin 4s linear infinite',
                          opacity: 0,
                        }}
                      />
                      <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-cyan/20 via-purple/10 to-pink/10 
                        border border-white/10 flex items-center justify-center
                        group-hover:border-cyan/30 group-hover:shadow-lg group-hover:shadow-cyan/20 transition-all duration-300">
                        <badge.icon className="w-7 h-7 text-foreground group-hover:text-cyan transition-colors" />
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-foreground group-hover:text-cyan transition-colors mb-1">
                        {badge.name}
                      </div>
                      <div className="text-xs text-foreground/40">{badge.description}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security status bar */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div 
                    key={i}
                    className="w-1.5 h-6 rounded-full bg-green-400"
                    style={{ 
                      opacity: 1 - (i * 0.1),
                      animation: `pulse ${1 + i * 0.2}s ease-in-out infinite`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
              <span className="text-sm font-mono text-foreground/60">ALL SHIELDS OPERATIONAL</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-400" />
              <span className="text-sm font-bold text-green-400">100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Mission Control Request CTA
const MissionControlCTA = () => {
  const [email, setEmail] = useState("");
  const [industry, setIndustry] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = () => {
    setIsSending(true);
    setTimeout(() => setIsSending(false), 2000);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Terminal-style background */}
      <div className="absolute inset-0">
        {/* Scrolling binary code background */}
        <div className="absolute inset-0 opacity-5 overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-xs font-mono text-cyan whitespace-nowrap"
              style={{
                left: `${i * 5}%`,
                animation: `scroll-down ${10 + Math.random() * 10}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            >
              {Array.from({ length: 50 }).map(() => Math.round(Math.random())).join('')}
            </div>
          ))}
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6">
        {/* Terminal window */}
        <div className="rounded-2xl overflow-hidden border border-cyan/20 bg-void/90 backdrop-blur-xl">
          {/* Terminal header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-surface/50">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs font-mono text-foreground/40">mission_request.exe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              <span className="text-xs font-mono text-cyan">CONNECTED</span>
            </div>
          </div>

          {/* Terminal content */}
          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink/10 border border-pink/20 mb-6">
                <Building2 className="w-3 h-3 text-pink" />
                <span className="text-xs font-mono text-pink">NEW SECTOR REQUEST</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Don't See Your <span className="gradient-text">Industry</span>?
              </h2>
              
              {/* Terminal-style prompt */}
              <div className="inline-flex items-center gap-2 text-sm font-mono text-foreground/50">
                <span className="text-cyan">&gt;</span>
                <span>Initialize custom sector deployment protocol</span>
                <span className="w-2 h-4 bg-cyan/60 animate-pulse" />
              </div>
            </div>

            {/* Form fields styled as terminal inputs */}
            <div className="max-w-md mx-auto space-y-4">
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan font-mono text-sm">&gt; email:</div>
                <input
                  type="email"
                  placeholder="Enter work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-24 pr-4 py-4 rounded-lg bg-white/5 border border-white/10 text-foreground 
                    font-mono placeholder:text-foreground/30 
                    focus:border-cyan/50 focus:outline-none focus:ring-2 focus:ring-cyan/20 transition-all"
                />
              </div>
              
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan font-mono text-sm">&gt; sector:</div>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full pl-24 pr-4 py-4 rounded-lg bg-white/5 border border-white/10 text-foreground 
                    font-mono focus:border-cyan/50 focus:outline-none focus:ring-2 focus:ring-cyan/20 
                    transition-all appearance-none cursor-pointer"
                >
                  <option value="" className="bg-void">Select sector</option>
                  <option value="insurance" className="bg-void">Insurance</option>
                  <option value="telecom" className="bg-void">Telecommunications</option>
                  <option value="government" className="bg-void">Government</option>
                  <option value="automotive" className="bg-void">Automotive</option>
                  <option value="energy" className="bg-void">Energy & Utilities</option>
                  <option value="other" className="bg-void">Other</option>
                </select>
              </div>

              {/* Submit button */}
              <button 
                onClick={handleSubmit}
                className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center gap-3 
                  transition-all duration-300 ${
                  isSending 
                    ? 'bg-cyan/20 border border-cyan/30 text-cyan' 
                    : 'glow-button text-void'
                }`}
              >
                {isSending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-cyan/30 border-t-cyan rounded-full animate-spin" />
                    <span className="font-mono">TRANSMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Mission Request</span>
                  </>
                )}
              </button>
            </div>

            {/* Terminal output line */}
            <div className="mt-8 text-center">
              <span className="text-xs font-mono text-foreground/40">
                <span className="text-green-400">[OK]</span> Response time: &lt;24h | Priority: HIGH
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Industries = () => {
  return (
    <div className="min-h-screen bg-void page-transition-enter">
      <Navigation />
      
      <main id="main-content">
        {/* Sector Map Hero */}
        <SectorMapHero />

        {/* Sector Stations Grid */}
        <section className="py-24" aria-labelledby="industry-solutions-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-void/80 border border-cyan/30 mb-6">
                <Target className="w-3 h-3 text-cyan" />
                <span className="text-xs font-mono text-cyan tracking-wider">SECTOR STATIONS</span>
              </div>
              <h2 id="industry-solutions-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Active <span className="gradient-text">Deployment Zones</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Monitor real-time performance across all operational sectors. Hover for detailed mission intel.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {INDUSTRIES.map((industry, index) => (
                <SectorStationCard key={index} industry={industry} index={index} />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* Mission Briefings */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-void/80 border border-purple/30 mb-6">
                <FileText className="w-3 h-3 text-purple" />
                <span className="text-xs font-mono text-purple tracking-wider">MISSION ARCHIVES</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Declassified <span className="gradient-text">Mission Reports</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Review successful deployment outcomes across multiple sectors
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {CASE_STUDIES.map((study, index) => (
                <MissionBriefingCard key={index} study={study} index={index} />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* Defense Grid */}
        <DefenseGridSection />

        <div className="section-divider" aria-hidden="true" />

        {/* Mission Control Request */}
        <MissionControlCTA />
      </main>

      <Footer />
    </div>
  );
};

export default Industries;
