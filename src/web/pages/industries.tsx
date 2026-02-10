import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { 
  Building2, 
  Stethoscope, 
  GraduationCap, 
  ShoppingBag, 
  Plane, 
  Landmark,
  Truck,
  Hotel,
  ArrowRight,
  Check,
  Play
} from "lucide-react";

const INDUSTRIES = [
  {
    icon: Stethoscope,
    name: "Healthcare",
    description: "HIPAA-compliant voice AI for patient scheduling, appointment reminders, prescription refills, and symptom triage.",
    useCases: ["Appointment Scheduling", "Prescription Refills", "Symptom Assessment", "Insurance Verification"],
    stats: { calls: "500K+", satisfaction: "96%" },
    gradient: "from-cyan to-cyan/50",
    image: "linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)",
  },
  {
    icon: Landmark,
    name: "Financial Services",
    description: "Secure voice authentication, account inquiries, transaction support, and fraud detection for banks and fintech.",
    useCases: ["Account Balance", "Transaction History", "Payment Processing", "Fraud Alerts"],
    stats: { calls: "1M+", satisfaction: "94%" },
    gradient: "from-purple to-purple/50",
    image: "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
  },
  {
    icon: ShoppingBag,
    name: "E-commerce & Retail",
    description: "Order tracking, return processing, product recommendations, and customer service for online retailers.",
    useCases: ["Order Status", "Returns & Exchanges", "Product Inquiries", "Loyalty Programs"],
    stats: { calls: "2M+", satisfaction: "92%" },
    gradient: "from-pink to-pink/50",
    image: "linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(0, 240, 255, 0.1) 100%)",
  },
  {
    icon: GraduationCap,
    name: "Education",
    description: "Admissions inquiries, course registration, student support, and campus information for educational institutions.",
    useCases: ["Admissions Info", "Course Registration", "Financial Aid", "Campus Services"],
    stats: { calls: "300K+", satisfaction: "95%" },
    gradient: "from-cyan to-purple",
    image: "linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)",
  },
  {
    icon: Truck,
    name: "Logistics & Supply Chain",
    description: "Shipment tracking, delivery scheduling, dispatch coordination, and driver communication.",
    useCases: ["Shipment Tracking", "Delivery Updates", "Dispatch Management", "Route Optimization"],
    stats: { calls: "800K+", satisfaction: "91%" },
    gradient: "from-purple to-pink",
    image: "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
  },
  {
    icon: Hotel,
    name: "Hospitality",
    description: "Reservation management, concierge services, guest inquiries, and loyalty program support.",
    useCases: ["Reservations", "Room Service", "Local Recommendations", "Checkout"],
    stats: { calls: "400K+", satisfaction: "97%" },
    gradient: "from-pink to-cyan",
    image: "linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(0, 240, 255, 0.1) 100%)",
  },
  {
    icon: Plane,
    name: "Travel & Airlines",
    description: "Flight information, booking modifications, check-in assistance, and travel support.",
    useCases: ["Flight Status", "Booking Changes", "Check-in", "Baggage Tracking"],
    stats: { calls: "1.5M+", satisfaction: "93%" },
    gradient: "from-cyan to-pink",
    image: "linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
  },
  {
    icon: Building2,
    name: "Real Estate",
    description: "Property inquiries, viewing schedules, tenant support, and lead qualification for real estate businesses.",
    useCases: ["Property Info", "Schedule Viewings", "Tenant Support", "Lead Capture"],
    stats: { calls: "250K+", satisfaction: "94%" },
    gradient: "from-purple to-cyan",
    image: "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(0, 240, 255, 0.1) 100%)",
  },
];

const Industries = () => {
  return (
    <div className="min-h-screen bg-void">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-pink/10 via-void to-void" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-pink/20 rounded-full blur-3xl" />
          <div className="absolute top-60 left-1/4 w-80 h-80 bg-purple/20 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-pink/20 text-pink border border-pink/30 mb-6">
              INDUSTRIES
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Voice AI for <span className="gradient-text">Every Industry</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-10">
              Purpose-built voice solutions tailored to your industry's unique requirements, 
              compliance needs, and customer expectations.
            </p>

            <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2 mx-auto">
              <Play className="w-4 h-4" />
              <span>See Industry Demos</span>
            </button>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8">
              {INDUSTRIES.map((industry, index) => (
                <div
                  key={index}
                  className="glass-card rounded-3xl overflow-hidden glow-border group"
                >
                  {/* Visual Header */}
                  <div 
                    className="h-32 relative"
                    style={{ background: industry.image }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${industry.gradient} p-0.5`}>
                        <div className="w-full h-full rounded-[14px] bg-void/90 flex items-center justify-center">
                          <industry.icon className="w-9 h-9 text-foreground" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold group-hover:text-cyan transition-colors">
                        {industry.name}
                      </h3>
                      <div className="flex gap-4 text-sm">
                        <div>
                          <span className="text-cyan font-bold">{industry.stats.calls}</span>
                          <span className="text-foreground/50 ml-1">calls</span>
                        </div>
                        <div>
                          <span className="text-purple font-bold">{industry.stats.satisfaction}</span>
                          <span className="text-foreground/50 ml-1">CSAT</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-foreground/50 mb-6 leading-relaxed">
                      {industry.description}
                    </p>

                    {/* Use Cases Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {industry.useCases.map((useCase, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10 text-foreground/70"
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <button className="flex items-center gap-2 text-cyan hover:text-cyan/80 transition-colors font-medium">
                      Explore {industry.name}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple/20 text-purple border border-purple/30 mb-6">
                COMPLIANCE
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Industry-Specific <span className="gradient-text">Compliance</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Meeting the strictest regulatory requirements across all industries
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "HIPAA", industry: "Healthcare", description: "Protected health information handling" },
                { title: "PCI DSS", industry: "Finance", description: "Payment card data security" },
                { title: "SOX", industry: "Finance", description: "Financial reporting compliance" },
                { title: "FERPA", industry: "Education", description: "Student data protection" },
                { title: "PSD2", industry: "Banking", description: "Open banking standards" },
                { title: "ADA", industry: "All Industries", description: "Accessibility compliance" },
              ].map((compliance, i) => (
                <div key={i} className="glass-card rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Check className="w-5 h-5 text-cyan" />
                    <span className="font-bold">{compliance.title}</span>
                  </div>
                  <p className="text-sm text-foreground/50 mb-2">{compliance.description}</p>
                  <span className="text-xs text-purple">{compliance.industry}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-pink/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-cyan/20 rounded-full blur-3xl" />
              
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Don't See Your <span className="gradient-text">Industry</span>?
                </h2>
                <p className="text-foreground/60 text-lg mb-8 max-w-2xl mx-auto">
                  AskLena is highly customizable. Talk to our team about building a solution 
                  tailored to your industry's specific needs.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2">
                    <span>Schedule a Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="px-8 py-4 rounded-full glass border border-white/10 text-base font-semibold hover:border-cyan/30 transition-all">
                    View Documentation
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

export default Industries;
