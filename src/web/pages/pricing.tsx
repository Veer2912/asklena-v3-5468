import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { FAQ } from "../components/FAQ";
import { Check, X, ArrowRight, Zap, Building2, Crown } from "lucide-react";
import { useState } from "react";

const PLANS = [
  {
    name: "Starter",
    icon: Zap,
    description: "Perfect for small teams getting started with Voice AI",
    price: { monthly: 99, annual: 79 },
    popular: false,
    features: [
      { text: "1,000 minutes/month", included: true },
      { text: "5 AI agents", included: true },
      { text: "10 languages", included: true },
      { text: "Basic analytics", included: true },
      { text: "Email support", included: true },
      { text: "API access", included: true },
      { text: "Custom voice", included: false },
      { text: "Priority support", included: false },
      { text: "SLA guarantee", included: false },
      { text: "Dedicated success manager", included: false },
    ],
    gradient: "from-cyan/20 to-cyan/10",
    borderGradient: "from-cyan/50 to-cyan/20",
    cta: "Start Free Trial",
  },
  {
    name: "Professional",
    icon: Building2,
    description: "For growing businesses with higher volume needs",
    price: { monthly: 299, annual: 249 },
    popular: true,
    features: [
      { text: "10,000 minutes/month", included: true },
      { text: "25 AI agents", included: true },
      { text: "40+ languages", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Priority email & chat", included: true },
      { text: "Full API access", included: true },
      { text: "Custom voice", included: true },
      { text: "Priority support", included: true },
      { text: "99.9% SLA guarantee", included: true },
      { text: "Dedicated success manager", included: false },
    ],
    gradient: "from-purple/20 to-purple/10",
    borderGradient: "from-purple/50 to-purple/20",
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    icon: Crown,
    description: "Custom solutions for large-scale deployments",
    price: { monthly: null, annual: null },
    popular: false,
    features: [
      { text: "Unlimited minutes", included: true },
      { text: "Unlimited AI agents", included: true },
      { text: "All languages", included: true },
      { text: "Custom analytics & reporting", included: true },
      { text: "24/7 phone & dedicated support", included: true },
      { text: "Full API + webhooks", included: true },
      { text: "Multiple custom voices", included: true },
      { text: "Dedicated support team", included: true },
      { text: "Custom SLA guarantee", included: true },
      { text: "Dedicated success manager", included: true },
    ],
    gradient: "from-pink/20 to-pink/10",
    borderGradient: "from-pink/50 to-pink/20",
    cta: "Contact Sales",
  },
];

const ADD_ONS = [
  { name: "Additional Minutes", price: "$0.05/min", description: "Pay-as-you-go for extra usage" },
  { name: "Custom Voice Clone", price: "$500/voice", description: "Create a unique brand voice" },
  { name: "Dedicated Infrastructure", price: "Custom", description: "Isolated cloud deployment" },
  { name: "White Label", price: "Custom", description: "Fully branded solution" },
];

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-void">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyan/10 via-void to-void" />
          <div className="absolute top-40 left-1/3 w-96 h-96 bg-cyan/20 rounded-full blur-3xl" />
          <div className="absolute top-60 right-1/3 w-80 h-80 bg-purple/20 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan/20 text-cyan border border-cyan/30 mb-6">
              PRICING
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto mb-10">
              Choose the plan that fits your needs. Scale up anytime as your business grows.
              All plans include a 14-day free trial.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 p-1.5 glass rounded-full">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  !isAnnual ? "bg-cyan text-void" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  isAnnual ? "bg-cyan text-void" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                Annual
                <span className={`text-xs px-2 py-0.5 rounded-full ${isAnnual ? "bg-void/20" : "bg-cyan/20 text-cyan"}`}>
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-6">
              {PLANS.map((plan, index) => (
                <div
                  key={index}
                  className={`relative rounded-3xl overflow-hidden ${
                    plan.popular ? "scale-105 z-10" : ""
                  }`}
                >
                  {/* Popular badge */}
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple to-pink text-center py-2 text-sm font-semibold">
                      Most Popular
                    </div>
                  )}

                  <div className={`glass-card h-full flex flex-col p-8 ${plan.popular ? "pt-14" : ""}`}>
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}>
                        <plan.icon className="w-6 h-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                      </div>
                    </div>

                    <p className="text-foreground/50 text-sm mb-6">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mb-8">
                      {plan.price.monthly ? (
                        <>
                          <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-bold">
                              ${isAnnual ? plan.price.annual : plan.price.monthly}
                            </span>
                            <span className="text-foreground/50">/month</span>
                          </div>
                          {isAnnual && (
                            <p className="text-sm text-cyan mt-1">
                              Billed annually (${plan.price.annual * 12}/year)
                            </p>
                          )}
                        </>
                      ) : (
                        <div className="text-3xl font-bold">Custom</div>
                      )}
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8 flex-grow">
                      {plan.features.map((feature, i) => (
                        <li
                          key={i}
                          className={`flex items-center gap-3 text-sm ${
                            feature.included ? "text-foreground/70" : "text-foreground/30"
                          }`}
                        >
                          {feature.included ? (
                            <Check className="w-4 h-4 text-cyan flex-shrink-0" />
                          ) : (
                            <X className="w-4 h-4 flex-shrink-0" />
                          )}
                          {feature.text}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <button
                      className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                        plan.popular
                          ? "glow-button text-void"
                          : "glass border border-white/10 hover:border-cyan/30"
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Flexible <span className="gradient-text">Add-ons</span>
              </h2>
              <p className="text-foreground/60 text-lg">
                Customize your plan with additional features
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ADD_ONS.map((addon, index) => (
                <div key={index} className="glass-card rounded-xl p-6">
                  <h4 className="font-semibold mb-1">{addon.name}</h4>
                  <p className="text-cyan font-bold mb-2">{addon.price}</p>
                  <p className="text-sm text-foreground/50">{addon.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple/5 to-transparent" />
          
          <div className="relative max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Compare <span className="gradient-text">Features</span>
              </h2>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-6 font-semibold">Feature</th>
                      <th className="text-center p-6 font-semibold">Starter</th>
                      <th className="text-center p-6 font-semibold bg-purple/10">Professional</th>
                      <th className="text-center p-6 font-semibold">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      ["Monthly Minutes", "1,000", "10,000", "Unlimited"],
                      ["AI Agents", "5", "25", "Unlimited"],
                      ["Languages", "10", "40+", "All"],
                      ["API Calls/day", "1,000", "50,000", "Unlimited"],
                      ["Data Retention", "30 days", "1 year", "Custom"],
                      ["Support", "Email", "Priority", "Dedicated"],
                      ["Uptime SLA", "-", "99.9%", "Custom"],
                      ["SSO/SAML", "-", "✓", "✓"],
                      ["Custom Integrations", "-", "-", "✓"],
                    ].map((row, i) => (
                      <tr key={i}>
                        <td className="p-4 text-foreground/70">{row[0]}</td>
                        <td className="p-4 text-center text-foreground/50">{row[1]}</td>
                        <td className="p-4 text-center bg-purple/5 font-medium">{row[2]}</td>
                        <td className="p-4 text-center text-foreground/50">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FAQ />

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink/20 rounded-full blur-3xl" />
              
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Get <span className="gradient-text">Started</span>?
                </h2>
                <p className="text-foreground/60 text-lg mb-8 max-w-2xl mx-auto">
                  Start your 14-day free trial today. No credit card required.
                  Upgrade or cancel anytime.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button className="glow-button px-8 py-4 rounded-full text-base font-semibold text-void flex items-center gap-2">
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="px-8 py-4 rounded-full glass border border-white/10 text-base font-semibold hover:border-cyan/30 transition-all">
                    Schedule a Demo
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

export default Pricing;
