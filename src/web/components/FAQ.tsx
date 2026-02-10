import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}

const AccordionItem = ({ question, answer, isOpen, onToggle, id }: AccordionItemProps) => {
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;
  
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <button
        id={buttonId}
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan/50"
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span className="font-medium text-foreground pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-cyan flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        className={`accordion-content ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        hidden={!isOpen}
      >
        <div className="px-6 pb-5 text-foreground/60 leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
};

const FAQ_ITEMS = [
  {
    question: "What is AskLena and how does it work?",
    answer: "AskLena is an enterprise Voice AI platform that enables natural, human-like conversations at scale. Our AI agents use advanced natural language processing and machine learning to understand context, respond naturally, and handle complex customer interactions across 40+ languages in real-time.",
  },
  {
    question: "How quickly can I deploy AskLena in my organization?",
    answer: "Most organizations can deploy AskLena within 2-4 weeks. Our team provides comprehensive onboarding support, including integration assistance, custom voice model training, and workflow configuration. We offer pre-built templates for common use cases to accelerate deployment.",
  },
  {
    question: "What integrations does AskLena support?",
    answer: "AskLena integrates seamlessly with major platforms including Salesforce, HubSpot, Zendesk, Calendly, Google Workspace, Microsoft 365, Zoom, Twilio, Shopify, and many more. We also provide REST APIs and webhooks for custom integrations.",
  },
  {
    question: "Is AskLena compliant with data privacy regulations?",
    answer: "Yes, AskLena is fully compliant with GDPR, HIPAA, SOC 2, ISO 27001, CCPA, and PCI DSS. We implement enterprise-grade security measures including end-to-end encryption, data residency options, and comprehensive audit logging.",
  },
  {
    question: "Can AskLena handle multiple languages?",
    answer: "Absolutely. AskLena supports over 40 languages with native-level fluency, including automatic language detection and seamless language switching within conversations. Our AI models are trained on diverse linguistic patterns to ensure natural interactions globally.",
  },
  {
    question: "What kind of support does AskLena provide?",
    answer: "We offer 24/7 enterprise support with dedicated customer success managers for all paid plans. This includes technical support, quarterly business reviews, custom training sessions, and priority access to new features. Our average response time is under 2 hours.",
  },
  {
    question: "How does pricing work for high-volume usage?",
    answer: "We offer flexible pricing based on your needs. For high-volume usage, we provide custom enterprise plans with volume discounts, dedicated infrastructure, and negotiated SLAs. Contact our sales team for a personalized quote.",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative" id="faq" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple/20 text-purple border border-purple/30 mb-6">
            FAQ
          </span>
          <h2 id="faq-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Everything you need to know about AskLena's Voice AI platform
          </p>
        </ScrollReveal>

        {/* Accordion */}
        <ScrollReveal delay={200}>
          <div className="space-y-3" role="region" aria-label="Frequently asked questions">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                id={`faq-${index}`}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </ScrollReveal>

        {/* Contact CTA */}
        <ScrollReveal delay={400} className="text-center mt-12">
          <p className="text-foreground/50 mb-4">Still have questions?</p>
          <button className="glow-button px-8 py-3 rounded-full text-sm font-semibold text-void focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
            <span>Contact Our Team</span>
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
};
