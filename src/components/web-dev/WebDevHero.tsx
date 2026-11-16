import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, ArrowRight, Code2, Terminal } from "lucide-react";

export function WebDevHero() {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const [activeVideo, setActiveVideo] = useState<"A" | "B">("A");
  const [animState, setAnimState] = useState<"idle" | "go" | "done">("idle");

  useEffect(() => {
    // Check reduced motion preference
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAnimState("done");
      return;
    }

    // Arm entrance animation after fonts ready or 150ms
    const timer = setTimeout(() => {
      setAnimState("go");
    }, 150);

    const cleanupTimer = setTimeout(() => {
      setAnimState("done");
    }, 2800);

    return () => {
      clearTimeout(timer);
      clearTimeout(cleanupTimer);
    };
  }, []);

  useEffect(() => {
    const vA = videoARef.current;
    const vB = videoBRef.current;
    if (!vA || !vB) return;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      vA.removeAttribute("autoplay");
      vA.pause();
      vB.pause();
      try {
        vA.currentTime = 0;
        vB.currentTime = 0;
      } catch (e) {}
      return;
    }

    const FADE = 0.9;
    let cur = vA;
    let nxt = vB;
    let swapping = false;

    const playVideo = (v: HTMLVideoElement) => {
      try {
        const p = v.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      } catch (e) {}
    };

    playVideo(vA);

    const tick = () => {
      if (swapping || !cur.duration) return;
      if (cur.duration - cur.currentTime > FADE) return;

      swapping = true;
      const out = cur;
      nxt.currentTime = 0;
      playVideo(nxt);

      if (nxt === vA) {
        setActiveVideo("A");
      } else {
        setActiveVideo("B");
      }

      cur = nxt;
      nxt = out;

      setTimeout(() => {
        out.pause();
        try {
          out.currentTime = 0;
        } catch (e) {}
        swapping = false;
      }, FADE * 1000 + 100);
    };

    vA.addEventListener("timeupdate", tick);
    vB.addEventListener("timeupdate", tick);

    return () => {
      vA.removeEventListener("timeupdate", tick);
      vB.removeEventListener("timeupdate", tick);
    };
  }, []);

  return (
    <section className="ows-software-hero relative w-full min-h-[100dvh] overflow-hidden bg-black text-white select-none flex items-center justify-center pt-24 pb-16">
      <style>{`
        .ows-software-hero {
          --u: min(calc(100vw / 1280), calc(100dvh / 820));
          --ink: #ffffff;
          --ink-muted: #e2e8f0;
          --panel: #181818;
          --white-btn: #fdfdfd;
          --btn-ink: #050505;
          --glass-fill: rgba(0, 0, 0, .75);
          --glass-line: rgba(255, 255, 255, .14);
          --e-reveal: cubic-bezier(.16, 1, .3, 1);
          --e-soft: cubic-bezier(.25, .8, .3, 1);
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        @supports not (height: 100dvh) {
          .ows-software-hero {
            --u: min(calc(100vw / 1280), calc(100vh / 820));
            min-height: 100vh;
          }
        }

        .ows-bg {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: max(100vw, calc(100dvh * 1.6));
          height: max(62.5vw, 100dvh);
          background-color: #000;
          pointer-events: none;
        }
        @supports not (height: 100dvh) {
          .ows-bg {
            width: max(100vw, calc(100vh * 1.6));
            height: max(62.5vw, 100vh);
          }
        }

        .ows-bg-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 51% 8%;
          display: block;
          background-color: #000;
          pointer-events: none;
          opacity: 0;
          transition: opacity .9s linear;
        }
        .ows-bg-video.is-active {
          opacity: 1;
        }

        /* Ambient subtle vignettes */
        .ows-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 30%, rgba(13, 10, 35, 0.45) 0%, rgba(0,0,0,0.85) 85%);
          pointer-events: none;
        }

        .ows-content-wrap {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .ows-h1 {
          margin: 0;
          font-weight: 800;
          font-size: clamp(34px, 5.2vw, 68px);
          line-height: 1.08;
          letter-spacing: -0.03em;
          color: var(--ink);
        }

        .ows-sub {
          margin: 22px auto 0;
          font-weight: 300;
          font-size: clamp(15px, 1.4vw, 19px);
          line-height: 1.65;
          letter-spacing: -0.01em;
          color: #e2e8f0;
          max-width: 820px;
        }

        .ows-ctas {
          margin-top: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ows-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          height: 48px;
          padding: 0 28px;
          border-radius: 9999px;
          background: #ffffff;
          color: #050505;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: -0.01em;
          gap: 8px;
          box-shadow: 0 10px 25px -5px rgba(255, 255, 255, 0.25);
          transition: transform .18s ease, background .18s ease, box-shadow .18s ease;
        }
        .ows-btn-primary:hover {
          background: #f1f5f9;
          transform: translateY(-2px);
          box-shadow: 0 14px 30px -4px rgba(255, 255, 255, 0.35);
        }

        .ows-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          height: 48px;
          padding: 0 26px;
          border-radius: 9999px;
          background: rgba(15, 15, 20, 0.65);
          color: #f1f5f9;
          border: 1px solid rgba(255, 255, 255, 0.16);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: -0.01em;
          gap: 8px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: background .18s ease, border-color .18s ease, transform .18s ease;
        }
        .ows-btn-ghost:hover {
          background: rgba(255, 255, 255, 0.10);
          border-color: rgba(255, 255, 255, 0.30);
          transform: translateY(-2px);
        }

        .ows-ticker {
          margin-top: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          width: 100%;
          max-width: 860px;
        }

        /* Entrance Animations */
        @keyframes owsRise {
          from {
            opacity: 0;
            transform: translateY(24px);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        .ows-anim-go .ows-anim-1 {
          animation: owsRise .9s var(--e-reveal) .15s both;
        }
        .ows-anim-go .ows-anim-2 {
          animation: owsRise .95s var(--e-reveal) .32s both;
        }
        .ows-anim-go .ows-anim-3 {
          animation: owsRise .9s var(--e-reveal) .52s both;
        }
        .ows-anim-go .ows-anim-4 {
          animation: owsRise .85s var(--e-reveal) .72s both;
        }
        .ows-anim-go .ows-anim-5 {
          animation: owsRise .85s var(--e-reveal) .90s both;
        }
      `}</style>

      {/* Looping Dot-Matrix Earth Video Background with Seamless Dual Cross-Fade */}
      <div
        className="ows-bg"
        role="img"
        aria-label="Stylised globe of Earth rendered as a purple dot matrix against a starfield, slowly rotating"
      >
        <video
          ref={videoARef}
          id="bgVideoA"
          className={`ows-bg-video ${activeVideo === "A" ? "is-active" : ""}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4"
            type="video/mp4"
          />
        </video>

        <video
          ref={videoBRef}
          id="bgVideoB"
          className={`ows-bg-video ${activeVideo === "B" ? "is-active" : ""}`}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Radial overlay to preserve contrast */}
      <div className="ows-overlay" />

      {/* Hero Content Container */}
      <div className={`ows-content-wrap ${animState === "go" ? "ows-anim-go" : ""}`}>
        {/* Eyebrow Badge */}
        <div className="ows-anim-1 mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-400/30 backdrop-blur-xl shadow-lg shadow-purple-950/40 text-xs">
          <span className="font-extrabold tracking-wide uppercase text-purple-300">
            ONE WORLD SOFTWARE • ENGINEERING &amp; AI
          </span>
          <span className="text-purple-400/40">|</span>
          <span className="text-slate-300 font-mono text-[11px] flex items-center gap-1">
            <span className="text-purple-400 font-bold">&lt;/&gt;</span> Chicago Engineering Desk
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="ows-h1 ows-anim-2">
          Enterprise Custom Software
          <br className="hidden sm:inline" />
          {" "}&amp; Intelligent AI Systems.
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Built for Scale. Engineered for Performance.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="ows-sub ows-anim-3">
          From modern full-stack web applications and scalable SaaS platforms to autonomous agentic AI workflows, our Chicago engineers deliver clean, secure, and production-grade software tailored to your business goals.
        </p>

        {/* Action Buttons */}
        <div className="ows-ctas ows-anim-4">
          <a href="#intake-form" className="ows-btn-primary cursor-pointer">
            <span>Book Architecture Scoping Call</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a href="#offerings" className="ows-btn-ghost cursor-pointer">
            <span>Explore Capabilities</span>
            <ChevronDown className="h-4 w-4 text-purple-300" />
          </a>
        </div>

        {/* Trust & Standards Ticker */}
        <div className="ows-ticker ows-anim-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>100% Client-Owned Code &amp; IP</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Strict NDA &amp; Security Standards</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Type-Safe Modern Architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
}
