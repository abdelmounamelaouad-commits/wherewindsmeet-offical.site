import React, { useEffect, useRef, useState } from "react";

/* ─── Asset Constants ──────────────────────────────────────────────────────── */
const STEAM_URL   = "https://store.steampowered.com/app/3564740/Where_Winds_Meet/";
const HERO_VIDEO  = "https://res.cloudinary.com/dtgdbdcp0/video/upload/v1773104987/Untitled_design_llz92n.mp4";
const HERO_VIDEO_OPT = "https://res.cloudinary.com/dtgdbdcp0/video/upload/q_auto,f_auto,vc_h264/v1773104987/Untitled_design_llz92n.mp4";
const HERO_POSTER = "https://res.cloudinary.com/dtgdbdcp0/image/upload/q_auto:good,f_auto/v1772814456/ss_acf27238e0071901fc7e5a2eefbfdb5422eb8657.1920x1080_b4j6jn.jpg";
const MID_VIDEO   = "https://res.cloudinary.com/dtgdbdcp0/video/upload/v1773104917/Where_Winds_Meet_on_Steam_ljezu7.webm";
const IMG_FREEDOM = "https://res.cloudinary.com/dtgdbdcp0/image/upload/v1773111907/vYqLvHcw_vc05m6.jpg";
const IMG_COMBAT  = "https://res.cloudinary.com/dk7pbscpy/image/upload/v1772814456/ss_acf27238e0071901fc7e5a2eefbfdb5422eb8657.1920x1080_b4j6jn.jpg";
const IMG_WORLD   = "https://res.cloudinary.com/dk7pbscpy/image/upload/v1772814456/ss_8a54aa44b910dc7282245f33b801df9a72d1f6a2.1920x1080_lpvmvx.jpg";
const IMG_ENV     = "https://res.cloudinary.com/dk7pbscpy/image/upload/v1772814456/ss_3f771ed23e56899d5a91c5ef5a23e4515d73b75d.1920x1080_uxnwli.jpg";

/* ─── Detect mobile ────────────────────────────────────────────────────────── */
function isMobileDevice() {
  return /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

/* ─── Fade-on-scroll hook ──────────────────────────────────────────────────── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Fade({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useFadeUp();
  return (
    <div ref={ref} className={`fade-up ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ─── Section label ornament ───────────────────────────────────────────────── */
function Label({ text }: { text: string }) {
  return (
    <div className="sec-label">
      <span>{text}</span>
    </div>
  );
}

/* ─── Steam SVG Icon ───────────────────────────────────────────────────────── */
function SteamIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.297-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.252 0-2.265-1.014-2.265-2.265z" />
    </svg>
  );
}

/* ─── Divider ornament ─────────────────────────────────────────────────────── */
function GoldDivider() {
  return (
    <div className="gold-div-line" aria-hidden="true">
      <span />
      <span className="gold-div-diamond">✦</span>
      <span />
    </div>
  );
}

/* ─── Windows SVG ──────────────────────────────────────────────────────────── */
function WindowsIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.551H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
    </svg>
  );
}

/* ─── Shield SVG ───────────────────────────────────────────────────────────── */
function ShieldIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
    </svg>
  );
}

