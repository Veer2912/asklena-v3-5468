import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { FAQ } from "../components/FAQ";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { ScrollReveal, PageTransition, StaggerContainer } from "../components/ScrollReveal";
import { useState } from "react";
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
} from "lucide-react";

// Hero Section with animated orbs and waveform
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" aria-label="Hero">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-void via-deep to-void" />
      
      {/* Animated grid pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-cyan/20 to-transparent blur-3xl animate-float-slow will-change-transform" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-purple/20 to-transparent blur-3xl animate-float-medium will-change-transform" style={{ animationDelay: '-2s' }} aria-hidden="true" />
      <div className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full bg-gradient-to-br from-pink/15 to-transparent blur-3xl animate-float-fast will-change-transform" style={{ animationDelay: '-4s' }} aria-hidden="true" />

      {/* 3D-like orbs */}
      <div className="absolute top-20 left-[15%] w-20 h-20 animate-float-slow will-change-transform" style={{ animationDelay: '-1s' }} aria-hidden="true">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan/40 via-cyan/10 to-transparent shadow-[0_0_40px_rgba(0,240,255,0.3)]" />
      </div>
      <div className="absolute top-40 right-[20%] w-16 h-16 animate-float-medium will-change-transform" style={{ animationDelay: '-3s' }} aria-hidden="true">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-purple/40 via-purple/10 to-transparent shadow-[0_0_30px_rgba(139,92,246,0.3)]" />
      </div>
      <div className="absolute bottom-32 left-[25%] w-12 h-12 animate-float-fast will-change-transform" style={{ animationDelay: '-2s' }} aria-hidden="true">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-pink/40 via-pink/10 to-transparent shadow-[0_0_25px_rgba(236,72,153,0.3)]" />
      </div>
      <div className="absolute bottom-48 right-[15%] w-24 h-24 animate-float-slow will-change-transform" style={{ animationDelay: '-5s' }} aria-hidden="true">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan/30 via-purple/20 to-transparent shadow-[0_0_50px_rgba(0,240,255,0.2)]" />
      </div>

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyan/60 particle will-change-transform"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 3}s`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan/20 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" aria-hidden="true" />
          <span className="text-sm text-foreground/80">Enterprise Voice AI Platform</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Voice AI That
          <br />
          <span className="gradient-text">Sounds Human</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Deploy intelligent voice agents that handle thousands of conversations simultaneously. 
          Natural, contextual, and available 24/7 in 40+ languages.
        </p>

        {/* Voice Waveform Visualization */}
        <div className="flex items-center justify-center gap-1 mb-10 animate-fade-in" style={{ animationDelay: '0.3s' }} aria-label="Voice waveform visualization" role="img">
          {Array.from({ length: 40 }).map((_, i) => {
            const height = Math.sin(i * 0.3) * 20 + 25;
            const delay = i * 0.05;
            return (
              <div
                key={i}
                className="waveform-bar w-1 rounded-full bg-gradient-to-t from-cyan via-purple to-pink origin-center will-change-transform"
                style={{
                  height: `${height}px`,
                  animationDelay: `${delay}s`,
                  opacity: 0.4 + Math.sin(i * 0.2) * 0.6,
                }}
              />
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
            <span>Start Free Trial</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="px-8 py-4 rounded-full glass border border-white/10 text-base font-semibold hover:border-cyan/30 hover:bg-white/5 transition-all flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
            <Play className="w-4 h-4 text-cyan" aria-hidden="true" />
            <span>Watch Demo</span>
          </button>
        </div>

        {/* Stats Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          {[
            { value: "99.9%", label: "Uptime" },
            { value: "10K+", label: "Concurrent Calls" },
            { value: "<200ms", label: "Response Time" },
          ].map((stat, i) => (
            <div
              key={i}
              className="px-5 py-3 rounded-full glass border border-white/10 flex items-center gap-3"
            >
              <span className="text-lg font-bold gradient-text-cyan">{stat.value}</span>
              <span className="text-sm text-foreground/50">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-void to-transparent" aria-hidden="true" />
    </section>
  );
};

// Features Section
const FEATURES = [
  {
    icon: Languages,
    title: "Natural Speech",
    description: "Fluent conversations in 40+ languages with natural accents and expressions. Automatic language detection and seamless switching.",
    gradient: "from-cyan to-cyan/50",
  },
  {
    icon: Brain,
    title: "Contextual Intelligence",
    description: "Advanced AI that understands context, remembers conversation history, and handles complex multi-turn dialogues naturally.",
    gradient: "from-purple to-purple/50",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Deploy worldwide with low-latency infrastructure in 30+ regions. Serve customers anywhere with consistent quality.",
    gradient: "from-pink to-pink/50",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Sub-200ms response times ensure natural conversation flow. No awkward pauses or delays between exchanges.",
    gradient: "from-cyan to-purple",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2, HIPAA, GDPR, and ISO 27001 compliant. End-to-end encryption and comprehensive audit logging.",
    gradient: "from-purple to-pink",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Ready",
    description: "Deploy across phone, web, mobile apps, and messaging platforms. Unified experience across all touchpoints.",
    gradient: "from-pink to-cyan",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 relative" id="features" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
            FEATURES
          </span>
          <h2 id="features-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for <span className="gradient-text">Voice AI</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Powerful features that make deploying and scaling voice AI effortless
          </p>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="glass-card rounded-2xl p-8 glow-border group h-full">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-6`}>
                  <div className="w-full h-full rounded-[10px] bg-surface flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-foreground" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-cyan transition-colors">
                  {feature.title}
                </h3>
                <p className="text-foreground/50 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// Integrations Section
const INTEGRATIONS = [
  { name: "Calendly", color: "#006BFF" },
  { name: "Google Calendar", color: "#4285F4" },
  { name: "Google Meet", color: "#00897B" },
  { name: "Zoom", color: "#2D8CFF" },
  { name: "Google Drive", color: "#FBBC04" },
  { name: "Gmail", color: "#EA4335" },
  { name: "HubSpot", color: "#FF7A59" },
  { name: "Twilio", color: "#F22F46" },
  { name: "Shopify", color: "#96BF48" },
  { name: "Odoo", color: "#714B67" },
];

const IntegrationsSection = () => {
  return (
    <section className="py-24 relative" id="integrations" aria-labelledby="integrations-heading">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" aria-hidden="true" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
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

        {/* Integrations Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {INTEGRATIONS.map((integration, index) => (
            <ScrollReveal key={index} delay={index * 50} direction="scale">
              <div className="glass-card rounded-xl p-6 flex flex-col items-center justify-center gap-3 group hover:scale-105 transition-transform duration-300">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
                  style={{ backgroundColor: `${integration.color}20`, color: integration.color }}
                  aria-hidden="true"
                >
                  {integration.name[0]}
                </div>
                <span className="text-sm text-foreground/60 group-hover:text-foreground transition-colors">
                  {integration.name}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* More integrations link */}
        <ScrollReveal className="text-center mt-10">
          <button className="inline-flex items-center gap-2 text-cyan hover:text-cyan/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded-lg px-2 py-1">
            <span>View all 50+ integrations</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
};

// Live Demo Section
const INDUSTRIES = [
  "Healthcare",
  "Logistics",
  "Financial",
  "Education",
  "HR",
  "Ecommerce",
];

const LiveDemoSection = () => {
  const [selectedIndustry, setSelectedIndustry] = useState("Healthcare");

  return (
    <section className="py-24 relative" aria-labelledby="demo-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <ScrollReveal direction="left">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
              LIVE DEMO
            </span>
            <h2 id="demo-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Experience <span className="gradient-text">Voice AI</span> in Action
            </h2>
            <p className="text-foreground/60 text-lg mb-8">
              Try our AI agents across different industries. See how natural and intelligent 
              the conversations can be with AskLena.
            </p>

            {/* Industry Selector */}
            <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Select industry">
              {INDUSTRIES.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 ${
                    selectedIndustry === industry
                      ? "bg-cyan text-void"
                      : "bg-white/5 text-foreground/60 hover:bg-white/10 hover:text-foreground"
                  }`}
                  aria-pressed={selectedIndustry === industry}
                >
                  {industry}
                </button>
              ))}
            </div>

            <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Start Demo Conversation</span>
            </button>
          </ScrollReveal>

          {/* Right - Demo Card */}
          <ScrollReveal direction="right">
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 via-purple/5 to-pink/5" aria-hidden="true" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/10 rounded-full blur-3xl" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple/10 rounded-full blur-3xl" aria-hidden="true" />

              {/* Demo content */}
              <div className="relative">
                {/* AI Agent Visual */}
                <div className="flex items-center justify-center mb-8">
                  <div className="relative" aria-hidden="true">
                    {/* Outer ring */}
                    <div className="absolute inset-0 w-32 h-32 rounded-full border-2 border-cyan/30 animate-spin-slow will-change-transform" />
                    <div className="absolute inset-2 w-28 h-28 rounded-full border border-purple/30 animate-spin-slow will-change-transform" style={{ animationDirection: 'reverse' }} />
                    
                    {/* Core */}
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan/20 to-purple/20 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan to-purple flex items-center justify-center animate-pulse-glow">
                        <svg className="w-10 h-10 text-void" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                          <line x1="12" y1="19" x2="12" y2="23" />
                          <line x1="8" y1="23" x2="16" y2="23" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Industry Label */}
                <div className="text-center mb-6">
                  <span className="text-2xl font-bold">{selectedIndustry}</span>
                  <p className="text-foreground/50 mt-1">AI Agent Ready</p>
                </div>

                {/* Sample conversation */}
                <div className="space-y-4" role="log" aria-label="Sample conversation">
                  <div className="glass rounded-xl p-4 max-w-[80%]">
                    <p className="text-sm text-foreground/70">"Hello, I'd like to schedule an appointment for next week."</p>
                  </div>
                  <div className="glass rounded-xl p-4 max-w-[80%] ml-auto bg-cyan/10 border-cyan/20">
                    <p className="text-sm">"I'd be happy to help you schedule an appointment. Let me check our availability for next week. Do you have a preferred day or time?"</p>
                  </div>
                </div>

                {/* Waveform indicator */}
                <div className="flex items-center justify-center gap-0.5 mt-6" aria-hidden="true">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="waveform-bar w-1 rounded-full bg-cyan will-change-transform"
                      style={{
                        height: `${10 + Math.sin(i * 0.5) * 10}px`,
                        animationDelay: `${i * 0.05}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  return (
    <section className="py-24 relative" aria-labelledby="stats-heading">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 via-purple/5 to-pink/5" aria-hidden="true" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <h2 id="stats-heading" className="sr-only">Platform Statistics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: 40, suffix: "+", label: "Languages Supported" },
            { value: 800, suffix: "ms", label: "Avg Response Time" },
            { value: 99.9, suffix: "%", label: "Platform Uptime" },
            { value: 10, suffix: "M+", label: "Conversations Handled" },
          ].map((stat, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="glass-card rounded-2xl p-8 text-center">
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-3">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-foreground/50">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// Trust/Security Section
const CERTIFICATIONS = [
  { name: "ISO 27001", description: "Information Security" },
  { name: "SOC 2", description: "Type II Certified" },
  { name: "GDPR", description: "Compliant" },
  { name: "HIPAA", description: "Compliant" },
  { name: "CCPA", description: "Compliant" },
  { name: "PCI DSS", description: "Level 1" },
];

const TrustSection = () => {
  return (
    <section className="py-24 relative" aria-labelledby="trust-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple/20 text-purple border border-purple/30 mb-6">
            SECURITY & COMPLIANCE
          </span>
          <h2 id="trust-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Enterprise-Grade <span className="gradient-text">Security</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Your data is protected by industry-leading security standards
          </p>
        </ScrollReveal>

        {/* Certifications */}
        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-4">
            {CERTIFICATIONS.map((cert, index) => (
              <div
                key={index}
                className="glass-card rounded-xl px-6 py-4 flex items-center gap-4 hover:scale-105 transition-transform duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan/20 to-purple/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-cyan" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold">{cert.name}</p>
                  <p className="text-xs text-foreground/50">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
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
