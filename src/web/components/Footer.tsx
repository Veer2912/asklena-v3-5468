import { Link } from "wouter";
import { Mail, MapPin, Phone, Twitter, Linkedin, Github, Youtube, ArrowRight } from "lucide-react";
import { useState } from "react";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Industries", href: "/industries" },
    { label: "Pricing", href: "/pricing" },
    { label: "Integrations", href: "/#integrations" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Community", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Twitter, href: "#", label: "Twitter", hoverColor: "hover:text-[#1DA1F2] hover:border-[#1DA1F2]/30 hover:bg-[#1DA1F2]/10" },
  { icon: Linkedin, href: "#", label: "LinkedIn", hoverColor: "hover:text-[#0A66C2] hover:border-[#0A66C2]/30 hover:bg-[#0A66C2]/10" },
  { icon: Github, href: "#", label: "GitHub", hoverColor: "hover:text-zinc-300 hover:border-zinc-500/30 hover:bg-zinc-500/10" },
  { icon: Youtube, href: "#", label: "YouTube", hoverColor: "hover:text-[#FF0000] hover:border-[#FF0000]/30 hover:bg-[#FF0000]/10" },
];

const TRUSTED_LOGOS = [
  "TechCorp",
  "Innovate AI",
  "CloudFirst",
  "DataFlow",
  "NexGen",
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isEmailFocused, setIsEmailFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Handle form submission
    setEmail("");
  };

  return (
    <footer className="relative bg-[#08090a] pt-16 pb-8 overflow-hidden">
      {/* Gradient mesh blur effect in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Trusted By Section */}
        <div className="mb-12 pb-8 border-b border-white/[0.05]">
          <p className="text-xs text-zinc-600 uppercase tracking-widest text-center mb-6">Trusted by innovative teams</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {TRUSTED_LOGOS.map((logo, index) => (
              <div 
                key={logo}
                className="text-zinc-600 text-sm font-semibold tracking-wide opacity-50 hover:opacity-80 transition-opacity duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section - More prominent card */}
        <div className="relative rounded-2xl overflow-hidden mb-16">
          {/* Card glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-purple-500/20 rounded-2xl blur-xl opacity-50" />
          <div className="relative bg-gradient-to-br from-[#0c1220] to-[#0a0f18] border border-white/[0.08] rounded-2xl p-8 md:p-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-medium text-cyan-400">Newsletter</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">
                  Stay ahead with <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Voice AI</span>
                </h3>
                <p className="text-zinc-500 max-w-md text-sm">
                  Get the latest updates on AI voice technology, product features, and industry insights.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setIsEmailFocused(true)}
                    onBlur={() => setIsEmailFocused(false)}
                    placeholder="your@email.com"
                    className={`px-4 py-3 rounded-xl bg-[#08090a] border text-white placeholder:text-zinc-600 focus:outline-none transition-all duration-300 w-full sm:w-64 text-sm ${
                      isEmailFocused
                        ? "border-cyan-500/50 shadow-[0_0_25px_rgba(6,182,212,0.2)]"
                        : "border-white/[0.08] hover:border-white/[0.15]"
                    }`}
                    aria-label="Email address for newsletter"
                  />
                  {/* Glow ring on focus */}
                  {isEmailFocused && (
                    <div className="absolute inset-0 rounded-xl border border-cyan-500/30 animate-pulse pointer-events-none" />
                  )}
                </div>
                <button
                  type="submit"
                  className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-semibold whitespace-nowrap flex items-center justify-center gap-2 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Subscribe
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Content - 6 Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 mb-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded-lg w-fit"
            >
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-[2px] rounded-[10px] bg-[#08090a] flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-cyan-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M12 2L12 22M8 6L12 2L16 6M8 18L12 22L16 18"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                  </svg>
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Ask<span className="text-cyan-400">Lena</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-sm mb-6 max-w-xs leading-relaxed">
              Enterprise-grade Voice AI that sounds human. Powering the next generation of customer interactions.
            </p>

            {/* Social Icons with brand colors */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={`w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-zinc-500 transition-all duration-300 hover:scale-110 ${social.hoverColor}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns with dividers */}
          {Object.entries(FOOTER_LINKS).map(([category, links], idx) => (
            <div key={category} className="relative">
              {/* Subtle divider line on desktop */}
              {idx === 0 && (
                <div className="hidden lg:block absolute -left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.05] to-transparent" />
              )}
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-cyan-400 transition-colors duration-300 focus:outline-none focus-visible:text-cyan-400 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info with divider */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-8 py-6">
          {/* Top divider */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
          
          <a
            href="mailto:hello@asklena.ai"
            className="flex items-center gap-2 text-zinc-500 hover:text-cyan-400 transition-colors duration-300"
          >
            <Mail className="w-4 h-4" />
            <span className="text-sm">hello@asklena.ai</span>
          </a>
          <a
            href="tel:+1-888-ASK-LENA"
            className="flex items-center gap-2 text-zinc-500 hover:text-cyan-400 transition-colors duration-300"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm">+1-888-ASK-LENA</span>
          </a>
          <div className="flex items-center gap-2 text-zinc-500">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">San Francisco, CA</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-600 text-sm pt-4">
          {/* Top divider */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
          
          <div>© {new Date().getFullYear()} AskLena. All rights reserved.</div>
          <div className="flex items-center gap-6 text-xs">
            <Link href="#" className="hover:text-zinc-400 transition-colors duration-300">Privacy</Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors duration-300">Terms</Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors duration-300">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
