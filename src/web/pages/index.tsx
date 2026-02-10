import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { FAQ } from "../components/FAQ";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { ScrollReveal, PageTransition, StaggerContainer } from "../components/ScrollReveal";
import { useState, useEffect, useRef } from "react";
import {
  Globe,
  Brain,
  Zap,
  Shield,
  MessageSquare,
  Languages,
  Check,
  Play,
  ArrowRight,
  Mic,
  Clock,
} from "lucide-react";

// Neural Network Node Component
const NeuralNode = ({ 
  x, 
  y, 
  size = 6, 
  delay = 0, 
  color = "cyan" 
}: { 
  x: number; 
  y: number; 
  size?: number; 
  delay?: number; 
  color?: string;
}) => {
  const colorMap: Record<string, string> = {
    cyan: "bg-cyan shadow-[0_0_20px_rgba(0,240,255,0.8)]",
    purple: "bg-purple shadow-[0_0_20px_rgba(139,92,246,0.8)]",
    pink: "bg-pink shadow-[0_0_20px_rgba(236,72,153,0.8)]",
  };
  
  return (
    <div
      className={`absolute rounded-full ${colorMap[color]} neural-node-pulse`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        animationDelay: `${delay}s`,
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
};

// Synapse Connection Component
const SynapseConnection = ({ 
  x1, 
  y1, 
  x2, 
  y2, 
  delay = 0 
}: { 
  x1: number; 
  y1: number; 
  x2: number; 
  y2: number; 
  delay?: number;
}) => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    style={{ overflow: 'visible' }}
  >
    <defs>
      <linearGradient id={`synapse-grad-${x1}-${y1}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="rgba(0, 240, 255, 0.1)" />
        <stop offset="50%" stopColor="rgba(139, 92, 246, 0.4)" />
        <stop offset="100%" stopColor="rgba(0, 240, 255, 0.1)" />
      </linearGradient>
    </defs>
    <line
      x1={`${x1}%`}
      y1={`${y1}%`}
      x2={`${x2}%`}
      y2={`${y2}%`}
      stroke={`url(#synapse-grad-${x1}-${y1})`}
      strokeWidth="1"
      className="synapse-line"
      style={{ animationDelay: `${delay}s` }}
    />
    {/* Data particle traveling along synapse */}
    <circle r="2" fill="#00f0ff" className="synapse-particle" style={{ animationDelay: `${delay}s` }}>
      <animateMotion
        dur="3s"
        repeatCount="indefinite"
        begin={`${delay}s`}
        path={`M${x1 * 3.2},${y1 * 3.2} L${x2 * 3.2},${y2 * 3.2}`}
      />
    </circle>
  </svg>
);

// Floating Data Card Component
const FloatingDataCard = ({ 
  text, 
  x, 
  y, 
  delay = 0 
}: { 
  text: string; 
  x: number; 
  y: number; 
  delay?: number;
}) => (
  <div
    className="absolute glass-card rounded-lg px-3 py-2 text-xs floating-data-card hidden lg:block"
    style={{
      left: `${x}%`,
      top: `${y}%`,
      animationDelay: `${delay}s`,
    }}
  >
    <div className="flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
      <span className="text-foreground/70 typing-effect" style={{ animationDelay: `${delay + 0.5}s` }}>
        {text}
      </span>
    </div>
  </div>
);

// Orbital Icon Component
const OrbitalIcon = ({ 
  Icon, 
  orbitRadius, 
  orbitDuration, 
  startAngle = 0, 
  reverse = false 
}: { 
  Icon: React.ComponentType<{ className?: string }>; 
  orbitRadius: number; 
  orbitDuration: number; 
  startAngle?: number; 
  reverse?: boolean;
}) => (
  <div
    className="absolute left-1/2 top-1/2 orbital-container"
    style={{
      width: orbitRadius * 2,
      height: orbitRadius * 2,
      marginLeft: -orbitRadius,
      marginTop: -orbitRadius,
      animation: `orbit ${orbitDuration}s linear infinite ${reverse ? 'reverse' : ''}`,
      animationDelay: `${-startAngle / 360 * orbitDuration}s`,
    }}
  >
    <div
      className="absolute glass-card p-2 rounded-lg orbital-icon"
      style={{
        left: '100%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        animation: `orbit-counter ${orbitDuration}s linear infinite ${reverse ? '' : 'reverse'}`,
        animationDelay: `${-startAngle / 360 * orbitDuration}s`,
      }}
    >
      <Icon className="w-4 h-4 text-cyan" />
    </div>
  </div>
);

// HUD Stat Display Component
const HUDStat = ({ 
  value, 
  label, 
  delay = 0 
}: { 
  value: string; 
  label: string; 
  delay?: number;
}) => (
  <div 
    className="hud-stat relative px-4 py-3 animate-fade-in"
    style={{ animationDelay: `${delay}s` }}
  >
    {/* Corner brackets */}
    <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-cyan/60" />
    <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-cyan/60" />
    <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-cyan/60" />
    <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-cyan/60" />
    
    {/* Scanning line */}
    <div className="absolute inset-0 overflow-hidden rounded">
      <div className="hud-scanline" />
    </div>
    
    <div className="relative">
      <div className="text-xl font-bold text-cyan digital-flicker">{value}</div>
      <div className="text-xs text-foreground/50 uppercase tracking-wider">{label}</div>
    </div>
  </div>
);

// Magnetic Button Component
const MagneticButton = ({ 
  children, 
  primary = false, 
  className = "" 
}: { 
  children: React.ReactNode; 
  primary?: boolean; 
  className?: string;
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.15;
    const deltaY = (e.clientY - centerY) * 0.15;
    setPosition({ x: deltaX, y: deltaY });
  };
  
  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };
  
  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-button ${primary ? 'magnetic-button-primary' : 'magnetic-button-secondary'} ${className}`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <span className="magnetic-button-content">{children}</span>
      {primary && <div className="liquid-border" />}
    </button>
  );
};

// Morphing Waveform SVG Component
const MorphingWaveform = () => {
  const pathRef = useRef<SVGPathElement>(null);
  
  return (
    <div className="morphing-waveform-container">
      <svg 
        viewBox="0 0 400 100" 
        className="w-full h-20 morphing-waveform"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
            <stop offset="25%" stopColor="#8b5cf6" stopOpacity="1" />
            <stop offset="50%" stopColor="#ec4899" stopOpacity="1" />
            <stop offset="75%" stopColor="#8b5cf6" stopOpacity="1" />
            <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          {/* Iridescent shimmer filter */}
          <filter id="iridescent">
            <feTurbulence type="turbulence" baseFrequency="0.01" numOctaves="2" result="turbulence" seed="5">
              <animate attributeName="baseFrequency" values="0.01;0.02;0.01" dur="10s" repeatCount="indefinite"/>
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="5" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>
        
        {/* Background wave glow */}
        <path
          ref={pathRef}
          d="M0,50 Q50,20 100,50 T200,50 T300,50 T400,50"
          fill="none"
          stroke="url(#waveGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          filter="url(#glow)"
          opacity="0.3"
          className="wave-morph-bg"
        />
        
        {/* Main morphing wave */}
        <path
          d="M0,50 Q50,20 100,50 T200,50 T300,50 T400,50"
          fill="none"
          stroke="url(#waveGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#glow)"
          className="wave-morph"
        />
        
        {/* Secondary shimmer layer */}
        <path
          d="M0,50 Q50,30 100,50 T200,50 T300,50 T400,50"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="2"
          strokeLinecap="round"
          className="wave-morph-shimmer"
        />
      </svg>
    </div>
  );
};

// Particle Constellation Background
const ParticleConstellation = () => {
  const particles = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1 + Math.random() * 2,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 20,
  }));
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="constellation-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
      {/* Connection lines rendered via CSS */}
      <svg className="absolute inset-0 w-full h-full constellation-lines">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0, 240, 255, 0)" />
            <stop offset="50%" stopColor="rgba(0, 240, 255, 0.15)" />
            <stop offset="100%" stopColor="rgba(0, 240, 255, 0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

// Neural Brain Visualization
const NeuralBrainVisualization = () => {
  // Define neural network nodes
  const nodes = [
    // Core nodes
    { x: 50, y: 50, size: 10, color: "cyan" },
    // Inner ring
    { x: 35, y: 35, size: 6, color: "purple" },
    { x: 65, y: 35, size: 6, color: "purple" },
    { x: 35, y: 65, size: 6, color: "pink" },
    { x: 65, y: 65, size: 6, color: "pink" },
    // Outer ring
    { x: 25, y: 50, size: 5, color: "cyan" },
    { x: 75, y: 50, size: 5, color: "cyan" },
    { x: 50, y: 25, size: 5, color: "purple" },
    { x: 50, y: 75, size: 5, color: "purple" },
    // Peripheral nodes
    { x: 20, y: 30, size: 4, color: "pink" },
    { x: 80, y: 30, size: 4, color: "pink" },
    { x: 20, y: 70, size: 4, color: "cyan" },
    { x: 80, y: 70, size: 4, color: "cyan" },
  ];
  
  // Define connections
  const connections = [
    { x1: 50, y1: 50, x2: 35, y2: 35 },
    { x1: 50, y1: 50, x2: 65, y2: 35 },
    { x1: 50, y1: 50, x2: 35, y2: 65 },
    { x1: 50, y1: 50, x2: 65, y2: 65 },
    { x1: 50, y1: 50, x2: 25, y2: 50 },
    { x1: 50, y1: 50, x2: 75, y2: 50 },
    { x1: 50, y1: 50, x2: 50, y2: 25 },
    { x1: 50, y1: 50, x2: 50, y2: 75 },
    { x1: 35, y1: 35, x2: 20, y2: 30 },
    { x1: 65, y1: 35, x2: 80, y2: 30 },
    { x1: 35, y1: 65, x2: 20, y2: 70 },
    { x1: 65, y1: 65, x2: 80, y2: 70 },
    { x1: 35, y1: 35, x2: 25, y2: 50 },
    { x1: 65, y1: 35, x2: 75, y2: 50 },
    { x1: 35, y1: 35, x2: 50, y2: 25 },
    { x1: 65, y1: 35, x2: 50, y2: 25 },
  ];
  
  return (
    <div className="neural-brain-container">
      {/* 3D rotating brain effect - multiple layers */}
      <div className="brain-rotation-wrapper">
        {/* Outermost glow */}
        <div className="brain-outer-glow" />
        
        {/* Orbital rings */}
        <div className="brain-ring brain-ring-1" />
        <div className="brain-ring brain-ring-2" />
        <div className="brain-ring brain-ring-3" />
        
        {/* Neural connections */}
        <div className="neural-connections">
          {connections.map((conn, i) => (
            <SynapseConnection key={i} {...conn} delay={i * 0.2} />
          ))}
        </div>
        
        {/* Neural nodes */}
        <div className="neural-nodes">
          {nodes.map((node, i) => (
            <NeuralNode key={i} {...node} delay={i * 0.15} />
          ))}
        </div>
        
        {/* Central core pulse */}
        <div className="brain-core">
          <div className="brain-core-inner" />
          <div className="brain-core-pulse" />
          <div className="brain-core-pulse-2" />
        </div>
      </div>
      
      {/* Orbital icons */}
      <div className="orbital-system">
        <OrbitalIcon Icon={Mic} orbitRadius={140} orbitDuration={20} startAngle={0} />
        <OrbitalIcon Icon={Globe} orbitRadius={140} orbitDuration={20} startAngle={90} />
        <OrbitalIcon Icon={Clock} orbitRadius={140} orbitDuration={20} startAngle={180} />
        <OrbitalIcon Icon={Shield} orbitRadius={140} orbitDuration={20} startAngle={270} />
        
        <OrbitalIcon Icon={Brain} orbitRadius={180} orbitDuration={30} startAngle={45} reverse />
        <OrbitalIcon Icon={Zap} orbitRadius={180} orbitDuration={30} startAngle={135} reverse />
        <OrbitalIcon Icon={MessageSquare} orbitRadius={180} orbitDuration={30} startAngle={225} reverse />
        <OrbitalIcon Icon={Languages} orbitRadius={180} orbitDuration={30} startAngle={315} reverse />
      </div>
    </div>
  );
};

// Holographic Text Component
const HolographicText = ({ children }: { children: string }) => {
  const words = children.split(' ');
  
  return (
    <span className="holographic-text-container">
      {words.map((word, i) => (
        <span 
          key={i} 
          className="holographic-word"
          style={{ animationDelay: `${i * 0.15}s` }}
        >
          {word}
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </span>
  );
};

// Hero Section with Neural Network Voice Visualization
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" aria-label="Hero">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-void via-deep to-void" />
      
      {/* Animated deep space grid */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.02) 1px, transparent 1px),
            linear-gradient(rgba(139, 92, 246, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 20px 20px, 20px 20px',
        }}
        aria-hidden="true"
      />
      
      {/* Particle constellation background */}
      <ParticleConstellation />
      
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-radial from-cyan/10 via-transparent to-transparent blur-3xl animate-pulse-slow" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-radial from-purple/10 via-transparent to-transparent blur-3xl animate-pulse-slow" style={{ animationDelay: '-3s' }} aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-radial from-pink/5 via-transparent to-transparent blur-3xl animate-pulse-slow" style={{ animationDelay: '-6s' }} aria-hidden="true" />

      {/* Floating data cards */}
      <FloatingDataCard text="Processing call..." x={8} y={25} delay={0.5} />
      <FloatingDataCard text="Language: Japanese" x={85} y={30} delay={1.2} />
      <FloatingDataCard text="Sentiment: Positive" x={10} y={70} delay={1.8} />
      <FloatingDataCard text="Response: 187ms" x={82} y={65} delay={2.4} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left column - Text content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan/20 mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" aria-hidden="true" />
              <span className="text-sm text-foreground/80">Enterprise Voice AI Platform</span>
            </div>

            {/* Holographic Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="holographic-headline">
                <HolographicText>Voice AI That</HolographicText>
              </span>
              <br />
              <span className="gradient-text holographic-shimmer-text">
                <HolographicText>Sounds Human</HolographicText>
              </span>
            </h1>

            {/* Scanline overlay on headline */}
            <div className="scanline-overlay" aria-hidden="true" />

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-foreground/60 max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Deploy intelligent voice agents that handle thousands of conversations simultaneously. 
              Natural, contextual, and available 24/7 in 40+ languages.
            </p>

            {/* Morphing Voice Waveform */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <MorphingWaveform />
            </div>

            {/* Magnetic CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <MagneticButton primary className="flex items-center gap-2">
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton className="flex items-center gap-2">
                <Play className="w-4 h-4 text-cyan" />
                <span>Watch Demo</span>
              </MagneticButton>
            </div>

            {/* HUD-style Stats */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <HUDStat value="99.9%" label="Uptime" delay={0.8} />
              <HUDStat value="10K+" label="Concurrent" delay={0.9} />
              <HUDStat value="<200ms" label="Response" delay={1.0} />
            </div>
          </div>
          
          {/* Right column - Neural Brain Visualization */}
          <div className="relative order-1 lg:order-2 flex items-center justify-center">
            <div className="hero-brain-wrapper animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <NeuralBrainVisualization />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-void to-transparent" aria-hidden="true" />
    </section>
  );
};

// Features Section - Floating Hexagonal Grid
const FEATURES = [
  {
    icon: Languages,
    title: "Natural Speech",
    description: "Fluent conversations in 40+ languages with natural accents and expressions.",
    color: "cyan",
    iconAnimation: "speech-waves",
  },
  {
    icon: Brain,
    title: "Contextual Intelligence",
    description: "Advanced AI that understands context and handles complex multi-turn dialogues.",
    color: "purple",
    iconAnimation: "neural-pulse",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Deploy worldwide with low-latency infrastructure in 30+ regions.",
    color: "pink",
    iconAnimation: "globe-rotate",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Sub-200ms response times ensure natural conversation flow.",
    color: "cyan",
    iconAnimation: "electric-spark",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2, HIPAA, GDPR, and ISO 27001 compliant with encryption.",
    color: "purple",
    iconAnimation: "shield-scan",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Ready",
    description: "Deploy across phone, web, mobile apps, and messaging platforms.",
    color: "pink",
    iconAnimation: "connect-nodes",
  },
];

// Hexagonal Feature Card Component
const HexFeatureCard = ({ 
  feature, 
  index, 
  isHovered,
  onHover,
}: { 
  feature: typeof FEATURES[0]; 
  index: number;
  isHovered: boolean;
  onHover: (index: number | null) => void;
}) => {
  const colorMap: Record<string, { glow: string; border: string; text: string; bg: string }> = {
    cyan: { 
      glow: "rgba(0, 240, 255, 0.6)", 
      border: "rgba(0, 240, 255, 0.4)", 
      text: "text-cyan",
      bg: "from-cyan/20 to-cyan/5"
    },
    purple: { 
      glow: "rgba(139, 92, 246, 0.6)", 
      border: "rgba(139, 92, 246, 0.4)", 
      text: "text-purple",
      bg: "from-purple/20 to-purple/5"
    },
    pink: { 
      glow: "rgba(236, 72, 153, 0.6)", 
      border: "rgba(236, 72, 153, 0.4)", 
      text: "text-pink",
      bg: "from-pink/20 to-pink/5"
    },
  };
  
  const colors = colorMap[feature.color];
  
  return (
    <div 
      className="hex-card-wrapper group"
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      <div 
        className={`hex-card ${isHovered ? 'hex-card-active' : ''}`}
        style={{
          '--hex-glow': colors.glow,
          '--hex-border': colors.border,
        } as React.CSSProperties}
      >
        {/* Hexagon SVG Shape with glass effect */}
        <svg className="hex-shape" viewBox="0 0 200 230" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id={`hex-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(18, 18, 26, 0.7)" />
              <stop offset="100%" stopColor="rgba(18, 18, 26, 0.4)" />
            </linearGradient>
            <linearGradient id={`hex-border-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors.border} />
              <stop offset="50%" stopColor="rgba(255, 255, 255, 0.1)" />
              <stop offset="100%" stopColor={colors.border} />
            </linearGradient>
            <filter id={`hex-glow-${index}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          
          {/* Background hexagon */}
          <polygon 
            className="hex-bg"
            points="100,5 190,60 190,170 100,225 10,170 10,60"
            fill={`url(#hex-grad-${index})`}
          />
          
          {/* Border hexagon with animated glow */}
          <polygon 
            className="hex-border"
            points="100,5 190,60 190,170 100,225 10,170 10,60"
            fill="none"
            stroke={`url(#hex-border-grad-${index})`}
            strokeWidth="1.5"
          />
          
          {/* Energy flow line (activated on hover) */}
          <polygon 
            className="hex-energy-flow"
            points="100,5 190,60 190,170 100,225 10,170 10,60"
            fill="none"
            stroke={colors.border}
            strokeWidth="2"
            strokeDasharray="20 10"
            filter={`url(#hex-glow-${index})`}
          />
        </svg>
        
        {/* Content */}
        <div className="hex-content">
          {/* Animated icon container */}
          <div className={`hex-icon-container ${feature.iconAnimation}`}>
            <div className={`hex-icon-bg bg-gradient-to-br ${colors.bg}`}>
              <feature.icon className={`w-7 h-7 ${colors.text}`} aria-hidden="true" />
            </div>
            
            {/* Icon-specific animations */}
            {feature.iconAnimation === 'speech-waves' && (
              <div className="speech-waves-container">
                <div className="speech-wave speech-wave-1" />
                <div className="speech-wave speech-wave-2" />
                <div className="speech-wave speech-wave-3" />
              </div>
            )}
            {feature.iconAnimation === 'neural-pulse' && (
              <div className="neural-pulse-container">
                <div className="neural-dot neural-dot-1" />
                <div className="neural-dot neural-dot-2" />
                <div className="neural-dot neural-dot-3" />
                <div className="neural-dot neural-dot-4" />
              </div>
            )}
            {feature.iconAnimation === 'globe-rotate' && (
              <div className="globe-rings-container">
                <div className="globe-ring globe-ring-h" />
                <div className="globe-ring globe-ring-v" />
              </div>
            )}
            {feature.iconAnimation === 'electric-spark' && (
              <div className="spark-container">
                <div className="spark spark-1" />
                <div className="spark spark-2" />
                <div className="spark spark-3" />
              </div>
            )}
            {feature.iconAnimation === 'shield-scan' && (
              <div className="shield-scan-container">
                <div className="shield-scanline" />
              </div>
            )}
            {feature.iconAnimation === 'connect-nodes' && (
              <div className="connect-nodes-container">
                <div className="connect-dot connect-dot-1" />
                <div className="connect-dot connect-dot-2" />
                <div className="connect-line" />
              </div>
            )}
          </div>
          
          <h3 className={`hex-title ${isHovered ? colors.text : 'text-foreground'}`}>
            {feature.title}
          </h3>
          <p className="hex-description">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
};

// Central LENA Badge Component
const LenaCentralBadge = () => (
  <div className="lena-badge-container">
    <div className="lena-badge">
      <div className="lena-badge-glow" />
      <div className="lena-badge-ring lena-badge-ring-1" />
      <div className="lena-badge-ring lena-badge-ring-2" />
      <div className="lena-badge-core">
        <span className="lena-badge-text">LENA</span>
      </div>
    </div>
  </div>
);

// Connection Lines SVG
const HexConnectionLines = () => (
  <svg className="hex-connections-svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="connection-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="rgba(0, 240, 255, 0)" />
        <stop offset="50%" stopColor="rgba(0, 240, 255, 0.3)" />
        <stop offset="100%" stopColor="rgba(0, 240, 255, 0)" />
      </linearGradient>
    </defs>
    
    {/* Connection lines from hexagons to center */}
    <g className="connection-lines-group">
      {/* Top row connections */}
      <line x1="200" y1="150" x2="600" y2="300" stroke="url(#connection-grad)" strokeWidth="1" strokeDasharray="8 8" className="connection-line" />
      <line x1="600" y1="150" x2="600" y2="300" stroke="url(#connection-grad)" strokeWidth="1" strokeDasharray="8 8" className="connection-line" style={{ animationDelay: '0.5s' }} />
      <line x1="1000" y1="150" x2="600" y2="300" stroke="url(#connection-grad)" strokeWidth="1" strokeDasharray="8 8" className="connection-line" style={{ animationDelay: '1s' }} />
      
      {/* Bottom row connections */}
      <line x1="200" y1="450" x2="600" y2="300" stroke="url(#connection-grad)" strokeWidth="1" strokeDasharray="8 8" className="connection-line" style={{ animationDelay: '1.5s' }} />
      <line x1="600" y1="450" x2="600" y2="300" stroke="url(#connection-grad)" strokeWidth="1" strokeDasharray="8 8" className="connection-line" style={{ animationDelay: '2s' }} />
      <line x1="1000" y1="450" x2="600" y2="300" stroke="url(#connection-grad)" strokeWidth="1" strokeDasharray="8 8" className="connection-line" style={{ animationDelay: '2.5s' }} />
    </g>
  </svg>
);

const FeaturesSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" id="features" aria-labelledby="features-heading">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/3 to-transparent" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyan/5 via-transparent to-transparent opacity-50" aria-hidden="true" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 lg:mb-24">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
            FEATURES
          </span>
          <h2 id="features-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for <span className="gradient-text">Voice AI</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            A unified hexagonal ecosystem powering every aspect of voice intelligence
          </p>
        </ScrollReveal>

        {/* Hexagonal Grid */}
        <div className="hex-grid-container">
          {/* Connection lines (desktop only) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <HexConnectionLines />
          </div>
          
          {/* Central LENA Badge (desktop only) */}
          <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <LenaCentralBadge />
          </div>
          
          {/* Hexagonal cards grid */}
          <div className="hex-grid">
            {FEATURES.map((feature, index) => (
              <ScrollReveal 
                key={index} 
                delay={index * 100}
                className={`hex-grid-item hex-grid-item-${index + 1}`}
              >
                <HexFeatureCard 
                  feature={feature} 
                  index={index}
                  isHovered={hoveredIndex === index}
                  onHover={setHoveredIndex}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Integrations Section - Floating Tech Ecosystem
const INTEGRATIONS = [
  { name: "Calendly", color: "#006BFF", description: "Schedule meetings from calls" },
  { name: "Google Calendar", color: "#4285F4", description: "Sync events automatically" },
  { name: "Google Meet", color: "#00897B", description: "Launch video conferences" },
  { name: "Zoom", color: "#2D8CFF", description: "Join meetings instantly" },
  { name: "Google Drive", color: "#FBBC04", description: "Store call recordings" },
  { name: "Gmail", color: "#EA4335", description: "Send follow-up emails" },
  { name: "HubSpot", color: "#FF7A59", description: "Update CRM records" },
  { name: "Twilio", color: "#F22F46", description: "Send SMS notifications" },
  { name: "Shopify", color: "#96BF48", description: "Process voice orders" },
  { name: "Odoo", color: "#714B67", description: "Manage inventory & ERP" },
];

// Integration Pod Component
const IntegrationPod = ({ 
  integration, 
  index, 
  orbitRadius, 
  startAngle, 
  orbitDuration,
  isInner = false
}: { 
  integration: typeof INTEGRATIONS[0]; 
  index: number; 
  orbitRadius: number;
  startAngle: number;
  orbitDuration: number;
  isInner?: boolean;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Calculate the animation delay based on starting angle
  const animationDelay = -(startAngle / 360) * orbitDuration;
  
  return (
    <div
      className="integration-orbit-wrapper"
      style={{
        animationDelay: `${animationDelay}s`,
      }}
    >
      <div 
        className={`integration-pod group ${isHovered ? 'paused' : ''}`}
        style={{
          transform: `translateX(${orbitRadius}px) translateY(-50%)`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Hexagonal Pod */}
        <div 
          className="integration-pod-inner" 
          style={{ 
            '--pod-color': integration.color,
            animationDelay: `${animationDelay}s`,
          } as React.CSSProperties}
        >
          <svg className="integration-hex-shape" viewBox="0 0 100 115" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id={`pod-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(18, 18, 26, 0.7)" />
                <stop offset="100%" stopColor="rgba(18, 18, 26, 0.4)" />
              </linearGradient>
              <filter id={`pod-glow-${index}`}>
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Hex background */}
            <polygon 
              points="50,0 100,28.75 100,86.25 50,115 0,86.25 0,28.75" 
              fill={`url(#pod-grad-${index})`}
              className="pod-hex-bg"
            />
            {/* Hex border with glow */}
            <polygon 
              points="50,0 100,28.75 100,86.25 50,115 0,86.25 0,28.75" 
              fill="none"
              stroke={`${integration.color}40`}
              strokeWidth="1"
              className="pod-hex-border"
            />
            {/* Animated pulse border */}
            <polygon 
              points="50,0 100,28.75 100,86.25 50,115 0,86.25 0,28.75" 
              fill="none"
              stroke={integration.color}
              strokeWidth="2"
              strokeDasharray="8 4"
              className="pod-hex-pulse"
              filter={`url(#pod-glow-${index})`}
            />
          </svg>
          
          {/* Logo/Icon */}
          <div className="pod-logo" style={{ backgroundColor: `${integration.color}15`, borderColor: `${integration.color}30` }}>
            <span className="text-xl font-bold" style={{ color: integration.color }}>
              {integration.name[0]}
            </span>
          </div>
          
          {/* Tooltip */}
          <div className="pod-tooltip glass-strong">
            <div className="font-semibold text-sm text-foreground">{integration.name}</div>
            <div className="text-xs text-foreground/60 mt-1">{integration.description}</div>
          </div>
        </div>
        
        {/* Laser beam to center - visible on desktop */}
        <svg className="integration-beam hidden lg:block" viewBox="0 0 400 10" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`beam-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={integration.color} stopOpacity="0" />
              <stop offset="50%" stopColor={integration.color} stopOpacity="0.6" />
              <stop offset="100%" stopColor={integration.color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <line 
            x1="0" y1="5" x2="400" y2="5" 
            stroke={`url(#beam-grad-${index})`}
            strokeWidth="2"
            className="beam-line"
          />
          {/* Data particles */}
          <circle r="3" fill={integration.color} className="beam-particle">
            <animateMotion dur="2s" repeatCount="indefinite" path="M0,5 L400,5" />
          </circle>
          <circle r="2" fill={integration.color} className="beam-particle" opacity="0.6">
            <animateMotion dur="2s" repeatCount="indefinite" path="M0,5 L400,5" begin="0.7s" />
          </circle>
        </svg>
      </div>
    </div>
  );
};

// Central Hub Component
const CentralHub = () => (
  <div className="integration-hub">
    {/* Outer glow */}
    <div className="hub-outer-glow" />
    
    {/* Rotating rings */}
    <div className="hub-ring hub-ring-1" />
    <div className="hub-ring hub-ring-2" />
    <div className="hub-ring hub-ring-3" />
    
    {/* Core */}
    <div className="hub-core">
      <div className="hub-core-inner">
        <span className="hub-text">ASK</span>
        <span className="hub-text-accent">LENA</span>
      </div>
      <div className="hub-pulse hub-pulse-1" />
      <div className="hub-pulse hub-pulse-2" />
    </div>
    
    {/* Status indicator */}
    <div className="hub-status">
      <span className="hub-status-dot" />
      <span className="hub-status-text">CONNECTED</span>
    </div>
  </div>
);

// Circuit Background Component
const CircuitBackground = () => (
  <div className="circuit-bg" aria-hidden="true">
    <svg className="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="circuit-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          {/* Horizontal lines */}
          <line x1="0" y1="25" x2="40" y2="25" stroke="rgba(0,240,255,0.1)" strokeWidth="1" />
          <line x1="60" y1="75" x2="100" y2="75" stroke="rgba(139,92,246,0.1)" strokeWidth="1" />
          {/* Vertical lines */}
          <line x1="25" y1="0" x2="25" y2="40" stroke="rgba(0,240,255,0.08)" strokeWidth="1" />
          <line x1="75" y1="60" x2="75" y2="100" stroke="rgba(139,92,246,0.08)" strokeWidth="1" />
          {/* Nodes */}
          <circle cx="25" cy="25" r="2" fill="rgba(0,240,255,0.15)" />
          <circle cx="75" cy="75" r="2" fill="rgba(139,92,246,0.15)" />
          <circle cx="40" cy="25" r="1.5" fill="rgba(0,240,255,0.1)" />
          <circle cx="60" cy="75" r="1.5" fill="rgba(139,92,246,0.1)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
      {/* Animated highlight paths */}
      <path 
        d="M0,150 L200,150 L200,300 L400,300" 
        stroke="rgba(0,240,255,0.2)" 
        strokeWidth="2" 
        fill="none"
        strokeDasharray="10 5"
        className="circuit-path-1"
      />
      <path 
        d="M800,100 L600,100 L600,250 L400,250" 
        stroke="rgba(139,92,246,0.2)" 
        strokeWidth="2" 
        fill="none"
        strokeDasharray="10 5"
        className="circuit-path-2"
      />
      <path 
        d="M100,600 L100,400 L350,400 L350,300" 
        stroke="rgba(236,72,153,0.15)" 
        strokeWidth="2" 
        fill="none"
        strokeDasharray="10 5"
        className="circuit-path-3"
      />
    </svg>
  </div>
);

const IntegrationsSection = () => {
  // Inner orbit (4 logos) and outer orbit (6 logos)
  const innerOrbitIntegrations = INTEGRATIONS.slice(0, 4);
  const outerOrbitIntegrations = INTEGRATIONS.slice(4, 10);
  
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" id="integrations" aria-labelledby="integrations-heading">
      {/* Circuit board background */}
      <CircuitBackground />
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent pointer-events-none" aria-hidden="true" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 lg:mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-pink/20 text-pink border border-pink/30 mb-6">
            INTEGRATIONS
          </span>
          <h2 id="integrations-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Works With Your <span className="gradient-text">Favorite Tools</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Seamlessly integrate with the platforms you already use
          </p>
        </ScrollReveal>

        {/* Desktop: Orbital System */}
        <div className="hidden lg:block relative h-[600px]">
          <ScrollReveal className="absolute inset-0" direction="scale">
            {/* Orbital container */}
            <div className="integration-orbital-system">
              {/* Inner orbit - 4 logos */}
              <div className="integration-orbit inner-orbit">
                {innerOrbitIntegrations.map((integration, i) => (
                  <IntegrationPod
                    key={integration.name}
                    integration={integration}
                    index={i}
                    orbitRadius={180}
                    startAngle={i * 90}
                    orbitDuration={35}
                    isInner
                  />
                ))}
              </div>
              
              {/* Outer orbit - 6 logos */}
              <div className="integration-orbit outer-orbit">
                {outerOrbitIntegrations.map((integration, i) => (
                  <IntegrationPod
                    key={integration.name}
                    integration={integration}
                    index={i + 4}
                    orbitRadius={280}
                    startAngle={i * 60}
                    orbitDuration={50}
                  />
                ))}
              </div>
              
              {/* Central hub */}
              <CentralHub />
            </div>
          </ScrollReveal>
        </div>

        {/* Mobile/Tablet: Grid Layout */}
        <div className="lg:hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {INTEGRATIONS.map((integration, index) => (
              <ScrollReveal key={index} delay={index * 50} direction="scale">
                <div className="glass-card rounded-xl p-5 flex flex-col items-center justify-center gap-3 group hover:scale-105 transition-transform duration-300">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold border"
                    style={{ 
                      backgroundColor: `${integration.color}15`, 
                      color: integration.color,
                      borderColor: `${integration.color}30`
                    }}
                    aria-hidden="true"
                  >
                    {integration.name[0]}
                  </div>
                  <div className="text-center">
                    <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors block">
                      {integration.name}
                    </span>
                    <span className="text-xs text-foreground/50 mt-1 block">
                      {integration.description}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* More integrations link */}
        <ScrollReveal className="text-center mt-12 lg:mt-8">
          <button className="inline-flex items-center gap-2 text-cyan hover:text-cyan/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded-lg px-3 py-2 glass-card">
            <span>View all 50+ integrations</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
};

// Live Demo Section - AI Command Center
const INDUSTRIES = [
  { name: "Healthcare", icon: "🏥", description: "Patient scheduling & support" },
  { name: "Logistics", icon: "🚚", description: "Delivery tracking & dispatch" },
  { name: "Financial", icon: "💰", description: "Banking & investment services" },
  { name: "Education", icon: "📚", description: "Student enrollment & support" },
  { name: "HR", icon: "👥", description: "Recruitment & onboarding" },
  { name: "Ecommerce", icon: "🛒", description: "Order support & returns" },
];

// AI Avatar Particle Component
const AvatarParticle = ({ index }: { index: number }) => {
  const angle = (index / 30) * Math.PI * 2;
  const radius = 45 + Math.random() * 15;
  const x = 50 + Math.cos(angle) * radius;
  const y = 50 + Math.sin(angle) * radius;
  
  return (
    <div
      className="avatar-particle"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${index * 0.1}s`,
        animationDuration: `${2 + Math.random() * 2}s`,
      }}
    />
  );
};

// HUD Status Display Component
const CommandCenterHUD = ({ 
  label, 
  value, 
  color = "cyan" 
}: { 
  label: string; 
  value: string; 
  color?: string;
}) => {
  const colorClass = color === "cyan" ? "text-cyan border-cyan/30" : 
                     color === "purple" ? "text-purple border-purple/30" : 
                     "text-pink border-pink/30";
  
  return (
    <div className={`command-hud-display ${colorClass}`}>
      <div className="command-hud-corner command-hud-corner-tl" />
      <div className="command-hud-corner command-hud-corner-tr" />
      <div className="command-hud-corner command-hud-corner-bl" />
      <div className="command-hud-corner command-hud-corner-br" />
      <div className="command-hud-scanline" />
      <span className="command-hud-label">{label}</span>
      <span className="command-hud-value">{value}</span>
    </div>
  );
};

// Radar Sweep Component
const RadarSweep = () => (
  <div className="radar-sweep-container" aria-hidden="true">
    <div className="radar-ring radar-ring-1" />
    <div className="radar-ring radar-ring-2" />
    <div className="radar-ring radar-ring-3" />
    <div className="radar-sweep" />
    <div className="radar-center" />
  </div>
);

// Industry Carousel/Dial Component
const IndustryDial = ({ 
  industries, 
  selectedIndex, 
  onSelect 
}: { 
  industries: typeof INDUSTRIES; 
  selectedIndex: number; 
  onSelect: (index: number) => void;
}) => {
  const handlePrev = () => {
    onSelect(selectedIndex === 0 ? industries.length - 1 : selectedIndex - 1);
  };
  
  const handleNext = () => {
    onSelect(selectedIndex === industries.length - 1 ? 0 : selectedIndex + 1);
  };
  
  return (
    <div className="industry-dial-container">
      {/* Left Arrow */}
      <button 
        onClick={handlePrev}
        className="dial-arrow dial-arrow-left"
        aria-label="Previous industry"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      
      {/* Curved Track with Industries */}
      <div className="dial-track">
        <div 
          className="dial-items"
          style={{ transform: `translateX(${-selectedIndex * 100}%)` }}
        >
          {industries.map((industry, index) => (
            <button
              key={industry.name}
              onClick={() => onSelect(index)}
              className={`dial-item ${selectedIndex === index ? 'dial-item-active' : ''}`}
              aria-pressed={selectedIndex === index}
            >
              <span className="dial-item-icon">{industry.icon}</span>
              <span className="dial-item-name">{industry.name}</span>
              <span className="dial-item-desc">{industry.description}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Right Arrow */}
      <button 
        onClick={handleNext}
        className="dial-arrow dial-arrow-right"
        aria-label="Next industry"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
      
      {/* Indicator Dots */}
      <div className="dial-indicators">
        {industries.map((_, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`dial-indicator ${selectedIndex === index ? 'dial-indicator-active' : ''}`}
            aria-label={`Select ${industries[index].name}`}
          />
        ))}
      </div>
    </div>
  );
};

// Call Simulation Component
const CallSimulation = ({ isActive, industry }: { isActive: boolean; industry: string }) => {
  const [callState, setCallState] = useState<'idle' | 'ringing' | 'connecting' | 'active'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  
  useEffect(() => {
    if (isActive) {
      setCallState('ringing');
      const timer1 = setTimeout(() => setCallState('connecting'), 1500);
      const timer2 = setTimeout(() => setCallState('active'), 3000);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    } else {
      setCallState('idle');
      setCallDuration(0);
    }
  }, [isActive]);
  
  useEffect(() => {
    if (callState === 'active') {
      const interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [callState]);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="call-simulation">
      {/* Ringing Animation */}
      {callState === 'ringing' && (
        <div className="call-ringing">
          <div className="call-ring call-ring-1" />
          <div className="call-ring call-ring-2" />
          <div className="call-ring call-ring-3" />
          <div className="call-phone-icon">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </div>
        </div>
      )}
      
      {/* Connecting Animation */}
      {callState === 'connecting' && (
        <div className="call-connecting">
          <div className="connecting-particles">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="connecting-particle" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
          <span className="connecting-text">Establishing Connection...</span>
        </div>
      )}
      
      {/* Active Call */}
      {callState === 'active' && (
        <div className="call-active">
          <div className="call-timer">
            <span className="timer-label">CALL DURATION</span>
            <span className="timer-value">{formatTime(callDuration)}</span>
          </div>
          <div className="call-waveform">
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={i}
                className="call-wave-bar"
                style={{
                  animationDelay: `${i * 0.03}s`,
                  height: `${8 + Math.sin(i * 0.4) * 16}px`,
                }}
              />
            ))}
          </div>
        </div>
      )}
      
      {/* Idle State */}
      {callState === 'idle' && (
        <div className="call-idle">
          <span className="idle-text">Ready to Connect</span>
          <span className="idle-industry">{industry} Agent Standing By</span>
        </div>
      )}
    </div>
  );
};

const LiveDemoSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDemoActive, setIsDemoActive] = useState(false);
  const selectedIndustry = INDUSTRIES[selectedIndex];

  return (
    <section className="py-24 relative overflow-hidden" aria-labelledby="demo-heading">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <RadarSweep />
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/10 text-cyan border border-cyan/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              AI COMMAND CENTER
            </span>
            <h2 id="demo-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Experience the <span className="gradient-text">Future</span> of Voice AI
            </h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
              Step into our AI Command Center. Select an industry and witness how Lena handles real-world conversations with human-like intelligence.
            </p>
          </div>
        </ScrollReveal>
        
        {/* Main Command Center Interface */}
        <ScrollReveal>
          <div className="command-center-wrapper">
            {/* Holographic Screen Container */}
            <div className="holographic-screen">
              {/* Corner Brackets */}
              <div className="holo-bracket holo-bracket-tl" />
              <div className="holo-bracket holo-bracket-tr" />
              <div className="holo-bracket holo-bracket-bl" />
              <div className="holo-bracket holo-bracket-br" />
              
              {/* Scan Lines Overlay */}
              <div className="holo-scanlines" />
              
              {/* Flicker Effect */}
              <div className="holo-flicker" />
              
              {/* Content Grid */}
              <div className="command-center-grid">
                {/* Left Panel - AI Avatar */}
                <div className="command-panel command-panel-left">
                  <div className="panel-header">
                    <span className="panel-title">AI AGENT VISUALIZATION</span>
                    <span className="panel-status panel-status-active">● ONLINE</span>
                  </div>
                  
                  {/* Sophisticated AI Avatar */}
                  <div className="ai-avatar-container">
                    {/* Particle Field */}
                    <div className="avatar-particle-field" aria-hidden="true">
                      {Array.from({ length: 30 }).map((_, i) => (
                        <AvatarParticle key={i} index={i} />
                      ))}
                    </div>
                    
                    {/* Neural Network Pattern in Head */}
                    <div className="avatar-neural-head">
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <defs>
                          <radialGradient id="avatarGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="rgba(0, 240, 255, 0.4)" />
                            <stop offset="100%" stopColor="transparent" />
                          </radialGradient>
                        </defs>
                        
                        {/* Neural connections */}
                        <g className="neural-network-paths">
                          <path d="M30 30 L50 50 L70 30" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="0.5" fill="none" className="neural-path" />
                          <path d="M30 70 L50 50 L70 70" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="0.5" fill="none" className="neural-path" />
                          <path d="M20 50 L50 50 L80 50" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="0.5" fill="none" className="neural-path" />
                          <path d="M50 20 L50 50 L50 80" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="0.5" fill="none" className="neural-path" />
                          <path d="M25 35 L50 50 L75 65" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="0.5" fill="none" className="neural-path" />
                          <path d="M25 65 L50 50 L75 35" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="0.5" fill="none" className="neural-path" />
                        </g>
                        
                        {/* Neural nodes */}
                        <circle cx="50" cy="50" r="4" fill="rgba(0, 240, 255, 0.8)" className="neural-node-center" />
                        <circle cx="30" cy="30" r="2" fill="rgba(0, 240, 255, 0.6)" className="neural-node" />
                        <circle cx="70" cy="30" r="2" fill="rgba(139, 92, 246, 0.6)" className="neural-node" />
                        <circle cx="30" cy="70" r="2" fill="rgba(236, 72, 153, 0.6)" className="neural-node" />
                        <circle cx="70" cy="70" r="2" fill="rgba(0, 240, 255, 0.6)" className="neural-node" />
                        <circle cx="20" cy="50" r="2" fill="rgba(139, 92, 246, 0.6)" className="neural-node" />
                        <circle cx="80" cy="50" r="2" fill="rgba(236, 72, 153, 0.6)" className="neural-node" />
                        <circle cx="50" cy="20" r="2" fill="rgba(0, 240, 255, 0.6)" className="neural-node" />
                        <circle cx="50" cy="80" r="2" fill="rgba(139, 92, 246, 0.6)" className="neural-node" />
                        
                        {/* Outer glow */}
                        <circle cx="50" cy="50" r="40" fill="url(#avatarGlow)" />
                      </svg>
                    </div>
                    
                    {/* Voice Waveform (Mouth Area) */}
                    <div className="avatar-voice-waveform">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div
                          key={i}
                          className="avatar-wave-bar"
                          style={{
                            animationDelay: `${i * 0.05}s`,
                          }}
                        />
                      ))}
                    </div>
                    
                    {/* Humanoid Silhouette Glow */}
                    <div className="avatar-silhouette" />
                  </div>
                  
                  {/* Industry Badge */}
                  <div className="industry-badge">
                    <span className="industry-icon">{selectedIndustry.icon}</span>
                    <div className="industry-info">
                      <span className="industry-name">{selectedIndustry.name}</span>
                      <span className="industry-desc">{selectedIndustry.description}</span>
                    </div>
                  </div>
                </div>
                
                {/* Right Panel - Controls & Status */}
                <div className="command-panel command-panel-right">
                  <div className="panel-header">
                    <span className="panel-title">SYSTEM CONTROLS</span>
                    <span className="panel-status">◉ STANDBY</span>
                  </div>
                  
                  {/* Industry Selector */}
                  <div className="control-section">
                    <span className="control-label">SELECT INDUSTRY</span>
                    <IndustryDial 
                      industries={INDUSTRIES} 
                      selectedIndex={selectedIndex} 
                      onSelect={setSelectedIndex}
                    />
                  </div>
                  
                  {/* HUD Status Displays */}
                  <div className="hud-status-grid">
                    <CommandCenterHUD label="AGENT STATUS" value="READY" color="cyan" />
                    <CommandCenterHUD label="LATENCY" value="187ms" color="purple" />
                    <CommandCenterHUD label="LANGUAGE" value="EN-US" color="pink" />
                    <CommandCenterHUD label="CONFIDENCE" value="98.7%" color="cyan" />
                  </div>
                  
                  {/* Call Simulation Area */}
                  <div className="call-simulation-container">
                    <CallSimulation isActive={isDemoActive} industry={selectedIndustry.name} />
                  </div>
                  
                  {/* Action Button */}
                  <button 
                    onClick={() => setIsDemoActive(!isDemoActive)}
                    className={`command-cta ${isDemoActive ? 'command-cta-active' : ''}`}
                  >
                    <span className="command-cta-glow" />
                    <span className="command-cta-content">
                      {isDemoActive ? (
                        <>
                          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                            <rect x="6" y="6" width="12" height="12" rx="2" />
                          </svg>
                          <span>End Demo Call</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5" />
                          <span>Start Demo Call</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// Mission Control Stats Section
const MISSION_STATS = [
  { 
    value: 40, 
    suffix: "+", 
    label: "Languages", 
    sublabel: "Supported",
    color: "#00f0ff",
    comparison: { value: 85, label: "vs Industry Avg 15" },
    ringProgress: 92,
  },
  { 
    value: 800, 
    suffix: "ms", 
    label: "Response", 
    sublabel: "Time",
    color: "#8b5cf6",
    comparison: { value: 70, label: "Faster than average" },
    ringProgress: 78,
  },
  { 
    value: 99.9, 
    suffix: "%", 
    label: "Platform", 
    sublabel: "Uptime",
    color: "#ec4899",
    comparison: { value: 99, label: "Industry-leading" },
    ringProgress: 99,
  },
  { 
    value: 10, 
    suffix: "M+", 
    label: "Conversations", 
    sublabel: "Handled",
    color: "#10b981",
    comparison: { value: 95, label: "Success Rate" },
    ringProgress: 88,
  },
];

// Holographic Counter Display
const HolographicCounter = ({ 
  stat, 
  index 
}: { 
  stat: typeof MISSION_STATS[0]; 
  index: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, [isVisible]);
  
  // Slot machine counter animation
  useEffect(() => {
    if (!isVisible) return;
    
    const duration = 2000;
    const startTime = Date.now();
    const startValue = 0;
    const endValue = stat.value;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing with slot machine effect
      const eased = 1 - Math.pow(1 - progress, 4);
      const currentValue = startValue + (endValue - startValue) * eased;
      
      // Add slight randomness for slot machine feel
      if (progress < 0.9) {
        setDisplayValue(Math.floor(currentValue + Math.random() * 5));
      } else {
        setDisplayValue(Math.floor(currentValue));
      }
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(endValue);
      }
    };
    
    const timeout = setTimeout(() => {
      requestAnimationFrame(animate);
    }, index * 200);
    
    return () => clearTimeout(timeout);
  }, [isVisible, stat.value, index]);
  
  return (
    <div 
      ref={ref}
      className="mission-stat-card"
      style={{ '--stat-color': stat.color } as React.CSSProperties}
    >
      {/* Holographic display unit */}
      <div className="holo-display">
        {/* Corner brackets */}
        <div className="holo-bracket holo-bracket-tl" />
        <div className="holo-bracket holo-bracket-tr" />
        <div className="holo-bracket holo-bracket-bl" />
        <div className="holo-bracket holo-bracket-br" />
        
        {/* Scanlines */}
        <div className="holo-scanlines" />
        
        {/* Energy pulses on edges */}
        <div className="holo-edge-pulse holo-edge-top" />
        <div className="holo-edge-pulse holo-edge-bottom" />
        <div className="holo-edge-pulse holo-edge-left" />
        <div className="holo-edge-pulse holo-edge-right" />
        
        {/* Circular progress rings background */}
        <div className="progress-rings-container">
          <svg className="progress-rings" viewBox="0 0 120 120">
            {/* Outer ring track */}
            <circle 
              cx="60" cy="60" r="54" 
              fill="none" 
              stroke="rgba(255,255,255,0.05)" 
              strokeWidth="3"
            />
            {/* Middle ring track */}
            <circle 
              cx="60" cy="60" r="46" 
              fill="none" 
              stroke="rgba(255,255,255,0.03)" 
              strokeWidth="2"
            />
            {/* Inner ring track */}
            <circle 
              cx="60" cy="60" r="38" 
              fill="none" 
              stroke="rgba(255,255,255,0.02)" 
              strokeWidth="2"
            />
            
            {/* Animated outer ring */}
            <circle 
              cx="60" cy="60" r="54" 
              fill="none" 
              stroke={stat.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 54 * (stat.ringProgress / 100)} ${2 * Math.PI * 54}`}
              className={`progress-ring-outer ${isVisible ? 'animate' : ''}`}
              style={{ 
                animationDelay: `${index * 0.2}s`,
                transformOrigin: '60px 60px',
              }}
            />
            {/* Animated middle ring */}
            <circle 
              cx="60" cy="60" r="46" 
              fill="none" 
              stroke={stat.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 46 * ((stat.ringProgress * 0.85) / 100)} ${2 * Math.PI * 46}`}
              className={`progress-ring-middle ${isVisible ? 'animate' : ''}`}
              style={{ 
                animationDelay: `${index * 0.2 + 0.3}s`,
                transformOrigin: '60px 60px',
              }}
              opacity="0.6"
            />
            {/* Animated inner ring */}
            <circle 
              cx="60" cy="60" r="38" 
              fill="none" 
              stroke={stat.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 38 * ((stat.ringProgress * 0.7) / 100)} ${2 * Math.PI * 38}`}
              className={`progress-ring-inner ${isVisible ? 'animate' : ''}`}
              style={{ 
                animationDelay: `${index * 0.2 + 0.6}s`,
                transformOrigin: '60px 60px',
              }}
              opacity="0.3"
            />
          </svg>
        </div>
        
        {/* Main counter display */}
        <div className="counter-display">
          <div className="counter-value" style={{ color: stat.color }}>
            <span className="counter-number">{displayValue}</span>
            <span className="counter-suffix">{stat.suffix}</span>
          </div>
          <div className="counter-label">
            <span className="label-main">{stat.label}</span>
            <span className="label-sub">{stat.sublabel}</span>
          </div>
        </div>
        
        {/* Heartbeat pulse effect */}
        <div className="heartbeat-pulse" style={{ borderColor: stat.color }} />
        <div className="heartbeat-pulse heartbeat-pulse-2" style={{ borderColor: stat.color }} />
      </div>
      
      {/* Comparison bar */}
      <div className="comparison-bar-container">
        <div className="comparison-bar-track">
          <div 
            className={`comparison-bar-fill ${isVisible ? 'animate' : ''}`}
            style={{ 
              '--fill-width': `${stat.comparison.value}%`,
              '--fill-color': stat.color,
              animationDelay: `${index * 0.2 + 0.8}s`,
            } as React.CSSProperties}
          />
          <div className="comparison-bar-glow" style={{ background: stat.color }} />
        </div>
        <span className="comparison-label">{stat.comparison.label}</span>
      </div>
    </div>
  );
};

// Binary/Hex Data Stream
const DataStream = ({ side }: { side: 'left' | 'right' }) => {
  const streamData = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    char: Math.random() > 0.5 
      ? Math.floor(Math.random() * 2).toString() 
      : Math.floor(Math.random() * 16).toString(16).toUpperCase(),
  }));
  
  return (
    <div className={`data-stream data-stream-${side}`}>
      {streamData.map((item) => (
        <span 
          key={item.id}
          className="stream-char"
          style={{
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            left: `${Math.random() * 100}%`,
          }}
        >
          {item.char}
        </span>
      ))}
    </div>
  );
};

// Connecting Line SVG
const ConnectingLines = () => (
  <svg className="connecting-lines-svg" viewBox="0 0 1200 400" preserveAspectRatio="none">
    <defs>
      <linearGradient id="line-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.5" />
        <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#ec4899" stopOpacity="0.5" />
      </linearGradient>
      <filter id="line-glow">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    
    {/* Horizontal connections */}
    <path 
      d="M150,200 C300,200 300,200 450,200" 
      stroke="url(#line-grad-1)" 
      strokeWidth="2" 
      fill="none"
      strokeDasharray="8 4"
      className="connecting-line"
      filter="url(#line-glow)"
    />
    <path 
      d="M450,200 C600,200 600,200 750,200" 
      stroke="url(#line-grad-1)" 
      strokeWidth="2" 
      fill="none"
      strokeDasharray="8 4"
      className="connecting-line"
      style={{ animationDelay: '0.5s' }}
      filter="url(#line-glow)"
    />
    <path 
      d="M750,200 C900,200 900,200 1050,200" 
      stroke="url(#line-grad-1)" 
      strokeWidth="2" 
      fill="none"
      strokeDasharray="8 4"
      className="connecting-line"
      style={{ animationDelay: '1s' }}
      filter="url(#line-glow)"
    />
    
    {/* Data particles on lines */}
    <circle r="4" fill="#00f0ff" filter="url(#line-glow)">
      <animateMotion dur="3s" repeatCount="indefinite" path="M150,200 L1050,200" />
    </circle>
    <circle r="3" fill="#8b5cf6" filter="url(#line-glow)">
      <animateMotion dur="4s" repeatCount="indefinite" path="M1050,200 L150,200" begin="1s" />
    </circle>
    <circle r="2" fill="#ec4899" filter="url(#line-glow)">
      <animateMotion dur="2.5s" repeatCount="indefinite" path="M150,200 L1050,200" begin="2s" />
    </circle>
  </svg>
);

const StatsSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" aria-labelledby="stats-heading">
      {/* Background - Mission Control atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-void via-deep to-void" aria-hidden="true" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />
      
      {/* Data streams */}
      <DataStream side="left" />
      <DataStream side="right" />
      
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-radial from-cyan/10 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-radial from-purple/10 via-transparent to-transparent blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/10 text-cyan border border-cyan/20 mb-6">
            MISSION CONTROL
          </span>
          <h2 id="stats-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Platform <span className="gradient-text">Performance</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Real-time metrics from our global voice AI infrastructure
          </p>
        </ScrollReveal>
        
        {/* Stats Grid */}
        <div className="relative">
          {/* Connecting lines (desktop only) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <ConnectingLines />
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {MISSION_STATS.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <HolographicCounter stat={stat} index={index} />
              </ScrollReveal>
            ))}
          </div>
        </div>
        
        {/* Bottom status indicator */}
        <ScrollReveal delay={600}>
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="mission-status-indicator">
              <span className="status-dot" />
              <span className="status-text">ALL SYSTEMS OPERATIONAL</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// Trust/Security Section - Cyber Fortress Design
const CERTIFICATIONS = [
  { name: "ISO 27001", description: "Information Security", icon: "shield" },
  { name: "SOC 2", description: "Type II Certified", icon: "check-circle" },
  { name: "GDPR", description: "EU Compliant", icon: "globe" },
  { name: "HIPAA", description: "Healthcare Ready", icon: "heart" },
  { name: "CCPA", description: "CA Compliant", icon: "file" },
  { name: "PCI DSS", description: "Level 1", icon: "credit-card" },
];

const SECURITY_FEATURES = [
  { title: "256-bit AES Encryption", description: "Military-grade encryption for all data at rest and in transit" },
  { title: "Zero Trust Architecture", description: "Every request is verified, regardless of origin or network" },
  { title: "Real-time Threat Detection", description: "AI-powered monitoring identifies and neutralizes threats instantly" },
  { title: "Immutable Audit Logs", description: "Complete transparency with tamper-proof activity records" },
  { title: "Multi-region Data Residency", description: "Choose where your data lives to meet compliance requirements" },
  { title: "Automated Penetration Testing", description: "Continuous security validation by ethical hackers" },
];

const SECURITY_LAYERS = [
  { label: "Encryption Layer", color: "cyan" },
  { label: "Access Control", color: "purple" },
  { label: "Audit Logging", color: "pink" },
  { label: "Data Residency", color: "cyan" },
];

// Hexagonal Shield Segment Component
const HexSegment = ({ delay }: { delay: number }) => (
  <div 
    className="hex-segment" 
    style={{ animationDelay: `${delay}s, ${delay + 0.8}s` }}
  />
);

// Animated Checkmark SVG
const AnimatedCheck = () => (
  <div className="animated-check">
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" className="check-circle" />
      <path d="M8 12l3 3 5-6" className="check-path" />
    </svg>
  </div>
);

// Certification Badge Icon
const CertIcon = ({ type }: { type: string }) => {
  const icons: Record<string, JSX.Element> = {
    shield: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    "check-circle": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    globe: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    file: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </svg>
    ),
    "credit-card": (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  };
  return <div className="cert-icon">{icons[type]}</div>;
};

// Threat Particle Component
const ThreatParticle = ({ startX, startY, endX, endY, delay }: { 
  startX: string; 
  startY: string; 
  endX: string; 
  endY: string; 
  delay: number;
}) => (
  <div
    className="threat-particle"
    style={{
      left: '50%',
      top: '50%',
      '--start-x': startX,
      '--start-y': startY,
      '--end-x': endX,
      '--end-y': endY,
      animationDelay: `${delay}s`,
    } as React.CSSProperties}
  />
);

const TrustSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-24 lg:py-32 relative overflow-hidden" 
      aria-labelledby="trust-heading"
    >
      {/* Background Grid */}
      <div className="cyber-grid-bg" aria-hidden="true" />
      
      {/* Ambient Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyan/5 via-purple/3 to-transparent rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/10 text-cyan border border-cyan/30 mb-6">
            CYBER FORTRESS
          </span>
          <h2 id="trust-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Impenetrable <span className="gradient-text">Security</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Your data is protected by multiple layers of enterprise-grade security
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side - Cyber Fortress Visualization */}
          <ScrollReveal className="order-2 lg:order-1">
            <div className="cyber-fortress-container">
              {/* Security Layer Rings */}
              <div className="hidden lg:block">
                {SECURITY_LAYERS.map((layer, i) => (
                  <div
                    key={i}
                    className="security-layer-ring"
                    data-label={layer.label}
                    style={{ animationDelay: `${i * -10}s` }}
                  />
                ))}
              </div>

              {/* Central Shield */}
              <div className="fortress-shield">
                {/* Hex Segments */}
                {Array.from({ length: 7 }).map((_, i) => (
                  <HexSegment key={i} delay={i * 0.1} />
                ))}
                
                {/* Energy Core */}
                <div className="shield-energy-core" />

                {/* Orbiting Certifications - Desktop Only */}
                <div className="hidden md:block certification-orbit" style={{ width: '340px', height: '340px', left: '-30px', top: '-10px' }}>
                  {CERTIFICATIONS.slice(0, 3).map((cert, i) => (
                    <div 
                      key={i} 
                      className="cert-badge"
                      style={{
                        top: i === 0 ? '0' : i === 1 ? '50%' : '100%',
                        left: i === 0 ? '50%' : i === 1 ? '100%' : '50%',
                        transform: `translate(-50%, -50%)`,
                      }}
                    >
                      <CertIcon type={cert.icon} />
                      <span className="cert-name">{cert.name}</span>
                      <span className="cert-desc">{cert.description}</span>
                    </div>
                  ))}
                </div>
                <div className="hidden md:block certification-orbit" style={{ width: '340px', height: '340px', left: '-30px', top: '-10px' }}>
                  {CERTIFICATIONS.slice(3).map((cert, i) => (
                    <div 
                      key={i} 
                      className="cert-badge"
                      style={{
                        top: i === 0 ? '100%' : i === 1 ? '50%' : '0',
                        left: i === 0 ? '50%' : i === 1 ? '0' : '50%',
                        transform: `translate(-50%, -50%)`,
                      }}
                    >
                      <CertIcon type={cert.icon} />
                      <span className="cert-name">{cert.name}</span>
                      <span className="cert-desc">{cert.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Threat Particles */}
              {isVisible && (
                <div className="threat-container hidden lg:block">
                  <ThreatParticle startX="-300px" startY="-200px" endX="300px" endY="200px" delay={0} />
                  <ThreatParticle startX="350px" startY="-150px" endX="-350px" endY="150px" delay={1.5} />
                  <ThreatParticle startX="-250px" startY="250px" endX="250px" endY="-250px" delay={3} />
                  <ThreatParticle startX="300px" startY="180px" endX="-300px" endY="-180px" delay={2} />
                </div>
              )}
            </div>

            {/* Mobile Certifications Grid */}
            <div className="flex flex-wrap justify-center gap-3 mt-8 md:hidden">
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="cert-badge" style={{ position: 'relative', animation: 'none' }}>
                  <CertIcon type={cert.icon} />
                  <span className="cert-name">{cert.name}</span>
                  <span className="cert-desc">{cert.description}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Side - Security Score & Features */}
          <div className="order-1 lg:order-2 space-y-10">
            {/* Security Score */}
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-8 text-center">
                <div className="security-score-container">
                  <div className="security-gauge">
                    <div className="gauge-track" />
                    {isVisible && <div className="gauge-fill" />}
                  </div>
                  <div className="gauge-center">
                    <div className="score-grade">A+</div>
                    <div className="score-label">Security Score</div>
                  </div>
                </div>
                <p className="text-sm text-foreground/50 mt-6">
                  Continuously monitored • Last audit: Today
                </p>
              </div>
            </ScrollReveal>

            {/* Security Features */}
            <ScrollReveal>
              <div className="security-features-list">
                {SECURITY_FEATURES.map((feature, i) => (
                  <div key={i} className="security-feature-item">
                    {isVisible && <AnimatedCheck />}
                    <div className="feature-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Home Page
const Home = () => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-void">
        <Navigation />
        <main id="main-content">
          <HeroSection />
          <div className="section-divider" aria-hidden="true" />
          <FeaturesSection />
          <div className="section-divider" aria-hidden="true" />
          <IntegrationsSection />
          <div className="section-divider" aria-hidden="true" />
          <LiveDemoSection />
          <div className="section-divider" aria-hidden="true" />
          <StatsSection />
          <div className="section-divider" aria-hidden="true" />
          <TrustSection />
          <div className="section-divider" aria-hidden="true" />
          <FAQ />
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Home;
