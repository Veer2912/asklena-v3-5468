import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { 
  Phone, 
  Calendar, 
  HelpCircle, 
  ShoppingCart, 
  Users, 
  FileText,
  ArrowRight,
  Check,
  Headphones,
  Clock,
  TrendingUp
} from "lucide-react";

const USE_CASES = [
  {
    icon: Phone,
    title: "Inbound Call Handling",
    description: "Automatically answer and route incoming calls. Handle customer inquiries, provide information, and escalate to humans when needed.",
    benefits: [
      "24/7 availability without staffing costs",
      "Zero hold times for customers",
      "Intelligent routing based on caller needs",
      "Seamless handoff to human agents",
    ],
    stats: { value: "85%", label: "Call resolution rate" },
    gradient: "from-cyan to-cyan/50",
  },
  {
    icon: Calendar,
    title: "Appointment Scheduling",
    description: "Let AI handle appointment bookings, rescheduling, and reminders. Integrates with popular calendar systems.",
    benefits: [
      "Automatic availability checking",
      "Multi-timezone support",
      "SMS/email confirmations",
      "Intelligent rescheduling",
    ],
    stats: { value: "60%", label: "Reduction in no-shows" },
    gradient: "from-purple to-purple/50",
  },
  {
    icon: HelpCircle,
    title: "Customer Support",
    description: "Resolve common issues instantly. Answer FAQs, troubleshoot problems, and provide product guidance around the clock.",
    benefits: [
      "Instant response to common queries",
      "Consistent support quality",
      "Multi-language support",
      "Detailed conversation logs",
    ],
    stats: { value: "40%", label: "Cost reduction" },
    gradient: "from-pink to-pink/50",
  },
  {
    icon: ShoppingCart,
    title: "Order Management",
    description: "Handle order status inquiries, process modifications, and manage returns through natural voice conversations.",
    benefits: [
      "Real-time order tracking",
      "Easy order modifications",
      "Returns processing",
      "Upselling opportunities",
    ],
    stats: { value: "3x", label: "Faster order updates" },
    gradient: "from-cyan to-purple",
  },
  {
    icon: Users,
    title: "Lead Qualification",
    description: "Qualify leads through intelligent conversations. Gather requirements, answer questions, and route hot leads to sales.",
    benefits: [
      "24/7 lead capture",
      "Consistent qualification criteria",
      "Immediate lead routing",
      "Detailed lead profiles",
    ],
    stats: { value: "2.5x", label: "More qualified leads" },
    gradient: "from-purple to-pink",
  },
  {
    icon: FileText,
    title: "Surveys & Feedback",
    description: "Conduct voice surveys to gather customer feedback. Natural conversations yield richer insights than form-based surveys.",
    benefits: [
      "Higher response rates",
      "Deeper qualitative insights",
      "Real-time sentiment analysis",
      "Automated reporting",
    ],
    stats: { value: "4x", label: "Higher completion rate" },
    gradient: "from-pink to-cyan",
  },
];

const TESTIMONIALS = [
  {
    quote: "AskLena transformed our customer support. We now handle 3x the call volume with half the staff, and customer satisfaction has never been higher.",
    author: "Sarah Chen",
    role: "VP of Customer Success",
    company: "TechFlow Inc.",
  },
  {
    quote: "The appointment scheduling feature alone saved us $50K annually. Patients love the natural conversation experience.",
    author: "Dr. Michael Roberts",
    role: "Practice Manager",
    company: "Westside Medical",
  },
  {
    quote: "Our lead qualification process is now 24/7. We're capturing opportunities that would have been lost to voicemail before.",
    author: "James Wilson",
    role: "Sales Director",
    company: "GrowthMax",
  },
];

const UseCases = () => {
  return (
    <div className="min-h-screen bg-void">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-purple/10 via-void to-void" />
          <div className="absolute top-40 left-1/4 w-96 h-96 bg-purple/20 rounded-full blur-3xl" />
          <div className="absolute top-60 right-1/4 w-80 h-80 bg-cyan/20 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple/20 text-purple border border-purple/30 mb-6">
              USE CASES
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Power Every <span className="gradient-text">Conversation</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-10">
              From customer support to sales, AskLena's Voice AI handles diverse use cases 
              with human-like intelligence and enterprise-grade reliability.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { icon: Headphones, value: "1M+", label: "Daily Calls Handled" },
                { icon: Clock, value: "<2s", label: "Avg Response Time" },
                { icon: TrendingUp, value: "94%", label: "Customer Satisfaction" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3 px-6 py-3 glass rounded-full">
                  <stat.icon className="w-5 h-5 text-cyan" />
                  <span className="font-bold">{stat.value}</span>
                  <span className="text-foreground/50">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Grid */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8">
              {USE_CASES.map((useCase, index) => (
                <div
                  key={index}
                  className="glass-card rounded-3xl p-8 glow-border group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${useCase.gradient} p-0.5`}>
                      <div className="w-full h-full rounded-[14px] bg-surface flex items-center justify-center">
                        <useCase.icon className="w-7 h-7 text-foreground" />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold gradient-text">{useCase.stats.value}</div>
                      <div className="text-xs text-foreground/50">{useCase.stats.label}</div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan transition-colors">
                    {useCase.title}
                  </h3>
                  <p className="text-foreground/50 mb-6 leading-relaxed">
                    {useCase.description}
                  </p>

                  {/* Benefits */}
                  <ul className="space-y-2 mb-6">
                    {useCase.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-foreground/70">
                        <Check className="w-4 h-4 text-cyan flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button className="flex items-center gap-2 text-cyan hover:text-cyan/80 transition-colors font-medium">
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Trusted by <span className="gradient-text">Industry Leaders</span>
              </h2>
              <p className="text-foreground/60 text-lg">
                See how companies are transforming their operations with AskLena
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((testimonial, index) => (
                <div key={index} className="glass-card rounded-2xl p-8">
                  <div className="text-4xl text-cyan/30 mb-4">"</div>
                  <p className="text-foreground/70 mb-6 leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-foreground/50">{testimonial.role}</p>
                    <p className="text-sm text-cyan">{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple/20 rounded-full blur-3xl" />
              
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Transform Your <span className="gradient-text">Customer Interactions</span>?
                </h2>
                <p className="text-foreground/60 text-lg mb-8 max-w-2xl mx-auto">
                  Join thousands of companies using AskLena to deliver exceptional voice experiences at scale.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2">
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="px-8 py-4 rounded-full glass border border-white/10 text-base font-semibold hover:border-cyan/30 transition-all">
                    Talk to Sales
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default UseCases;
