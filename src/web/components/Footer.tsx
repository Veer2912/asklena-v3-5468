import { Link } from "wouter";
import { Mail, MapPin, Phone, Twitter, Linkedin, Github, Youtube, Send } from "lucide-react";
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
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Youtube, href: "#", label: "YouTube" },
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
    <footer className="relative bg-serene-dark pt-20 pb-8 overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-soft-cyan/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Newsletter Section */}
        <div className="glass-card-soft rounded-2xl p-8 md:p-12 mb-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Stay ahead with <span className="gradient-text-soft">Voice AI</span>
              </h3>
              <p className="text-foreground/60 max-w-md">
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
                  className={`px-5 py-3 rounded-xl bg-serene-dark/50 border text-foreground placeholder:text-foreground/40 focus:outline-none transition-all duration-300 w-full sm:w-72 ${
                    isEmailFocused
                      ? "border-soft-cyan/50 shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                      : "border-white/10 hover:border-white/20"
                  }`}
                  aria-label="Email address for newsletter"
                />
              </div>
              <button
                type="submit"
                className="btn-primary px-8 py-3 rounded-xl text-sm font-semibold whitespace-nowrap flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 mb-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-cyan/50 rounded-lg w-fit"
            >
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-soft-cyan to-soft-purple opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-[2px] rounded-[10px] bg-serene-dark flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-soft-cyan"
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
              <span className="text-xl font-bold tracking-tight">
                Ask<span className="gradient-text-cyan">Lena</span>
              </span>
            </Link>
            <p className="text-foreground/50 text-sm mb-6 max-w-xs">
              Enterprise-grade Voice AI that sounds human. Powering the next generation of customer interactions.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="hex-social-pod group/social"
                  aria-label={social.label}
                >
                  <div className="hex-pod-inner">
                    <social.icon className="w-4 h-4" />
                  </div>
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
                      className="footer-link text-sm text-foreground/50 hover:text-soft-cyan transition-colors duration-200 focus:outline-none focus-visible:text-soft-cyan"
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
            className="flex items-center gap-2 text-foreground/50 hover:text-soft-cyan transition-colors duration-200"
          >
            <Mail className="w-4 h-4" />
            <span className="text-sm">hello@asklena.ai</span>
          </a>
          <a
            href="tel:+1-888-ASK-LENA"
            className="flex items-center gap-2 text-foreground/50 hover:text-soft-cyan transition-colors duration-200"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm">+1-888-ASK-LENA</span>
          </a>
          <div className="flex items-center gap-2 text-foreground/50">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">San Francisco, CA</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-foreground/40 text-sm">
          <div>© {new Date().getFullYear()} AskLena. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
