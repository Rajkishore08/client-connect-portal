import { useEffect, useRef, useState } from "react";

interface DarkHeroVideoBackgroundProps {
  className?: string;
  overlayOpacity?: string;
}

export function DarkHeroVideoBackground({
  className = "",
  overlayOpacity = "from-black/60 via-black/20 to-[#000000]",
}: DarkHeroVideoBackgroundProps) {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const [activeVideo, setActiveVideo] = useState<"A" | "B">("A");

  useEffect(() => {
    const vA = videoARef.current;
    const vB = videoBRef.current;
    if (!vA || !vB) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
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
    <div
      className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0 ${className}`}
      aria-hidden="true"
    >
      <style>{`
        .ows-bg-wrap {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: max(100vw, calc(100dvh * 1.6));
          height: max(62.5vw, 100dvh);
          background-color: #000;
        }
        @supports not (height: 100dvh) {
          .ows-bg-wrap {
            width: max(100vw, calc(100vh * 1.6));
            height: max(62.5vw, 100vh);
          }
        }
        .ows-sync-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 51% 8%;
          display: block;
          background-color: #000;
          opacity: 0;
          transition: opacity .9s linear;
        }
        .ows-sync-video.is-active {
          opacity: 1;
        }
      `}</style>

      {/* Video Bleed Box */}
      <div className="ows-bg-wrap">
        <video
          ref={videoARef}
          className={`ows-sync-video ${activeVideo === "A" ? "is-active" : ""}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4"
            type="video/mp4"
          />
        </video>

        <video
          ref={videoBRef}
          className={`ows-sync-video ${activeVideo === "B" ? "is-active" : ""}`}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Atmospheric Vignette & Contrast Preserving Gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${overlayOpacity} pointer-events-none`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.85)_85%)] pointer-events-none" />
    </div>
  );
}

