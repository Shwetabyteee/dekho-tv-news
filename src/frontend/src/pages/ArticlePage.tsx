import { Link } from "@tanstack/react-router";
import { ChevronRight, Clock, MessageSquare, Share2, User } from "lucide-react";
import { Link as LinkIcon } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { articleBody } from "../data/newsData";
import type { NewsArticle } from "../types/news";

function RelatedCard({ article }: { article: NewsArticle }) {
  return (
    <Link
      to="/article"
      className="flex gap-3 group card-lift rounded-lg p-2 hover:bg-muted/10 transition-colors"
      data-ocid="related-card"
    >
      <img
        src={article.imageUrl}
        alt={article.title}
        className="w-24 h-20 object-cover rounded shrink-0"
      />
      <div className="min-w-0">
        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
          {article.category}
        </span>
        <h4 className="font-display text-sm font-semibold mt-1 leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h4>
        <p className="text-xs text-muted-foreground mt-1">
          {article.timestamp}
        </p>
      </div>
    </Link>
  );
}

function copyLink() {
  void navigator.clipboard.writeText(window.location.href);
}

export default function ArticlePage() {
  const article = articleBody;

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-2 text-xs text-muted-foreground mb-6 font-body"
          aria-label="breadcrumb"
          data-ocid="breadcrumb"
        >
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-primary">{article.category}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="truncate max-w-[200px] text-foreground/60">
            {article.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Article main */}
          <article className="lg:col-span-3">
            {/* Category badge */}
            <div className="flex items-center gap-2 mb-4">
              <span className="badge-category">{article.category}</span>
              <span className="badge-breaking">Breaking</span>
            </div>

            {/* Title */}
            <h1 className="font-display text-3xl lg:text-4xl font-bold leading-tight text-foreground mb-5 text-balance">
              {article.title}
            </h1>

            {/* Meta */}
            <div
              className="flex flex-wrap items-center gap-4 pb-5 mb-6 border-b border-border/40"
              data-ocid="article-meta"
            >
              <div className="flex items-center gap-2.5">
                <img
                  src={article.authorAvatar}
                  alt={article.author}
                  className="w-10 h-10 rounded-full border-2 border-border"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {article.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {article.authorBio.split(" ").slice(0, 5).join(" ")}...
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground ml-auto">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.timestamp}
                </span>
                <span className="text-border">·</span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
              </div>
            </div>

            {/* Share buttons */}
            <div
              className="flex items-center gap-3 mb-7"
              data-ocid="share-buttons"
            >
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-body font-semibold uppercase tracking-wider">
                <Share2 className="w-3.5 h-3.5" /> Share
              </span>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${window.location.href}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-muted hover:bg-green-600/20 text-sm font-semibold px-3 py-1.5 rounded-md transition-colors text-muted-foreground hover:text-green-400"
                aria-label="Share on WhatsApp"
                data-ocid="share-whatsapp"
              >
                <SiWhatsapp className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-muted hover:bg-sky-600/20 text-sm font-semibold px-3 py-1.5 rounded-md transition-colors text-muted-foreground hover:text-sky-400"
                aria-label="Share on Twitter/X"
                data-ocid="share-twitter"
              >
                <SiX className="w-4 h-4" /> Twitter
              </a>
              <button
                type="button"
                onClick={copyLink}
                className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 text-sm font-semibold px-3 py-1.5 rounded-md transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Copy link"
                data-ocid="share-copy-link"
              >
                <LinkIcon className="w-4 h-4" /> Copy Link
              </button>
            </div>

            {/* Hero image */}
            <figure className="mb-7 rounded-xl overflow-hidden">
              <img
                src={article.mainImage}
                alt={article.title}
                className="w-full h-auto max-h-[480px] object-cover"
              />
            </figure>

            {/* Article body */}
            <div
              className="prose prose-invert prose-lg max-w-none font-body"
              data-ocid="article-body"
            >
              <p className="text-foreground/90 leading-relaxed text-base lg:text-[17px] mb-6">
                {article.paragraphs[0]}
              </p>
              <p className="text-foreground/90 leading-relaxed text-base lg:text-[17px] mb-6">
                {article.paragraphs[1]}
              </p>

              {/* Pull quote */}
              <blockquote
                className="not-prose border-l-4 border-primary pl-5 py-3 my-8 bg-card rounded-r-lg"
                data-ocid="pull-quote"
              >
                <p className="font-display text-lg lg:text-xl font-semibold italic text-foreground leading-relaxed">
                  {article.pullQuote}
                </p>
              </blockquote>

              {/* Inline image */}
              <figure className="my-8">
                <img
                  src={article.inlineImage}
                  alt={article.inlineCaption}
                  className="w-full h-auto max-h-[360px] object-cover rounded-lg"
                />
                <figcaption className="text-xs text-muted-foreground mt-2 italic text-center">
                  {article.inlineCaption}
                </figcaption>
              </figure>

              <p className="text-foreground/90 leading-relaxed text-base lg:text-[17px] mb-6">
                {article.paragraphs[2]}
              </p>
              <p className="text-foreground/90 leading-relaxed text-base lg:text-[17px] mb-6">
                {article.paragraphs[3]}
              </p>
            </div>

            {/* Tags */}
            {article.relatedStories[0] && (
              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border/40">
                {[
                  "National Security",
                  "India-China",
                  "Cabinet",
                  "Defence",
                  "LAC",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-body bg-muted text-muted-foreground px-3 py-1 rounded-full hover:bg-primary/10 hover:text-primary cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Comments placeholder */}
            <section
              className="mt-10 pt-8 border-t border-border/40"
              data-ocid="comments-section"
            >
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="w-5 h-5 text-muted-foreground" />
                <h3 className="font-display text-xl font-bold text-foreground">
                  Comments
                </h3>
                <span className="bg-muted text-muted-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                  24
                </span>
              </div>
              <div className="bg-card border border-border/40 rounded-xl p-6 text-center">
                <p className="text-muted-foreground text-sm mb-4">
                  Join the conversation. Sign in to comment.
                </p>
                <button
                  type="button"
                  className="bg-primary text-primary-foreground text-sm font-bold px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
                  data-ocid="comment-signin-btn"
                >
                  Sign In to Comment
                </button>
              </div>
            </section>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-card border border-border/40 rounded-xl p-4">
                <h3 className="font-display text-base font-bold text-foreground mb-1">
                  About the Author
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {article.authorBio}
                </p>
              </div>
              <div className="bg-card border border-border/40 rounded-xl p-4">
                <h3 className="font-body text-xs font-bold uppercase tracking-widest gold-text mb-4">
                  More in Politics
                </h3>
                <div className="space-y-3">
                  {article.relatedStories.slice(0, 2).map((related) => (
                    <RelatedCard key={related.id} article={related} />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Stories full-width */}
        <section
          className="mt-12 pt-8 border-t border-border/40"
          data-ocid="related-stories"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-7 rounded-full bg-primary" />
            <h2 className="font-display text-2xl font-bold text-foreground">
              Related Stories
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {article.relatedStories.map((related) => (
              <Link
                key={related.id}
                to="/article"
                className="block group card-lift rounded-xl overflow-hidden bg-card border border-border/40"
                data-ocid="related-story-card"
              >
                <img
                  src={related.imageUrl}
                  alt={related.title}
                  className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-4">
                  <span className="badge-category text-[10px] mb-2 inline-block">
                    {related.category}
                  </span>
                  <h3 className="font-display text-sm font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {related.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2">
                    {related.timestamp}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
