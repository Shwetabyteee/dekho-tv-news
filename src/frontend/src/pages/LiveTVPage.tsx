import { Link } from "@tanstack/react-router";
import { Clock, Play } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { showSchedule, videoClips } from "../data/newsData";

export default function LiveTVPage() {
  const currentShow = showSchedule.find((s) => s.isLive);

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Page heading */}
        <div className="flex items-center gap-3 mb-6" data-ocid="live-heading">
          <span className="badge-live text-sm">
            <span className="pulse-dot" />
            Live
          </span>
          <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
            Dekho TV — Live Broadcast
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div
              className="relative bg-black rounded-xl overflow-hidden aspect-video"
              data-ocid="live-player"
            >
              <img
                src="https://picsum.photos/seed/news-anchor-live/1280/720"
                alt="Dekho TV Live"
                className="w-full h-full object-cover opacity-80"
              />
              {/* Player overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors cursor-pointer shadow-elevated">
                  <Play
                    className="w-9 h-9 text-primary-foreground ml-1"
                    fill="currentColor"
                  />
                </div>
              </div>
              {/* Live badge overlay */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="badge-live">
                  <span className="pulse-dot" />
                  Live
                </span>
              </div>
              {/* Channel branding */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2.5">
                  <div className="text-xs font-body font-bold uppercase tracking-widest gold-text mb-0.5">
                    Dekho TV News
                  </div>
                  {currentShow ? (
                    <>
                      <p className="font-display text-base font-bold text-foreground">
                        {currentShow.title}
                      </p>
                      <p className="text-xs text-foreground/70 font-body">
                        with {currentShow.host}
                      </p>
                    </>
                  ) : (
                    <p className="font-display text-base font-bold text-foreground">
                      Dekho TV Live
                    </p>
                  )}
                </div>
                <div className="text-xs text-foreground/60 bg-black/40 backdrop-blur-sm px-2 py-1 rounded font-body">
                  HD • Live
                </div>
              </div>
            </div>

            {/* Show info below player */}
            {currentShow && (
              <div
                className="mt-4 p-4 bg-card border border-border/40 rounded-xl"
                data-ocid="current-show-info"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="badge-live text-xs">
                        <span className="pulse-dot" />
                        On Air Now
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-foreground">
                      {currentShow.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Hosted by{" "}
                      <span className="text-foreground font-semibold">
                        {currentShow.host}
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
                      Now Playing
                    </p>
                    <p className="font-display text-2xl font-bold gold-text">
                      {currentShow.time}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Earlier Today */}
            <div className="mt-8" data-ocid="earlier-today">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-7 rounded-full bg-primary" />
                <h2 className="font-display text-xl font-bold text-foreground">
                  Earlier Today
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {videoClips.map((clip) => (
                  <button
                    type="button"
                    key={clip.id}
                    className="flex gap-3 group card-lift text-left bg-card border border-border/40 rounded-xl overflow-hidden hover:border-primary/30 transition-colors w-full"
                    data-ocid="video-clip-card"
                  >
                    <div className="relative shrink-0 w-36">
                      <img
                        src={clip.thumbnail}
                        alt={clip.title}
                        className="w-36 h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors">
                        <div className="w-9 h-9 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play
                            className="w-4 h-4 text-primary-foreground ml-0.5"
                            fill="currentColor"
                          />
                        </div>
                      </div>
                      <span className="absolute bottom-2 right-2 text-[10px] font-bold bg-black/70 text-foreground px-1.5 py-0.5 rounded">
                        {clip.duration}
                      </span>
                    </div>
                    <div className="p-3 min-w-0 flex flex-col justify-center">
                      <h4 className="font-display text-sm font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                        {clip.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {clip.timestamp}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Show Schedule Sidebar */}
          <aside data-ocid="show-schedule">
            <div className="bg-card border border-border/40 rounded-xl overflow-hidden sticky top-24">
              <div className="flex items-center gap-2 px-4 py-4 border-b border-border/40">
                <Clock className="w-4 h-4 gold-text" />
                <h3 className="font-body text-xs font-bold uppercase tracking-widest gold-text">
                  Today's Schedule
                </h3>
              </div>
              <div className="divide-y divide-border/30 max-h-[600px] overflow-y-auto">
                {showSchedule.map((show) => (
                  <div
                    key={show.time}
                    className={`flex gap-4 px-4 py-3.5 transition-colors ${
                      show.isLive
                        ? "bg-primary/10 border-l-2 border-primary"
                        : "hover:bg-muted/20"
                    }`}
                    data-ocid={`schedule-item-${show.time.replace(/[: ]/g, "-")}`}
                  >
                    <div className="shrink-0 w-16 text-right">
                      <span
                        className={`text-xs font-bold font-body ${show.isLive ? "red-text" : "text-muted-foreground"}`}
                      >
                        {show.time}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p
                          className={`text-sm font-semibold font-display truncate ${show.isLive ? "text-foreground" : "text-foreground/80"}`}
                        >
                          {show.title}
                        </p>
                        {show.isLive && (
                          <span className="badge-live text-[9px] shrink-0">
                            <span className="pulse-dot" />
                            Live
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">
                        {show.host}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Watch Anywhere CTA */}
            <div className="mt-4 bg-card border border-border/40 rounded-xl p-5 text-center">
              <div className="text-2xl mb-2">📱</div>
              <h4 className="font-display text-base font-bold text-foreground mb-2">
                Watch on Any Device
              </h4>
              <p className="text-xs text-muted-foreground mb-3">
                Download the Dekho TV app for iOS and Android for live streaming
                on the go.
              </p>
              <div className="flex gap-2 justify-center">
                <Link
                  to="/live"
                  className="text-xs font-bold bg-primary text-primary-foreground px-3 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  App Store
                </Link>
                <Link
                  to="/live"
                  className="text-xs font-bold bg-muted text-foreground px-3 py-2 rounded-lg hover:bg-muted/80 transition-colors"
                >
                  Play Store
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
