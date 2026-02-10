import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { useState } from "react";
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
  Sparkles,
  ChevronRight,
  CheckCircle2,
  type LucideIcon
} from "lucide-react";

interface Industry {
  icon: LucideIcon;
  name: string;
  description: string;
  useCases: string[];
  stats: { label: string; value: string };
  integrations: string[];
  gradient: string;
  accentColor: string;
  backStats: { label: string; value: string }[];
}

const INDUSTRIES: Industry[] = [
  {
    icon: Stethoscope,
    name: "Healthcare",
    description: "HIPAA-compliant voice AI for patient scheduling, appointment reminders, prescription refills, and symptom triage.",
    useCases: ["Appointment Scheduling", "Prescription Refills", "Symptom Triage", "Insurance Verification"],
    stats: { label: "Patient Satisfaction", value: "95%" },
    integrations: ["Epic", "Cerner", "Athena"],
    gradient: "from-cyan via-cyan/60 to-purple/40",
    accentColor: "cyan",
    backStats: [
      { label: "Call Resolution", value: "89%" },
      { label: "Wait Reduction", value: "78%" },
      { label: "Cost Savings", value: "45%" },
    ],
  },
  {
    icon: Truck,
    name: "Logistics",
    description: "Real-time shipment tracking, delivery scheduling, dispatch coordination, and automated customer updates.",
    useCases: ["Shipment Tracking", "Delivery Scheduling", "Dispatch Automation", "Route Updates"],
    stats: { label: "Delivery Accuracy", value: "99.2%" },
    integrations: ["SAP", "Oracle", "Salesforce"],
    gradient: "from-purple via-purple/60 to-pink/40",
    accentColor: "purple",
    backStats: [
      { label: "Query Resolution", value: "92%" },
      { label: "Call Volume Cut", value: "65%" },
      { label: "CSAT Score", value: "4.8/5" },
    ],
  },
  {
    icon: ShoppingBag,
    name: "E-commerce",
    description: "Order tracking, return processing, product recommendations, and personalized shopping assistance.",
    useCases: ["Order Status", "Returns Processing", "Product Queries", "Cart Recovery"],
    stats: { label: "Conversion Lift", value: "34%" },
    integrations: ["Shopify", "Magento", "WooCommerce"],
    gradient: "from-pink via-pink/60 to-cyan/40",
    accentColor: "pink",
    backStats: [
      { label: "Cart Recovery", value: "28%" },
      { label: "Support Cost", value: "-52%" },
      { label: "Response Time", value: "0.8s" },
    ],
  },
  {
    icon: Landmark,
    name: "Finance",
    description: "Secure voice authentication, account inquiries, transaction support, and fraud detection alerts.",
    useCases: ["Account Balance", "Transaction History", "Fraud Alerts", "Payment Support"],
    stats: { label: "Fraud Detection", value: "99.7%" },
    integrations: ["Plaid", "Stripe", "FIS"],
    gradient: "from-cyan via-purple/60 to-purple",
    accentColor: "cyan",
    backStats: [
      { label: "Auth Success", value: "99.9%" },
      { label: "Call Duration", value: "-45%" },
      { label: "NPS Score", value: "+32" },
    ],
  },
  {
    icon: Users,
    name: "Talent & HR",
    description: "Automated screening calls, interview scheduling, onboarding support, and employee self-service.",
    useCases: ["Candidate Screening", "Interview Scheduling", "Onboarding", "Benefits Inquiries"],
    stats: { label: "Time-to-Hire", value: "-40%" },
    integrations: ["Workday", "BambooHR", "ADP"],
    gradient: "from-purple via-pink/60 to-pink",
    accentColor: "purple",
    backStats: [
      { label: "Screen Rate", value: "3x" },
      { label: "No-Show Cut", value: "67%" },
      { label: "HR Efficiency", value: "+55%" },
    ],
  },
  {
    icon: GraduationCap,
    name: "EdTech",
    description: "Admissions inquiries, course registration, student support, and learning assistance.",
    useCases: ["Admissions Info", "Course Registration", "Student Support", "Financial Aid"],
    stats: { label: "Enrollment Rate", value: "+28%" },
    integrations: ["Canvas", "Blackboard", "Moodle"],
    gradient: "from-pink via-cyan/60 to-cyan",
    accentColor: "pink",
    backStats: [
      { label: "Query Resolution", value: "94%" },
      { label: "Staff Saved", value: "35%" },
      { label: "Student CSAT", value: "4.7/5" },
    ],
  },
];

