import { Link } from "wouter";
import { Mail, MapPin, Phone, Twitter, Linkedin, Github, Youtube } from "lucide-react";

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
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export const Footer = () => {
  return (
    <footer className="relative bg-void pt-20 pb-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-void to-transparent" />
      
      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Newsletter Section */}
        <div className="glass-card rounded-2xl p-8 md:p-12 mb-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Stay ahead with <span className="gradient-text">Voice AI</span>
              </h3>
              <p className="text-foreground/60 max-w-md">
                Get the latest updates on AI voice technology, product features, and industry insights.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-foreground/40 focus:border-cyan/50 focus:outline-none focus:ring-1 focus:ring-cyan/30 transition-all w-full sm:w-72"
              />
              <button className="glow-button px-8 py-3 rounded-xl text-sm font-semibold text-void whitespace-nowrap">
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan to-purple opacity-80" />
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
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-foreground/60 hover:text-cyan hover:border-cyan/30 transition-all"
                  aria-label={social.label}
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
                      className="text-sm text-foreground/50 hover:text-cyan transition-colors"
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
          <a href="mailto:hello@asklena.ai" className="flex items-center gap-2 text-foreground/50 hover:text-cyan transition-colors text-sm">
            <Mail className="w-4 h-4" />
            hello@asklena.ai
          </a>
          <a href="tel:+1-800-ASKLENA" className="flex items-center gap-2 text-foreground/50 hover:text-cyan transition-colors text-sm">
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
          <p>© 2024 AskLena. All rights reserved.</p>
          <p>Made with 💜 for the future of voice</p>
        </div>
      </div>
    </footer>
  );
};
