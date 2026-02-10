import { useState, useEffect, useRef } from "react";
import { ScrollReveal } from "./ScrollReveal";

interface FAQItem {
  question: string;
  answer: string;
  category: "general" | "technical" | "pricing" | "security";
}

interface TerminalAccordionProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}

// Binary rain effect component
const BinaryRain = () => {
  const columns = 20;
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20" aria-hidden="true">
      {Array.from({ length: columns }).map((_, i) => (
        <div
          key={i}
          className="binary-column"
          style={{
            left: `${(i / columns) * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 12}s`,
          }}
        >
          {Array.from({ length: 30 }).map((_, j) => (
            <span key={j} className="binary-char">
              {Math.random() > 0.5 ? '1' : '0'}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

// Terminal Header Component
const TerminalHeader = () => (
  <div className="terminal-header flex items-center justify-between px-4 py-3 border-b border-cyan/20 bg-surface/50">
    <div className="flex items-center gap-3">
      {/* Terminal dots */}
      <div className="flex gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
      </div>
      {/* Terminal title */}
      <div className="flex items-center gap-2 text-cyan text-sm font-mono">
        <span className="terminal-blink">▮</span>
        <span>LENA KNOWLEDGE BASE</span>
        <span className="text-foreground/40">v2.0</span>
      </div>
    </div>
    
    {/* Status indicators */}
    <div className="hidden sm:flex items-center gap-4 text-xs font-mono">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-green-500/80">ONLINE</span>
      </div>
      <div className="text-foreground/40">
        <span className="text-cyan/60">LATENCY:</span> 12ms
      </div>
    </div>
  </div>
);

// Category tab component
const CategoryTabs = ({ 
  activeCategory, 
  onCategoryChange 
}: { 
  activeCategory: string; 
  onCategoryChange: (cat: string) => void;
}) => {
  const categories = [
    { id: "all", label: "ALL" },
    { id: "general", label: "GENERAL" },
    { id: "technical", label: "TECHNICAL" },
    { id: "pricing", label: "PRICING" },
    { id: "security", label: "SECURITY" },
  ];
  
  return (
    <div className="terminal-tabs flex flex-wrap gap-1 px-4 py-3 border-b border-cyan/10 bg-void/50 font-mono text-xs">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`terminal-tab px-3 py-1.5 rounded transition-all ${
            activeCategory === cat.id
              ? "bg-cyan/20 text-cyan border border-cyan/40"
              : "text-foreground/40 hover:text-cyan/60 border border-transparent hover:border-cyan/20"
          }`}
        >
          [{cat.label}]
        </button>
      ))}
    </div>
  );
};

// Search bar component
const TerminalSearch = ({ 
  searchQuery, 
  onSearchChange 
}: { 
  searchQuery: string; 
  onSearchChange: (query: string) => void;
}) => (
  <div className="terminal-search px-4 py-3 border-b border-cyan/10">
    <div className="flex items-center gap-2 px-4 py-2.5 bg-void rounded-lg border border-cyan/20 focus-within:border-cyan/50 focus-within:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all">
      <span className="text-cyan font-mono text-sm">&gt; search:</span>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="type your query..."
        className="flex-1 bg-transparent text-foreground font-mono text-sm outline-none placeholder:text-foreground/30"
        aria-label="Search FAQ"
      />
      <span className="terminal-cursor text-cyan animate-pulse">▮</span>
    </div>
  </div>
);

// Typewriter effect hook
const useTypewriter = (text: string, isActive: boolean, speed = 15) => {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  
  useEffect(() => {
    if (!isActive) {
      setDisplayText("");
      setIsComplete(false);
      return;
    }
    
    setDisplayText("");
    setIsComplete(false);
    let currentIndex = 0;
    
    const interval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, speed);
    
    return () => clearInterval(interval);
  }, [text, isActive, speed]);
  
  return { displayText, isComplete };
};

// Terminal accordion item
const TerminalAccordionItem = ({ item, isOpen, onToggle, id }: TerminalAccordionProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const { displayText, isComplete } = useTypewriter(item.answer, showAnswer);
  const contentRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (isOpen) {
      setIsProcessing(true);
      setShowAnswer(false);
      const timer = setTimeout(() => {
        setIsProcessing(false);
        setShowAnswer(true);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setIsProcessing(false);
      setShowAnswer(false);
    }
  }, [isOpen]);
  
  return (
    <div 
      className={`terminal-item border-l-2 transition-all ${
        isOpen 
          ? "border-l-cyan bg-cyan/5" 
          : "border-l-transparent hover:border-l-cyan/30 hover:bg-white/[0.02]"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full px-4 py-4 text-left font-mono text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan/50"
        aria-expanded={isOpen}
        aria-controls={`${id}-content`}
      >
        <div className="flex items-start gap-2">
          <span className="text-cyan shrink-0">&gt;</span>
          <span className="text-purple shrink-0">query:</span>
          <span className={`text-foreground/90 ${isOpen ? "text-cyan" : ""}`}>
            '{item.question}'
          </span>
        </div>
      </button>
      
      <div
        id={`${id}-content`}
        ref={contentRef}
        className={`terminal-answer overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
        hidden={!isOpen}
      >
        <div className="px-4 pb-4 ml-4 font-mono text-sm">
          {/* Processing animation */}
          {isProcessing && (
            <div className="flex items-center gap-2 text-yellow-500/80">
              <span className="processing-dots">
                <span>processing</span>
                <span className="dot-1">.</span>
                <span className="dot-2">.</span>
                <span className="dot-3">.</span>
              </span>
            </div>
          )}
          
          {/* Response */}
          {showAnswer && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-green-500/80 text-xs">
                <span className="w-2 h-2 rounded-full bg-green-500/80" />
                <span>RESPONSE READY</span>
              </div>
              <div className="pl-4 border-l border-cyan/20 text-foreground/70 leading-relaxed">
                <span className="text-cyan/60">&gt;&gt; </span>
                {displayText}
                {!isComplete && <span className="terminal-cursor text-cyan ml-0.5">▮</span>}
              </div>
              {isComplete && (
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-cyan/10 text-xs text-foreground/40">
                  <span>
                    <span className="text-cyan/50">STATUS:</span> COMPLETE
                  </span>
                  <span>
                    <span className="text-cyan/50">TOKENS:</span> {item.answer.split(' ').length}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Scanline effect
const Scanlines = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]" aria-hidden="true">
    <div className="scanlines" />
  </div>
);

// Glitch overlay
const GlitchOverlay = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <div className="glitch-line" />
  </div>
);

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is AskLena and how does it work?",
    answer: "AskLena is an enterprise Voice AI platform that enables natural, human-like conversations at scale. Our AI agents use advanced natural language processing and machine learning to understand context, respond naturally, and handle complex customer interactions across 40+ languages in real-time.",
    category: "general",
  },
  {
    question: "How quickly can I deploy AskLena in my organization?",
    answer: "Most organizations can deploy AskLena within 2-4 weeks. Our team provides comprehensive onboarding support, including integration assistance, custom voice model training, and workflow configuration. We offer pre-built templates for common use cases to accelerate deployment.",
    category: "technical",
  },
  {
    question: "What integrations does AskLena support?",
    answer: "AskLena integrates seamlessly with major platforms including Salesforce, HubSpot, Zendesk, Calendly, Google Workspace, Microsoft 365, Zoom, Twilio, Shopify, and many more. We also provide REST APIs and webhooks for custom integrations.",
    category: "technical",
  },
  {
    question: "Is AskLena compliant with data privacy regulations?",
    answer: "Yes, AskLena is fully compliant with GDPR, HIPAA, SOC 2, ISO 27001, CCPA, and PCI DSS. We implement enterprise-grade security measures including end-to-end encryption, data residency options, and comprehensive audit logging.",
    category: "security",
  },
  {
    question: "Can AskLena handle multiple languages?",
    answer: "Absolutely. AskLena supports over 40 languages with native-level fluency, including automatic language detection and seamless language switching within conversations. Our AI models are trained on diverse linguistic patterns to ensure natural interactions globally.",
    category: "general",
  },
  {
    question: "What kind of support does AskLena provide?",
    answer: "We offer 24/7 enterprise support with dedicated customer success managers for all paid plans. This includes technical support, quarterly business reviews, custom training sessions, and priority access to new features. Our average response time is under 2 hours.",
    category: "general",
  },
  {
    question: "How does pricing work for high-volume usage?",
    answer: "We offer flexible pricing based on your needs. For high-volume usage, we provide custom enterprise plans with volume discounts, dedicated infrastructure, and negotiated SLAs. Contact our sales team for a personalized quote.",
    category: "pricing",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter items based on category and search
  const filteredItems = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  // Reset open index when filters change
  useEffect(() => {
    setOpenIndex(null);
  }, [activeCategory, searchQuery]);

  return (
    <section className="py-24 relative" id="faq" aria-labelledby="faq-heading">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-[120px]" />
      </div>
      
      <div className="max-w-4xl mx-auto px-6 relative">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/10 text-cyan border border-cyan/30 mb-6 font-mono">
            &lt;KNOWLEDGE_BASE /&gt;
          </span>
          <h2 id="faq-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Access the <span className="gradient-text">Terminal</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Query our intelligent knowledge base for instant answers
          </p>
        </ScrollReveal>

        {/* Terminal Container */}
        <ScrollReveal delay={200}>
          <div className="terminal-container relative rounded-xl overflow-hidden border border-cyan/20 bg-deep/80 backdrop-blur-xl shadow-[0_0_60px_rgba(0,240,255,0.1)]">
            {/* Background effects */}
            <BinaryRain />
            <Scanlines />
            <GlitchOverlay />
            
            {/* Terminal header */}
            <TerminalHeader />
            
            {/* Category tabs */}
            <CategoryTabs 
              activeCategory={activeCategory} 
              onCategoryChange={setActiveCategory} 
            />
            
            {/* Search bar */}
            <TerminalSearch 
              searchQuery={searchQuery} 
              onSearchChange={setSearchQuery} 
            />
            
            {/* FAQ Items */}
            <div className="terminal-body relative max-h-[500px] overflow-y-auto" role="region" aria-label="Frequently asked questions">
              {filteredItems.length === 0 ? (
                <div className="p-8 text-center font-mono text-sm text-foreground/40">
                  <span className="text-red-500/80">&gt; ERROR:</span> No results found for query '{searchQuery}'
                </div>
              ) : (
                <div className="divide-y divide-cyan/10">
                  {filteredItems.map((item, index) => (
                    <TerminalAccordionItem
                      key={`${activeCategory}-${index}`}
                      id={`faq-${index}`}
                      item={item}
                      isOpen={openIndex === index}
                      onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Terminal footer */}
            <div className="terminal-footer px-4 py-2 border-t border-cyan/10 bg-void/50 font-mono text-xs text-foreground/30 flex justify-between items-center">
              <span>{filteredItems.length} entries loaded</span>
              <span className="hidden sm:block">Press <kbd className="px-1.5 py-0.5 rounded bg-cyan/10 text-cyan/60 mx-1">↑</kbd><kbd className="px-1.5 py-0.5 rounded bg-cyan/10 text-cyan/60 mx-1">↓</kbd> to navigate</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Contact CTA */}
        <ScrollReveal delay={400} className="text-center mt-12">
          <div className="inline-flex flex-col items-center">
            <p className="text-foreground/50 mb-4 font-mono text-sm">
              <span className="text-cyan/60">&gt;</span> Query not found? Contact our support team
            </p>
            <button className="group relative px-8 py-3 rounded-lg font-semibold text-sm overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]">
              {/* Button background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan/20 to-purple/20 border border-cyan/30 rounded-lg" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan to-purple opacity-0 group-hover:opacity-20 transition-opacity" />
              {/* Button content */}
              <span className="relative text-cyan flex items-center gap-2 font-mono">
                <span>&gt;</span>
                <span>INITIALIZE_CONTACT()</span>
              </span>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