const CASE_STUDIES = [
  {
    company: "Regional Healthcare Network",
    industry: "Healthcare",
    challenge: "Managing 50K+ monthly patient calls with limited staff",
    solution: "Deployed AskLena for appointment scheduling and prescription refills",
    results: ["78% reduction in wait times", "94% patient satisfaction", "$2.1M annual savings"],
    color: "cyan",
  },
  {
    company: "National Logistics Provider",
    industry: "Logistics",
    challenge: "High call volume during peak delivery seasons",
    solution: "Automated shipment tracking and delivery updates with AI voice",
    results: ["65% fewer support calls", "99.2% tracking accuracy", "24/7 availability"],
    color: "purple",
  },
  {
    company: "E-commerce Marketplace",
    industry: "E-commerce",
    challenge: "Cart abandonment and post-purchase support load",
    solution: "Voice AI for order status, returns, and personalized outreach",
    results: ["28% cart recovery rate", "52% support cost reduction", "34% conversion lift"],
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

// Rotating Globe Hero Component
const GlobeHero = () => {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      {/* Deep space background */}
      <div className="absolute inset-0 bg-gradient-radial from-deep via-void to-void" />
      
      {/* Animated grid floor */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-96 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 240, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 240, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center bottom',
        }}
      />

      {/* Rotating Globe Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {/* Outer ring */}
        <div className="absolute inset-0 w-[600px] h-[600px] -ml-[300px] -mt-[300px] rounded-full border border-cyan/10 animate-spin-slow" />
        
        {/* Middle rings with different speeds */}
        <div 
          className="absolute inset-0 w-[500px] h-[500px] -ml-[250px] -mt-[250px] rounded-full border border-purple/15"
          style={{ animation: 'spin-reverse 25s linear infinite' }}
        />
        <div 
          className="absolute inset-0 w-[400px] h-[400px] -ml-[200px] -mt-[200px] rounded-full border border-pink/10 animate-spin-slow"
          style={{ animationDuration: '30s' }}
        />
        
        {/* Equator lines */}
        <div 
          className="absolute inset-0 w-[450px] h-[450px] -ml-[225px] -mt-[225px] rounded-full border-2 border-dashed border-cyan/20"
          style={{ animation: 'spin-reverse 15s linear infinite' }}
        />
        
        {/* Orbital dots */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-cyan/60"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${i * 30}deg) translateX(200px) translateY(-50%)`,
              animation: `orbit-pulse ${2 + i * 0.3}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
        
        {/* Center glow */}
        <div className="absolute w-64 h-64 -ml-32 -mt-32 rounded-full bg-gradient-radial from-cyan/20 via-purple/10 to-transparent blur-2xl animate-pulse-glow" />
      </div>

      {/* Floating particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyan/40 particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-pink/20 text-pink border border-pink/30 mb-8 animate-fade-in">
          <Globe className="w-3 h-3" />
          INDUSTRIES
        </span>
        
        {/* Animated headline with text reveal */}
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 overflow-hidden">
          <span className="block animate-text-reveal" style={{ animationDelay: '0.1s' }}>
            Voice AI Across
          </span>
          <span className="block gradient-text animate-text-reveal" style={{ animationDelay: '0.3s' }}>
            Every Industry
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          Purpose-built voice solutions tailored to your industry's unique requirements, 
          compliance needs, and customer expectations. Global reach, local expertise.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2 group">
            <Sparkles className="w-4 h-4" />
            <span>Explore Your Industry</span>
          </button>
          <button className="px-8 py-4 rounded-full glass border border-white/10 text-base font-semibold hover:border-cyan/30 transition-all flex items-center gap-2">
            <span>Schedule Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent" />
    </section>
  );
};

// Flippable Industry Card
const IndustryCard = ({ industry, index }: { industry: Industry; index: number }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="group perspective-1000 h-[420px] cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front of card */}
        <div className="absolute inset-0 backface-hidden">
          <div className="h-full glass-card rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 transition-all">
            {/* Gradient mesh background */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                background: `radial-gradient(ellipse at 30% 20%, var(--color-${industry.accentColor}) 0%, transparent 50%),
                             radial-gradient(ellipse at 70% 80%, var(--color-purple) 0%, transparent 40%)`,
              }}
            />
            
            {/* Floating icon */}
            <div className="relative pt-8 px-8">
              <div className={`w-20 h-20 relative`}>
                {/* Hexagonal container with glow */}
                <div 
                  className="absolute inset-0 bg-gradient-to-br opacity-20 blur-xl animate-pulse-glow"
                  style={{ 
                    background: `linear-gradient(135deg, var(--color-${industry.accentColor}), var(--color-purple))`,
                    animationDelay: `${index * 0.2}s`
                  }}
                />
                <div className={`relative w-full h-full rounded-2xl bg-gradient-to-br ${industry.gradient} p-[2px] animate-float-slow`} style={{ animationDelay: `${index * 0.3}s` }}>
                  <div className="w-full h-full rounded-[14px] bg-void/90 backdrop-blur-sm flex items-center justify-center">
                    <industry.icon className="w-9 h-9 text-foreground" />
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="relative p-8 pt-6">
              <h3 className={`text-2xl font-bold mb-3 text-${industry.accentColor}`}>
                {industry.name}
              </h3>
              <p className="text-foreground/50 mb-6 leading-relaxed text-sm">
                {industry.description}
              </p>

              {/* Use Cases as animated pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {industry.useCases.map((useCase, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1.5 rounded-full text-xs bg-${industry.accentColor}/10 border border-${industry.accentColor}/20 text-foreground/70 transition-all hover:bg-${industry.accentColor}/20 hover:border-${industry.accentColor}/40`}
                  >
                    {useCase}
                  </span>
                ))}
              </div>

              {/* Primary stat with digital font style */}
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-3xl font-bold font-mono tracking-tight text-${industry.accentColor}`}>
                    {industry.stats.value}
                  </div>
                  <div className="text-xs text-foreground/40 uppercase tracking-wider">
                    {industry.stats.label}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-foreground/40">
                  <span>Flip to see more</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className={`h-full rounded-3xl overflow-hidden border border-${industry.accentColor}/30 bg-gradient-to-br from-${industry.accentColor}/10 via-surface/80 to-purple/10 backdrop-blur-xl`}>
            <div className="h-full p-8 flex flex-col">
              <h4 className={`text-xl font-bold mb-6 text-${industry.accentColor}`}>
                {industry.name} Results
              </h4>

              {/* Stats grid */}
              <div className="grid grid-cols-1 gap-4 mb-6">
                {industry.backStats.map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-foreground/60 text-sm">{stat.label}</span>
                    <span className={`text-xl font-bold font-mono text-${industry.accentColor}`}>{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Integrations */}
              <div className="mb-6">
                <div className="text-xs text-foreground/40 uppercase tracking-wider mb-3">Key Integrations</div>
                <div className="flex gap-2">
                  {industry.integrations.map((integration, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full text-xs bg-white/10 border border-white/10 text-foreground/70">
                      {integration}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-auto">
                <button className={`w-full py-3 rounded-xl bg-${industry.accentColor}/20 border border-${industry.accentColor}/30 text-${industry.accentColor} font-semibold flex items-center justify-center gap-2 hover:bg-${industry.accentColor}/30 transition-all`}>
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Case Study Section
const CaseStudySection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
            CASE STUDIES
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Real <span className="gradient-text">Results</span> Across Industries
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            See how leading companies transform their customer experience with AskLena
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study, index) => (
            <div 
              key={index}
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all group"
            >
              {/* Header */}
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-${study.color}/20 text-${study.color} border border-${study.color}/30 mb-4`}>
                {study.industry}
              </div>
              
              <h3 className="text-lg font-bold mb-4 group-hover:text-cyan transition-colors">
                {study.company}
              </h3>

              {/* Challenge */}
              <div className="mb-4">
                <div className="text-xs text-foreground/40 uppercase tracking-wider mb-1">Challenge</div>
                <p className="text-sm text-foreground/60">{study.challenge}</p>
              </div>

              {/* Solution */}
              <div className="mb-4">
                <div className="text-xs text-foreground/40 uppercase tracking-wider mb-1">Solution</div>
                <p className="text-sm text-foreground/60">{study.solution}</p>
              </div>

              {/* Results */}
              <div>
                <div className="text-xs text-foreground/40 uppercase tracking-wider mb-2">Results</div>
                <div className="space-y-2">
                  {study.results.map((result, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className={`w-4 h-4 text-${study.color}`} />
                      <span className="text-foreground/70">{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Compliance Shield Section
const ComplianceSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-purple/10 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple/20 text-purple border border-purple/30 mb-6">
            SECURITY & COMPLIANCE
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Enterprise-Grade <span className="gradient-text">Protection</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Meeting the strictest security and compliance requirements across all industries
          </p>
        </div>

        {/* Shield badges grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {COMPLIANCE_BADGES.map((badge, index) => (
            <div 
              key={index}
              className="group relative"
            >
              {/* Pulse effect */}
              <div 
                className="absolute inset-0 bg-gradient-to-b from-cyan/20 to-purple/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              />
              
              {/* Shield shape */}
              <div className="relative flex flex-col items-center p-6 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm hover:border-cyan/30 transition-all group-hover:transform group-hover:-translate-y-2">
                {/* Shield icon container */}
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-cyan/20 rounded-full blur-md animate-pulse-glow" style={{ animationDelay: `${index * 0.2}s` }} />
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-cyan/30 to-purple/30 border border-white/20 flex items-center justify-center">
                    <badge.icon className="w-6 h-6 text-foreground" />
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="font-bold text-foreground mb-1">{badge.name}</div>
                  <div className="text-xs text-foreground/40">{badge.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact CTA Section
const ContactCTASection = () => {
  const [email, setEmail] = useState("");
  const [industry, setIndustry] = useState("");

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(139, 92, 246, 0.15) 50%, rgba(236, 72, 153, 0.1) 100%)',
            backgroundSize: '200% 200%',
            animation: 'gradient-shift 8s ease infinite',
          }}
        />
        
        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/30 particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-6">
        <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/10 overflow-hidden">
          {/* Decorative orbs */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-pink/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-cyan/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          
          <div className="relative text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-pink/20 text-pink border border-pink/30 mb-6">
              <Building2 className="w-3 h-3" />
              CUSTOM SOLUTIONS
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Don't See Your <span className="gradient-text">Industry</span>?
            </h2>
            <p className="text-foreground/60 text-lg mb-10 max-w-2xl mx-auto">
              AskLena is highly customizable. Tell us about your unique requirements 
              and we'll build a voice AI solution tailored to your industry.
            </p>

            {/* Contact form */}
            <div className="max-w-md mx-auto">
              <div className="flex flex-col gap-4 mb-6">
                <input
                  type="email"
                  placeholder="Work email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-foreground/30 focus:border-cyan/50 focus:outline-none focus:ring-2 focus:ring-cyan/20 transition-all"
                />
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground focus:border-cyan/50 focus:outline-none focus:ring-2 focus:ring-cyan/20 transition-all appearance-none cursor-pointer"
                >
                  <option value="" className="bg-void">Select your industry</option>
                  <option value="insurance" className="bg-void">Insurance</option>
                  <option value="telecom" className="bg-void">Telecommunications</option>
                  <option value="government" className="bg-void">Government</option>
                  <option value="automotive" className="bg-void">Automotive</option>
                  <option value="energy" className="bg-void">Energy & Utilities</option>
                  <option value="other" className="bg-void">Other</option>
                </select>
              </div>

              <button className="w-full glow-button px-8 py-4 rounded-xl text-base font-semibold text-void flex items-center justify-center gap-2 group">
                <span>Get Custom Consultation</span>
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <p className="text-xs text-foreground/40 mt-6">
              Our team typically responds within 24 hours
            </p>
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
        {/* Rotating Globe Hero */}
        <GlobeHero />

        {/* Industry Showcase with Flip Cards */}
        <section className="py-24" aria-labelledby="industry-solutions-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
                INDUSTRY SOLUTIONS
              </span>
              <h2 id="industry-solutions-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Tailored for <span className="gradient-text">Your Business</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Hover over each card to discover detailed metrics and integrations
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {INDUSTRIES.map((industry, index) => (
                <IndustryCard key={index} industry={industry} index={index} />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* Case Studies */}
        <CaseStudySection />

        <div className="section-divider" aria-hidden="true" />

        {/* Compliance Badges */}
        <ComplianceSection />

        <div className="section-divider" aria-hidden="true" />

        {/* Contact CTA */}
        <ContactCTASection />
      </main>

      <Footer />
    </div>
  );
};

export default Industries;
