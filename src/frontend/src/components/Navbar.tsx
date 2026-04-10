import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Search, Tv, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Politics", href: "/article" },
  { label: "Business", href: "/article" },
  { label: "Sports", href: "/article" },
  { label: "Tech", href: "/article" },
  { label: "Entertainment", href: "/article" },
  { label: "World", href: "/article" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "HI">("EN");
  const [searchOpen, setSearchOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-elevated"
      data-ocid="navbar"
    >
      {/* Top bar */}
      <div className="border-b border-border/40 bg-background/80 backdrop-blur-sm px-4 py-1 flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-body">Friday, April 10, 2026</span>
        <div className="flex items-center gap-3">
          <Link
            to="/live"
            className="flex items-center gap-1.5 red-text font-semibold hover:opacity-80 transition-opacity"
          >
            <span className="pulse-dot" />
            LIVE TV
          </Link>
          <span className="text-border">|</span>
          <button
            type="button"
            onClick={() => setLang(lang === "EN" ? "HI" : "EN")}
            className="font-semibold hover:text-foreground transition-colors"
            data-ocid="lang-toggle"
            aria-label="Toggle language"
          >
            {lang === "EN" ? (
              <span>
                EN <span className="text-border mx-0.5">|</span>{" "}
                <span className="opacity-50">हिंदी</span>
              </span>
            ) : (
              <span>
                <span className="opacity-50">EN</span>{" "}
                <span className="text-border mx-0.5">|</span> हिंदी
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0"
          data-ocid="logo-link"
        >
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center mr-2 shrink-0">
              <Tv
                className="w-4 h-4 text-primary-foreground"
                strokeWidth={2.5}
              />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-foreground leading-none tracking-tight">
                Dekho<span className="red-text">TV</span>
              </span>
              <span className="font-display text-xl font-bold text-foreground leading-none tracking-tight">
                {" "}
                News
              </span>
              <div className="text-[9px] font-body gold-text uppercase tracking-[0.2em] leading-none mt-0.5">
                सच दिखता है
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop nav links */}
        <nav
          className="hidden lg:flex items-center gap-1"
          data-ocid="desktop-nav"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`px-3 py-1.5 text-sm font-semibold font-body uppercase tracking-wide transition-colors rounded hover:text-primary hover:bg-primary/5 ${
                currentPath === link.href
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {searchOpen ? (
            <div className="flex items-center gap-2 bg-muted rounded-md px-3 py-1.5 border border-border">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                ref={(el) => {
                  if (el) el.focus();
                }}
                type="text"
                placeholder="Search news..."
                className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-44"
                data-ocid="search-input"
                onBlur={() => setSearchOpen(false)}
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Open search"
              data-ocid="search-trigger"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          <button
            type="button"
            className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="mobile-menu-trigger"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div
          className="lg:hidden bg-card border-t border-border px-4 py-3 flex flex-col gap-1"
          data-ocid="mobile-nav"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-semibold font-body uppercase tracking-wide text-muted-foreground hover:text-primary hover:bg-primary/5 rounded transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="border-t border-border/40 mt-2 pt-2">
            <Link
              to="/live"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold red-text hover:bg-primary/5 rounded transition-colors"
            >
              <span className="pulse-dot" />
              LIVE TV
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