/* ─── Monitor SVG ──────────────────────────────────────────────────────────── */
function MonitorIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 12H3V4h18v10z" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   SKELETON LOADER
══════════════════════════════════════════════════════════════════════════════ */
function SkeletonLoader({ visible }: { visible: boolean }) {
  return (
    <div className={`skeleton-loader ${visible ? "skeleton-visible" : "skeleton-hidden"}`} aria-hidden="true">
      {/* Top nav skeleton */}
      <div className="sk-nav">
        <div className="sk-bar sk-logo" />
        <div className="sk-nav-links">
          <div className="sk-bar sk-link" />
          <div className="sk-bar sk-link" />
          <div className="sk-bar sk-link" />
          <div className="sk-bar sk-btn" />
        </div>
      </div>
      {/* Hero area skeleton */}
      <div className="sk-hero">
        <div className="sk-pulse sk-hero-bg" />
        <div className="sk-hero-content">
          <div className="sk-bar sk-title-bar" />
          <div className="sk-bar sk-title-bar sk-title-bar-2" />
        </div>
      </div>
      {/* Brand watermark */}
      <div className="sk-brand">
        <div className="sk-brand-text">WHERE WINDS MEET</div>
        <div className="sk-brand-sub">Loading Experience...</div>
        <div className="sk-spinner">
          <div className="sk-ring" />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   MOBILE NOTIFICATION BAR
══════════════════════════════════════════════════════════════════════════════ */
function MobileBar({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="mobile-bar" role="banner">
      <div className="mobile-bar-inner">
        {/* Windows icon */}
        <span className="mobile-bar-icon">
          <WindowsIcon size={14} />
        </span>
        <p className="mobile-bar-text">
          <strong>Best on PC:</strong> This epic experience is optimized for Windows PC.
          <span className="mobile-bar-cta"> Save the link to play on your Desktop!</span>
        </p>
        <button
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="mobile-bar-close"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   TECHNICAL SPECS ROW
══════════════════════════════════════════════════════════════════════════════ */
function TechSpecsRow() {
  const specs = [
    {
      icon: <WindowsIcon size={28} />,
      title: "Windows 10 / 11",
      sub: "Fully Compatible",
      color: "#00a8e8",
    },
    {
      icon: <ShieldIcon size={28} />,
      title: "Steam Verified",
      sub: "Secure & Trusted Platform",
      color: "#7ec85a",
    },
    {
      icon: <MonitorIcon size={28} />,
      title: "Next-Gen Graphics",
      sub: "4K Ultra HD · Ray Tracing Ready",
      color: "#c9a84c",
    },
  ];

  return (
    <div className="specs-row-wrap">
      <Fade>
        <div className="specs-row">
          {specs.map((s) => (
            <div key={s.title} className="spec-card" style={{ "--spec-color": s.color } as React.CSSProperties}>
              <div className="spec-icon" style={{ color: s.color }}>{s.icon}</div>
              <div className="spec-text">
                <p className="spec-title">{s.title}</p>
                <p className="spec-sub">{s.sub}</p>
              </div>
              <div className="spec-check">✓</div>
            </div>
          ))}
        </div>
      </Fade>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [showTap,      setShowTap]      = useState(false);
  const [soundOn,      setSoundOn]      = useState(false);
  const [navSolid,     setNavSolid]     = useState(false);
  const [videoReady,   setVideoReady]   = useState(false);
  const [pageReady,    setPageReady]    = useState(false);   // skeleton gate
  const [showMobileBar, setShowMobileBar] = useState(false);

  /* ── Skeleton: dismiss after 1.1s (fast paint) ── */
  useEffect(() => {
    const t = setTimeout(() => setPageReady(true), 1100);
    return () => clearTimeout(t);
  }, []);

  /* ── Mobile bar: show only for mobile UA ── */
  useEffect(() => {
    if (isMobileDevice()) setShowMobileBar(true);
  }, []);

  /* ── Force-play: Chrome/Mobile/iOS fix ── */
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    // Attempt 1: immediate play call after mount
    const attemptPlay = () => {
      vid.play().catch(() => {
        // Autoplay blocked — silently retry on user gesture or data events
      });
    };
    attemptPlay();

    // Attempt 2: retry as soon as enough data is buffered
    const onLoadedData = () => {
      vid.play().catch(() => {});
    };
    vid.addEventListener("loadeddata", onLoadedData, { once: true });

    // Attempt 3: retry on canplay (some browsers only trigger this)
    const onCanPlay = () => {
      vid.play().catch(() => {});
    };
    vid.addEventListener("canplay", onCanPlay, { once: true });

    return () => {
      vid.removeEventListener("loadeddata", onLoadedData);
      vid.removeEventListener("canplay", onCanPlay);
    };
  }, []);

  /* ── Ambient audio at 15% ── */
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const tryUnmute = () => {
      vid.volume = 0.15;
      vid.muted  = false;
      requestAnimationFrame(() => {
        if (vid.muted) { setShowTap(true); setSoundOn(false); }
        else           { setShowTap(false); setSoundOn(true); }
      });
    };
    if (vid.readyState >= 1) tryUnmute();
    else vid.addEventListener("loadedmetadata", tryUnmute, { once: true });
    return () => vid.removeEventListener("loadedmetadata", tryUnmute);
  }, []);

  /* ── Nav becomes solid on scroll ── */
  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleTapSound = () => {
    const vid = videoRef.current; if (!vid) return;
    vid.muted = false; vid.volume = 0.15;
    setSoundOn(true); setShowTap(false);
  };
  const handleToggle = () => {
    const vid = videoRef.current; if (!vid) return;
    if (soundOn) { vid.muted = true;  setSoundOn(false); }
    else         { vid.muted = false; vid.volume = 0.15; setSoundOn(true); }
  };

  return (
    <>
      {/* ── Skeleton loader ─────────────────────────────────────────────── */}
      <SkeletonLoader visible={!pageReady} />

      <div className={`site-root page-fade-in ${pageReady ? "page-visible" : ""}`}>

        {/* ══ MOBILE NOTIFICATION BAR ══════════════════════════════════════ */}
        {showMobileBar && <MobileBar onDismiss={() => setShowMobileBar(false)} />}

        {/* ══ NAVIGATION ══════════════════════════════════════════════════ */}
        <nav
          className={`site-nav ${navSolid ? "nav-solid" : ""} ${showMobileBar ? "nav-pushed" : ""}`}
        >
          <div className="nav-inner">
            <span className="nav-logo">Where Winds Meet</span>
            <div className="nav-links">
              {["Story", "Combat", "World", "Vow"].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
              ))}
              <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-gold nav-btn">
                <SteamIcon size={13} /> Wishlist
              </a>
            </div>
          </div>
        </nav>

        {/* ══ HERO — Clean full-bleed video ════════════════════════════════ */}
        <section className="hero-section">

          {/* ── Native HTML5 <video> — rebuilt from scratch ────────────────
               • position:absolute + width/height 100% + object-fit:cover
                 applied via INLINE STYLE so no CSS cascade can override
               • z-index: -1 so ZERO overlay divs can block the video
               • muted + autoPlay + loop + playsInline (capital I) for iOS/Chrome
               • preload="auto" → full buffering starts immediately
               • Two <source> entries: optimised (q_auto,f_auto,vc_h264) first,
                 plain MP4 as universal fallback
          ──────────────────────────────────────────────────────────────── */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={HERO_POSTER}
            onCanPlay={() => setVideoReady(true)}
            onLoadedData={() => setVideoReady(true)}
            style={{
              position:   "absolute",
              top:        0,
              left:       0,
              width:      "100%",
              height:     "100%",
              objectFit:  "cover",
              zIndex:     0,               /* sits directly on the section bg */
              opacity:    videoReady ? 1 : 0,
              transition: "opacity 1.1s cubic-bezier(0.4,0,0.2,1)",
              willChange: "opacity",
              display:    "block",
            }}
            {...({
              fetchpriority:     "high",
              "webkit-playsinline": "true",
              "x5-playsinline":     "true",
            } as React.VideoHTMLAttributes<HTMLVideoElement>)}
          >
            {/* Optimised: H.264 with auto quality + format selection */}
            <source src={HERO_VIDEO_OPT} type="video/mp4; codecs=avc1.42E01E,mp4a.40.2" />
            {/* Plain fallback — maximum compatibility */}
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>

          {/* Very subtle bottom-edge veil — low opacity, ABOVE video (z-index:1)
              Does NOT cover the main video area, only the last 30% for page blending */}
          <div
            style={{
              position:      "absolute",
              bottom:        0,
              left:          0,
              right:         0,
              height:        "32%",
              background:    "linear-gradient(to bottom, transparent 0%, rgba(6,4,8,0.72) 100%)",
              zIndex:        1,
              pointerEvents: "none",
            }}
          />

          {/* Sound: tap hint — z-index:5, never overlaps centre of video */}
          {showTap && (
            <button onClick={handleTapSound} aria-label="Enable sound" className="snd-tap">
              <span>🔇</span>
              <span>Tap for Sound</span>
            </button>
          )}

          {/* Sound: toggle */}
          {!showTap && (
            <button onClick={handleToggle} aria-label={soundOn ? "Mute" : "Unmute"} className="snd-toggle">
              {soundOn
                ? <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" /></svg>
                : <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" /></svg>
              }
            </button>
          )}

          {/* Scroll cue */}
          <div className="scroll-cue">
            <span>Scroll</span>
            <div className="scroll-line" />
          </div>

        </section>

        {/* ══ CONVERSION HOOK — directly below hero ════════════════════════ */}
        <section className="hook-section" id="story">
          <Fade>
            {/* Genre badge */}
            <div className="hook-badge">Open World Wuxia RPG · Free to Play</div>

            {/* Primary headline */}
            <h1 className="hook-h1">
              THE NEXT GENERATION OF<br />
              <span className="gold-text">OPEN WORLD WUXIA</span>
            </h1>

            {/* Sub-headline */}
            <p className="hook-sub">
              Experience unprecedented freedom in a 10th-century epic.<br />
              Your legend begins where the wind meets the blade.
            </p>

            {/* ── MASSIVE HIGH-CONTRAST CTA ── */}
            <div className="hook-cta-wrap">
              <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-gold hook-cta-btn">
                <SteamIcon size={26} />
                <span className="hook-cta-text">
                  <span className="hook-cta-main">WISHLIST ON STEAM</span>
                  <span className="hook-cta-sub">PLAY IN 4K · FREE TO PLAY</span>
                </span>
                <span className="hook-cta-arrow">→</span>
              </a>
              <p className="hook-platform">
                <WindowsIcon size={12} />
                &nbsp;Exclusively Optimized for Windows PC
              </p>
            </div>

            {/* Social proof trust bar */}
            <div className="trust-bar">
              <span className="trust-stars">★★★★★</span>
              <span className="trust-text">Rated 5/5 by the Community</span>
              <span className="trust-sep">·</span>
              <span className="trust-text">Join Millions of Warriors</span>
            </div>
          </Fade>
        </section>

        {/* ══ TECHNICAL SPECS ROW ══════════════════════════════════════════ */}
        <TechSpecsRow />

        {/* ══ ZIG-ZAG 1 — "Ultimate Freedom" — IMAGE LEFT, TEXT RIGHT ════ */}
        <section className="zz-section" id="world">
          <div className="zz-row">
            <Fade className="zz-img-wrap">
              <div className="zz-img-frame">
                <img src={IMG_FREEDOM} alt="Ultimate Freedom — Where Winds Meet" loading="lazy" className="zz-img" />
                <div className="zz-img-badge">Ultimate Freedom</div>
              </div>
            </Fade>
            <Fade delay={120} className="zz-text">
              <Label text="Open World · Identity" />
              <h2 className="zz-h2">
                Ultimate Freedom.<br />
                <span className="gold-text">Your Story, Your Rules.</span>
              </h2>
              <GoldDivider />
              <p className="zz-body">
                In the fractured world of{" "}
                <span className="gold-accent">951 CE</span>, no class binds you. Pick up a sword
                and master twelve fighting styles. Set it down and tend to the wounded as a
                <span className="gold-accent"> healer</span>. Let your fingers speak through a
                <span className="gold-accent"> guqin</span> — using music as magic to calm beasts
                and unlock ancient lore. Design empires as an{" "}
                <span className="gold-accent">architect</span>, or brew rare elixirs as an
                <span className="gold-accent"> alchemist</span>.
              </p>
              <p className="zz-body mt-4">
                Every path is valid. Every choice reshapes the world around you.
                This is not a game about who you are told to be — it is about
                who you <em>choose</em> to become.
              </p>
              <div className="role-tags">
                {["⚔️ Warrior", "🩺 Healer", "🎵 Musician", "🏗️ Architect", "⚗️ Alchemist", "📜 Scholar"].map(r => (
                  <span key={r} className="role-tag">{r}</span>
                ))}
              </div>
            </Fade>
          </div>
        </section>

        {/* ══ ZIG-ZAG 2 — "Master Martial Arts" — TEXT LEFT, IMAGE RIGHT ═ */}
        <section className="zz-section zz-dark" id="combat">
          <div className="zz-row zz-row-reverse">
            <Fade className="zz-text">
              <Label text="Combat · Martial Arts" />
              <h2 className="zz-h2">
                Master the Art of<br />
                <span className="gold-text">Wuxia Combat.</span>
              </h2>
              <GoldDivider />
              <p className="zz-body">
                Align with ancient martial arts sects and forge a combat style entirely your own.
                Switch fluidly between <span className="gold-accent">sword, spear, and fist</span>{" "}
                mid-battle — each weapon a new language of power. Unlock devastating combo chains,
                parry with precision, and counter with lethal grace.
              </p>
              <p className="zz-body mt-4">
                The Wuxia movement system lets you <span className="gold-accent">run across
                rooftops</span>, glide on wind currents, and traverse treacherous terrain with
                breathtaking fluidity. Combat is never just fighting — it is an art form.
              </p>
              <div className="combat-chips">
                {["12+ Weapon Styles", "Sect Alignment System", "Fluid Combo Engine", "Aerial Combat", "Parry & Counter"].map(c => (
                  <span key={c} className="combat-chip">✦ {c}</span>
                ))}
              </div>
            </Fade>
            <Fade delay={120} className="zz-img-wrap">
              <div className="zz-img-frame">
                <img src={IMG_COMBAT} alt="Master Martial Arts — Where Winds Meet" loading="lazy" className="zz-img" />
                <div className="zz-img-badge">Wuxia Combat</div>
              </div>
            </Fade>
          </div>
        </section>

        {/* ══ MIDDLE VIDEO — Muted gameplay preview ═══════════════════════ */}
        <section className="mid-video-section">
          <div className="mid-video-top-fade" />
          <div className="mid-video-bot-fade" />
          <div className="mid-video-pill"><span>⏵</span> Gameplay Preview</div>
          <video autoPlay loop muted playsInline className="mid-video">
            <source src={MID_VIDEO} type="video/webm" />
          </video>
          <div className="mid-video-caption">
            <Fade>
              <p className="mid-video-caption-text">A Living, Breathing World Awaits.</p>
            </Fade>
          </div>
        </section>

        {/* ══ WORLD FEATURES ═══════════════════════════════════════════════ */}
        <section className="features-section">
          <div className="features-inner">
            <Fade className="text-center mb-14">
              <Label text="The World" />
              <h2 className="features-h2">
                An Epic Beyond <span className="gold-text">Imagination</span>
              </h2>
            </Fade>
            <div className="stats-row">
              {[
                { num: "150+", unit: "Hours",   desc: "Handcrafted story content across a living open world" },
                { num: "4",    unit: "Players", desc: "Seamless co-op — ride, build, and battle together" },
                { num: "951",  unit: "CE",      desc: "Meticulously recreated 10th-century China setting" },
                { num: "∞",    unit: "Legends", desc: "No two playthroughs are ever the same" },
              ].map((s, i) => (
                <Fade key={s.unit} delay={i * 80} className="stat-card">
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-unit">{s.unit}</div>
                  <div className="stat-desc">{s.desc}</div>
                </Fade>
              ))}
            </div>
            <div className="feat-cards-row">
              {[
                { icon: "📖", title: "150-Hour Epic Story",  color: "#c9a84c",
                  body: "Immerse yourself in a sweeping narrative full of political intrigue, hidden sects, and an ancient conspiracy that redefines 10th-century China." },
                { icon: "🤝", title: "Seamless Co-op",       color: "#c9a84c",
                  body: "Ride alongside companions in full online co-op. Share the open world, tackle dungeons, build together, and forge alliances — or rivalries." },
                { icon: "🏮", title: "Wanted System",        color: "#e8a84c",
                  body: "Commit crimes and imperial bounty hunters track you. Face justice — or engineer a daring jailbreak through bribery, allies, or sheer cunning." },
                { icon: "🏯", title: "Build Your Legacy",    color: "#c9a84c",
                  body: "Raise villages, fortresses, or grand estates with a powerful construction system. Your structures persist in the living world, shaping lives around you." },
              ].map((f, i) => (
                <Fade key={f.title} delay={i * 90} className="feat-card">
                  <div className="feat-icon">{f.icon}</div>
                  <h3 className="feat-title" style={{ color: f.color }}>{f.title}</h3>
                  <p className="feat-body">{f.body}</p>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ══ ZIG-ZAG 3 & 4 ═══════════════════════════════════════════════ */}
        <section className="zz-section">
          <div className="zz-row">
            <Fade className="zz-img-wrap">
              <div className="zz-img-frame">
                <img src={IMG_WORLD} alt="Explore the World" loading="lazy" className="zz-img" />
                <div className="zz-img-badge">Open World Exploration</div>
              </div>
            </Fade>
            <Fade delay={120} className="zz-text">
              <Label text="Exploration · Discovery" />
              <h2 className="zz-h2">Explore Every <span className="gold-text">Corner of China.</span></h2>
              <GoldDivider />
              <p className="zz-body">
                From snow-dusted mountain peaks to sun-soaked market towns, every region of the
                open world hides ancient secrets, hidden sects, and stories waiting to be uncovered.
                Seasons change, dynasties fall, and the world evolves around your choices.
              </p>
              <p className="zz-body mt-4">
                Harness the art of Wuxia movement —{" "}
                <span className="gold-accent">run across rooftops</span>, glide on wind currents,
                and traverse a meticulously recreated world full of wonder and danger.
              </p>
            </Fade>
          </div>
        </section>

        <section className="zz-section zz-dark">
          <div className="zz-row zz-row-reverse">
            <Fade className="zz-text">
              <Label text="Environment · Atmosphere" />
              <h2 className="zz-h2">A World Full of <span className="gold-text">Secrets.</span></h2>
              <GoldDivider />
              <p className="zz-body">
                You carry a mysterious <span className="gold-accent">jade pendant</span> etched
                with a forgotten oath. Your quest to uncover its truth will take you across
                snow-capped mountains, bustling river towns, and treacherous imperial courts.
              </p>
              <p className="zz-body mt-4">
                The jade pendant holds the answer. But can you handle the truth it reveals?
                Every path taken, every alliance forged, every enemy spared or slain — it all
                ripples through the living fabric of the world.
              </p>
            </Fade>
            <Fade delay={120} className="zz-img-wrap">
              <div className="zz-img-frame">
                <img src={IMG_ENV} alt="Environment — Where Winds Meet" loading="lazy" className="zz-img" />
                <div className="zz-img-badge">Ancient China Reimagined</div>
              </div>
            </Fade>
          </div>
        </section>

        {/* ══ TRUST / VOW SECTION ══════════════════════════════════════════ */}
        <section className="vow-section" id="vow">
          <div className="vow-inner">
            <Fade>
              <div className="vow-card">
                <div className="vow-icon-wrap">🛡️</div>
                <Label text="Our Vow to Players" />
                <h2 className="vow-h2">Our Vow: <span className="green-text">Fairness First.</span></h2>
                <div className="vow-divider" />
                <p className="vow-body">
                  <strong className="gold-accent">Where Winds Meet</strong> is{" "}
                  <span className="green-accent">Free-to-Play</span> — and we mean it as a gift,
                  not a trap. No pay-to-win. No loot boxes. No power walls.
                  Only your skill defines your journey.{" "}
                  <strong>Monetization is strictly cosmetic.</strong>
                </p>
                <div className="vow-pillars">
                  {[
                    { icon: "✅", title: "Cosmetic Items Only",  body: "All paid content is purely visual — outfits, mounts, and emotes." },
                    { icon: "🚫", title: "No Pay-to-Win",        body: "Stats, abilities, and progression are 100% earned through gameplay." },
                    { icon: "🎁", title: "Free Content Updates", body: "New regions, stories, and features released free for all players forever." },
                  ].map(v => (
                    <div key={v.title} className="vow-pillar">
                      <div className="vow-pillar-icon">{v.icon}</div>
                      <p className="vow-pillar-title">{v.title}</p>
                      <p className="vow-pillar-body">{v.body}</p>
                    </div>
                  ))}
                </div>
                <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-gold vow-cta">
                  <SteamIcon size={20} /> WISHLIST ON STEAM — It's Free
                </a>
              </div>
            </Fade>
          </div>
        </section>

        {/* ══ FINAL FULL-WIDTH IMAGE ════════════════════════════════════════ */}
        <div className="finale-block">
          <div className="finale-top-fade" />
          <img
            src={IMG_FREEDOM}
            alt="Where Winds Meet — Your Legend Awaits"
            loading="lazy"
            className="finale-img"
          />
          <div className="finale-overlay">
            <Fade>
              <p className="finale-eyebrow">Your Legend Awaits</p>
              <h2 className="finale-title">Begin Your Journey<br /><span className="gold-text">Where Winds Meet</span></h2>
              <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-gold finale-cta">
                <SteamIcon size={22} />
                <span className="finale-cta-text">
                  <span className="finale-cta-main">WISHLIST ON STEAM</span>
                  <span className="finale-cta-sub">PLAY IN 4K · FREE TO PLAY</span>
                </span>
              </a>
              <p className="finale-platform">Free to Play · Windows PC · Releasing Soon</p>
            </Fade>
          </div>
          <div className="finale-bot-fade" />
        </div>

        {/* ══ FOOTER ═══════════════════════════════════════════════════════ */}
        <footer className="site-footer">
          <div className="footer-inner">
            <p className="footer-logo">Where Winds Meet</p>
            <p className="footer-tag">Your legend is unwritten. The winds of fate are calling.</p>
            <div className="footer-links">
              <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-gold-outline footer-steam-btn">
                <SteamIcon size={14} /> Wishlist on Steam
              </a>
            </div>
            <p className="footer-copy">
              © 2025 Where Winds Meet. All rights reserved.
              Steam and the Steam logo are trademarks of Valve Corporation.
            </p>
          </div>
        </footer>

        {/* ══ STICKY WISHLIST BUTTON ════════════════════════════════════════ */}
        <div className="sticky-cta">
          <a
            href={STEAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold sticky-btn"
            aria-label="Wishlist on Steam"
          >
            <SteamIcon size={16} />
            <span>Wishlist on Steam</span>
          </a>
        </div>

      </div>
    </>
  );
}
