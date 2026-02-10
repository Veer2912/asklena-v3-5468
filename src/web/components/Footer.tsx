import { Link } from "wouter";
import { Mail, MapPin, Phone, Twitter, Linkedin, Github, Youtube } from "lucide-react";
import { useState } from "react";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Industries", href: "/industries" },
    { label: "Pricing", href: "/pricing" },
    { label: "Integrations", href: "/#integrations" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Status Page", href: "#" },
    { label: "Community", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Twitter, href: "#", label: "Twitter", hoverColor: "hover:text-[#1DA1F2]" },
  { icon: Linkedin, href: "#", label: "LinkedIn", hoverColor: "hover:text-[#0A66C2]" },
  { icon: Github, href: "#", label: "GitHub", hoverColor: "hover:text-white" },
  { icon: Youtube, href: "#", label: "YouTube", hoverColor: "hover:text-[#FF0000]" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isEmailFocused, setIsEmailFocused] = useState(false);

  return (
    <footer className="relative bg-void pt-20 pb-8 overflow-hidden">
      {/* Grid pattern background */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-void to-transparent" />
      
      {/* Decorative line with glow */}
      <div className="absolute top-0 left-0 right-0">
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent blur-sm" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Newsletter Section */}
        <div className="glass-card rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden group">
          {/* Animated background glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan/10 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
          <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-purple/10 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
          
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Stay ahead with <span className="gradient-text">Voice AI</span>
              </h3>
              <p className="text-foreground/60 max-w-md">
                Get the latest updates on AI voice technology, product features, and industry insights.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className={`relative transition-all duration-300 ${isEmailFocused ? 'scale-[1.02]' : ''}`}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsEmailFocused(true)}
                  onBlur={() => setIsEmailFocused(false)}
                  placeholder="Enter your email"
                  className={`px-5 py-3 rounded-xl bg-white/5 border text-foreground placeholder:text-foreground/40 focus:outline-none transition-all duration-300 w-full sm:w-72 ${
                    isEmailFocused 
                      ? 'border-cyan/50 shadow-[0_0_20px_rgba(0,240,255,0.15),0_0_40px_rgba(0,240,255,0.1)] ring-1 ring-cyan/30' 
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  aria-label="Email address for newsletter"
                />
                {/* Glow effect underneath */}
                <div className={`absolute inset-x-0 -bottom-2 h-4 bg-cyan/20 blur-xl transition-opacity duration-300 ${isEmailFocused ? 'opacity-100' : 'opacity-0'}`} />
              </div>
              <button className="glow-button px-8 py-3 rounded-xl text-sm font-semibold text-void whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50">
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 rounded-lg w-fit">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan to-purple opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-[2px] rounded-[10px] bg-void flex items-center justify-center">
                  <svg className="w-5 h-5 text-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L12 22M8 6L12 2L16 6M8 18L12 22L16 18" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                  </svg>
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight">
                Ask<span className="gradient-text-cyan">Lena</span>
              </span>
            </Link>
            <p className="text-foreground/50 text-sm mb-6 max-w-xs">
              Enterprise-grade Voice AI that sounds human. Powering the next generation of customer interactions.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={`social-icon w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-foreground/60 ${social.hoverColor} hover:border-current/30 hover:bg-current/10 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50`}
                  aria-label={social.label}
                  style={{ willChange: 'transform' }}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/50 hover:text-cyan transition-colors duration-200 focus:outline-none focus-visible:text-cyan focus-visible:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-10 py-6 border-y border-white/5">
          <a 
            href="mailto:hello@asklena.ai" 
            className="flex items-center gap-2 text-foreground/50 hover:text-cyan transition-colors duration-200 text-sm focus:outline-none focus-visible:text-cyan focus-visible:underline"
          >
            <Mail className="w-4 h-4" />
            hello@asklena.ai
          </a>
          <a 
            href="tel:+1-800-ASKLENA" 
            className="flex items-center gap-2 text-foreground/50 hover:text-cyan transition-colors duration-200 text-sm focus:outline-none focus-visible:text-cyan focus-visible:underline"
          >
            <Phone className="w-4 h-4" />
            +1-800-ASKLENA
          </a>
          <span className="flex items-center gap-2 text-foreground/50 text-sm">
            <MapPin className="w-4 h-4" />
            San Francisco, CA
          </span>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/40">
          <p>© {new Date().getFullYear()} AskLena. All rights reserved.</p>
          <p>Made with <span className="text-pink animate-pulse">💜</span> for the future of voice</p>
        </div>
      </div>
    </footer>
  );
};
