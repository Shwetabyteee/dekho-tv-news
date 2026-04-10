import { Link } from "@tanstack/react-router";
import { Tv } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Live TV", href: "/live" },
  { label: "Politics", href: "/article" },
  { label: "Business", href: "/article" },
  { label: "Sports", href: "/article" },
  { label: "Tech", href: "/article" },
];

const LEGAL_LINKS = [
  { label: "Contact Us", href: "/" },
  { label: "Privacy Policy", href: "/" },
  { label: "Terms of Use", href: "/" },
  { label: "Advertise", href: "/" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "dekhot-tv",
  )}`;

  return (
    <footer className="bg-card border-t border-border mt-16" data-ocid="footer">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center shrink-0">
              <Tv
                className="w-4 h-4 text-primary-foreground"
                strokeWidth={2.5}
              />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-foreground leading-none">
                Dekho<span className="red-text">TV</span> News
              </span>
              <div className="text-[9px] font-body gold-text uppercase tracking-[0.2em] leading-none mt-0.5">
                सच दिखता है
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            India's boldest digital newsroom. Unafraid, unbiased, and
            uncompromising in our pursuit of truth. Breaking stories from every
            corner of the nation and the world.
          </p>
          <div className="flex items-center gap-3" data-ocid="social-links">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
            >
              <SiX className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
            >
              <SiYoutube className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
            >
              <SiFacebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-body font-bold uppercase tracking-widest gold-text mb-4">
            Sections
          </h4>
          <ul className="space-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-xs font-body font-bold uppercase tracking-widest gold-text mb-4">
            Company
          </h4>
          <ul className="space-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xs font-body font-bold uppercase tracking-widest gold-text mb-4">
            Stay Informed
          </h4>
          <p className="text-sm text-muted-foreground mb-3">
            Get breaking news and top stories delivered to your inbox every
            morning.
          </p>
          <div className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-background border border-border rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
              data-ocid="footer-email-input"
            />
            <button
              type="button"
              className="bg-primary text-primary-foreground text-sm font-bold py-2 rounded-md hover:opacity-90 transition-opacity"
              data-ocid="footer-subscribe-btn"
            >
              Subscribe Free
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/40 px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            © {year} Dekho TV News. All rights reserved. All content is for
            demonstration purposes.
          </span>
          <span>
            Built with love using{" "}
            <a
              href={utmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
