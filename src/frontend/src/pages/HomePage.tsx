import { Link } from "@tanstack/react-router";
import { ChevronRight, Clock, Mail, Play, User } from "lucide-react";
import { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import {
  businessStories,
  columnists,
  featuredStories,
  heroBanner,
  sportsStories,
  techStories,
  tickerItems,
  topStories,
} from "../data/newsData";
import type { NewsArticle } from "../types/news";

function NewsCard({
  article,
  variant = "default",
}: { article: NewsArticle; variant?: "default" | "compact" | "hero-small" }) {
  if (variant === "compact") {
    return (
      <Link
        to="/article"
        className="flex gap-3 group card-lift rounded-lg p-2 hover:bg-muted/20 transition-colors"
        data-ocid="story-card-compact"
      >
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-20 h-16 object-cover rounded shrink-0"
        />
        <div className="min-w-0">
          <span className="badge-category text-[10px] mb-1 inline-block">
            {article.category}
          </span>
          <h3 className="font-display text-sm font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {article.timestamp}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/article"
      className="block group card-lift rounded-lg overflow-hidden bg-card border border-border/40"
      data-ocid="story-card"
    >
      <div className="relative overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {article.badge && (
          <div className="absolute top-3 left-3">
            {article.badge === "BREAKING" && (
              <span className="badge-breaking">Breaking</span>
            )}
            {article.badge === "EXCLUSIVE" && (
              <span className="badge-exclusive">Exclusive</span>
            )}
            {article.badge === "LIVE" && (
              <span className="badge-live">
                <span className="pulse-dot" />
                Live
              </span>
            )}
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="p-4">
        <span className="badge-category text-[10px] mb-2 inline-block">
          {article.category}
        </span>
        <h3 className="font-display text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
          {article.title}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {article.author}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {article.timestamp}
          </span>
        </div>
      </div>
    </Link>
  );
}

function CategorySection({
  title,
  articles,
  accentColor = "red",
}: { title: string; articles: NewsArticle[]; accentColor?: "red" | "gold" }) {
  return (
    <section
      className="py-10"
      data-ocid={`category-section-${title.toLowerCase()}`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className={`w-1 h-8 rounded-full ${accentColor === "gold" ? "bg-secondary" : "bg-primary"}`}
          />
          <h2 className="font-display text-2xl font-bold text-foreground">
            {title}
          </h2>
        </div>
        <Link
          to="/article"
          className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
        >
          More <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {articles.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [email, setEmail] = useState("");

  const duplicatedTicker = [...tickerItems, ...tickerItems];

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />

      {/* Breaking News Ticker */}
      <div
        className="bg-muted/30 border-b border-border/40 overflow-hidden"
        data-ocid="ticker-strip"
      >
        <div className="flex items-stretch">
          <div className="shrink-0 bg-primary px-4 flex items-center z-10">
            <span className="text-xs font-body font-bold uppercase tracking-widest text-primary-foreground">
              Breaking
            </span>
          </div>
          <div className="overflow-hidden flex-1 py-2.5">
            <div className="marquee-track inline-flex gap-8 text-sm font-body text-foreground">
              {duplicatedTicker.map((item, i) => (
                <span
                  key={`ticker-${i}-${item.slice(0, 10)}`}
                  className="flex items-center gap-2 shrink-0"
                >
                  {item}
                  <span className="text-primary/40 mx-1">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4">
        {/* Hero Section */}
        <section className="py-6" data-ocid="hero-section">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Main hero story */}
            <Link
              to="/article"
              className="lg:col-span-2 relative group card-lift rounded-xl overflow-hidden block min-h-[400px] lg:min-h-[500px]"
              data-ocid="hero-story"
            >
              <img
                src={heroBanner.imageUrl}
                alt={heroBanner.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 image-overlay" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                <div className="mb-3">
                  <span className="badge-breaking">Breaking</span>
                </div>
                <h1 className="font-display text-2xl lg:text-4xl font-bold text-foreground leading-tight mb-3 max-w-xl text-balance">
                  {heroBanner.title}
                </h1>
                <p className="text-sm text-foreground/80 line-clamp-2 max-w-lg mb-4 hidden sm:block">
                  {heroBanner.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-foreground/70">
                    <img
                      src={heroBanner.authorAvatar}
                      alt={heroBanner.author}
                      className="w-6 h-6 rounded-full border border-border"
                    />
                    <span>{heroBanner.author}</span>
                    <span className="text-foreground/40">·</span>
                    <Clock className="w-3 h-3" />
                    <span>{heroBanner.timestamp}</span>
                  </div>
                  <span className="text-xs font-bold bg-foreground/10 backdrop-blur-sm text-foreground border border-foreground/20 px-3 py-1.5 rounded-md hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors">
                    Read More →
                  </span>
                </div>
              </div>
            </Link>

            {/* Side featured stories */}
            <div className="flex flex-col gap-4">
              {featuredStories.map((article) => (
                <Link
                  key={article.id}
                  to="/article"
                  className="relative group card-lift rounded-xl overflow-hidden block flex-1 min-h-[190px]"
                  data-ocid="featured-story"
                >
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 image-overlay" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <div className="mb-2">
                      <span className="badge-category text-[10px]">
                        {article.category}
                      </span>
                      {article.badge === "EXCLUSIVE" && (
                        <span className="badge-exclusive ml-2">Exclusive</span>
                      )}
                    </div>
                    <h2 className="font-display text-base font-bold text-foreground leading-snug line-clamp-2">
                      {article.title}
                    </h2>
                    <p className="text-xs text-foreground/60 mt-1">
                      {article.author} · {article.timestamp}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Top Stories */}
        <section className="py-10" data-ocid="top-stories">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 rounded-full bg-primary" />
            <h2 className="font-display text-2xl font-bold text-foreground">
              Top Stories
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-8">
            <div className="lg:col-span-2 divide-y divide-border/40">
              {topStories.map((article, i) => (
                <Link
                  key={article.id}
                  to="/article"
                  className="flex gap-4 py-4 group hover:bg-muted/10 px-2 rounded transition-colors"
                  data-ocid="top-story-item"
                >
                  <span className="font-display text-3xl font-bold text-primary/20 w-8 shrink-0 leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-24 h-20 object-cover rounded shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="badge-category text-[10px]">
                        {article.category}
                      </span>
                      {article.badge === "BREAKING" && (
                        <span className="badge-breaking text-[10px]">
                          Breaking
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-1 hidden sm:block mb-1.5">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {article.author}
                      <span className="text-border">·</span>
                      <Clock className="w-3 h-3" />
                      {article.timestamp}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Watch Live sidebar */}
            <div className="hidden lg:block">
              <Link
                to="/live"
                className="block group"
                data-ocid="watch-live-sidebar"
              >
                <div className="relative rounded-xl overflow-hidden bg-black aspect-video mb-3">
                  <img
                    src="https://picsum.photos/seed/news-studio/600/340"
                    alt="Dekho TV Live"
                    className="w-full h-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-primary/90 backdrop-blur flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Play
                        className="w-6 h-6 text-primary-foreground ml-1"
                        fill="currentColor"
                      />
                    </div>
                    <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded">
                      <span className="pulse-dot" />
                      <span className="text-xs font-bold text-foreground uppercase tracking-widest">
                        Live Now
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <span className="text-xs gold-text font-bold uppercase tracking-wider">
                    Dekho TV • Live
                  </span>
                  <h3 className="font-display text-base font-semibold mt-1 text-foreground group-hover:text-primary transition-colors">
                    Desh Puchh Raha Hai — Live Election Results Coverage
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    With Anjana Om Kashyap · 4:00 PM onwards
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Category Sections */}
        <CategorySection title="Business" articles={businessStories} />
        <div className="section-divider" />
        <CategorySection
          title="Sports"
          articles={sportsStories}
          accentColor="gold"
        />
        <div className="section-divider" />
        <CategorySection title="Technology" articles={techStories} />

        <div className="section-divider" />

        {/* Opinion / Editorial */}
        <section className="py-10" data-ocid="opinion-section">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 rounded-full bg-secondary" />
            <h2 className="font-display text-2xl font-bold text-foreground">
              Opinion & Editorial
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {columnists.map((columnist) => (
              <Link
                key={columnist.id}
                to="/article"
                className="flex gap-5 p-5 bg-card border border-border/40 rounded-xl group card-lift"
                data-ocid="columnist-card"
              >
                <img
                  src={columnist.avatar}
                  alt={columnist.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-border shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-xs gold-text font-bold uppercase tracking-wider">
                    Opinion
                  </span>
                  <h3 className="font-display text-base font-bold leading-snug mt-1 mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {columnist.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {columnist.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <User className="w-3 h-3" />
                    <span className="font-semibold text-foreground/70">
                      {columnist.name}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className="section-divider" />

        {/* Newsletter CTA */}
        <section
          className="py-12 my-4 rounded-2xl bg-card border border-border/40 px-8 text-center"
          data-ocid="newsletter-section"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Mail className="w-4 h-4 red-text" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Free Newsletter
            </span>
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Get the news before it breaks.
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Join 2 million+ readers who trust Dekho TV News for unbiased,
            fearless journalism. Delivered every morning.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
              data-ocid="newsletter-email-input"
            />
            <button
              type="button"
              className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity shrink-0 text-sm"
              data-ocid="newsletter-subscribe-btn"
            >
              Subscribe Free →
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            No spam. Unsubscribe anytime.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
