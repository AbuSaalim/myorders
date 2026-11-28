"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX, PlayCircle, Play, Pause, ExternalLink } from "lucide-react";

const LandingVideoShowcase = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const iframeRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Helper to send commands to YouTube Iframe API via postMessage
  const postToPlayer = useCallback((command, args = []) => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    try {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: command,
          args: args,
        }),
        "*"
      );
    } catch (err) {
      // Ignore cross-origin postMessage safety errors
    }
  }, []);

  // Toggle Mute / Unmute
  const toggleSound = () => {
    if (isMuted) {
      postToPlayer("unMute");
      postToPlayer("setVolume", [100]);
      setIsMuted(false);
    } else {
      postToPlayer("mute");
      setIsMuted(true);
    }
  };

  // Toggle Play / Pause manually
  const togglePlay = () => {
    if (isPlaying) {
      postToPlayer("pauseVideo");
      setIsPlaying(false);
    } else {
      postToPlayer("playVideo");
      setIsPlaying(true);
    }
  };

  // 1. IntersectionObserver: Play when section enters viewport, pause when it leaves
  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersecting(true);
            setIsPlaying(true);
            // Autoplay the video (muted by default so browser policy allows it)
            postToPlayer("playVideo");
          } else {
            setIsIntersecting(false);
            setIsPlaying(false);
            postToPlayer("pauseVideo");
          }
        });
      },
      {
        threshold: 0.2, // Trigger when 20% of section is visible
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [postToPlayer]);

  // 2. Listen to YouTube postMessage events for seamless infinite looping
  useEffect(() => {
    const handleMessage = (e) => {
      try {
        if (typeof e.data !== "string") return;
        const data = JSON.parse(e.data);
        // YouTube PlayerState: -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering)
        if (data.event === "onStateChange") {
          if (data.info === 0) {
            // Video ended -> Loop immediately from start
            postToPlayer("seekTo", [0, true]);
            postToPlayer("playVideo");
          } else if (data.info === 1) {
            setIsPlaying(true);
          } else if (data.info === 2) {
            setIsPlaying(false);
          }
        }
      } catch (err) {
        // Message was not JSON from YouTube, safe to ignore
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [postToPlayer]);

  // 3. Smooth Scroll-Linked 3D Perspective & Scale Animation
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight || 800;
            // Calculate progress: 0 when just entering bottom, 1 when centered, >1 when scrolling past
            const totalDistance = windowHeight + rect.height;
            const currentPosition = windowHeight - rect.top;
            const rawProgress = currentPosition / totalDistance;
            // Clamped progress between 0 and 1
            const clamped = Math.max(0, Math.min(1, rawProgress));
            setScrollProgress(clamped);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial measurement

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute 3D tilt & scale based on scroll position (reaches 1.0 at center)
  // When scroll enters, progress is ~0.2-0.5, reaches peak at ~0.5-0.65
  const peakFactor = Math.sin(Math.min(1, Math.max(0, (scrollProgress - 0.1) / 0.8)) * Math.PI);
  const scale = 0.94 + peakFactor * 0.06; // from 0.94 up to 1.0
  const rotateX = (1 - peakFactor) * 5; // tilts slightly from 5deg down to 0deg
  const glowOpacity = 0.35 + peakFactor * 0.65; // glows stronger when centered

  return (
    <section ref={sectionRef} className="video-showcase-section">
      {/* Background Decorative Ambient Blobs */}
      <div
        className="ambient-glow glow-orange"
        style={{ opacity: glowOpacity * 0.4 }}
      />
      <div
        className="ambient-glow glow-blue"
        style={{ opacity: glowOpacity * 0.4 }}
      />

      <div className="container position-relative">
        {/* Section Header */}
        <div className="text-center showcase-header">
          <div className="badge-pill mb-3">
            <PlayCircle size={15} className="pulse-icon" />
            <span>SEE OUR DESIGNS IN ACTION</span>
          </div>

          <h2 className="showcase-title">
            Watch How We Turn Corporate Profiles Into{" "}
            <span className="highlight-color">High-Converting Assets</span>
          </h2>

          <p className="showcase-subtitle">
            Take a quick look inside our design process, meticulous typography,
            and compelling layouts that help brands build instant credibility.
          </p>
        </div>

        {/* 3D Scroll-Animated Device Mockup Frame */}
        <div
          ref={cardRef}
          className="video-perspective-wrapper"
          style={{
            transform: `perspective(1200px) rotateX(${rotateX}deg) scale(${scale})`,
            transition: "transform 0.15s cubic-bezier(0.2, 0.8, 0.4, 1)",
          }}
        >
          <div className="device-frame">
            {/* Top Mac-Style App Window Bar */}
            <div className="device-header">
              <div className="window-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="window-title">
                <span className="live-status-dot"></span>
                Company Profile Showcase • HD 1080p
              </div>
              <div className="window-actions">
                <a
                  href="https://www.youtube.com/watch?v=H-kPakhB7jw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yt-link-btn"
                  title="Open directly on YouTube"
                >
                  <span>YouTube</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Video Player 16:9 Container */}
            <div className="video-player-box">
              <iframe
                ref={iframeRef}
                src="https://www.youtube-nocookie.com/embed/H-kPakhB7jw?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=H-kPakhB7jw&playsinline=1&rel=0&controls=1&modestbranding=1&iv_load_policy=3"
                title="Company Profile Design Video Showcase"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="yt-iframe"
              />

              {/* Interactive Quick Floating Sound Toggle Pill */}
              <button
                type="button"
                onClick={toggleSound}
                className={`sound-toggle-pill ${isMuted ? "muted" : "unmuted"}`}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? (
                  <>
                    <VolumeX size={18} className="sound-icon pulse-sound" />
                    <span className="sound-text">Click to Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={18} className="sound-icon" />
                    <span className="sound-text">Sound On</span>
                  </>
                )}
              </button>

              {/* Live Playing State Indicator */}
              {/* <div className="playback-status-pill">
                <span className={`status-pulse ${isPlaying ? "active" : ""}`} />
                <span className="status-text">
                  {isPlaying ? "Autoplaying (Loop)" : "Paused"}
                </span>
              </div> */}
            </div>
          </div>
        </div>

        {/* Feature Highlights Bar Below Video */}
        <div className="showcase-highlights-row">
          <div className="highlight-item">
            <span className="highlight-icon">⚡</span>
            <div>
              <strong>Fast 24-48 Hr Turnaround</strong>
              <p>Quick delivery without compromising quality</p>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon">✍️</span>
            <div>
              <strong>100% Custom Content & Layout</strong>
              <p>Tailored specifically for your industry</p>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon">🏆</span>
            <div>
              <strong>15+ Years Branding Expertise</strong>
              <p>Trusted by 1,500+ businesses worldwide</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .video-showcase-section {
          background: linear-gradient(180deg, #f6f5ef 0%, #fbfaf6 40%, #ffffff 100%);
          padding: 70px 0 85px 0;
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(16, 18, 16, 0.08);
        }

        /* Ambient glowing background aura */
        .ambient-glow {
          position: absolute;
          width: 550px;
          height: 550px;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
          z-index: 0;
          transition: opacity 0.5s ease;
        }
        .glow-orange {
          background: radial-gradient(circle, rgba(245, 104, 61, 0.35) 0%, transparent 70%);
          top: 15%;
          right: 5%;
        }
        .glow-blue {
          background: radial-gradient(circle, rgba(0, 48, 97, 0.35) 0%, transparent 70%);
          bottom: 10%;
          left: 5%;
        }

        /* Header */
        .showcase-header {
          max-width: 820px;
          margin: 0 auto 40px auto;
          position: relative;
          z-index: 2;
        }

        .badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          border: 1px solid rgba(245, 104, 61, 0.3);
          color: #f5683d;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 7px 18px;
          border-radius: 50px;
          box-shadow: 0 4px 14px rgba(245, 104, 61, 0.12);
        }

        :global(.pulse-icon) {
          color: #f5683d;
          animation: gentlePulse 2.2s infinite ease-in-out;
        }

        @keyframes gentlePulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.18); opacity: 0.85; }
        }

        .showcase-title {
          font-size: 38px;
          font-weight: 700;
          color: #0b2238;
          line-height: 1.25;
          margin-bottom: 16px;
          font-family: var(--heading-font);
        }

        .highlight-color {
          color: #f5683d;
        }

        .showcase-subtitle {
          font-size: 17px;
          line-height: 1.6;
          color: #556270;
          margin: 0 auto;
          max-width: 680px;
        }

        /* 3D Perspective Wrapper */
        .video-perspective-wrapper {
          max-width: 1020px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
          transform-origin: center top;
          will-change: transform;
        }

        /* Device Mockup Frame */
        .device-frame {
          background: #0b2238;
          border-radius: 22px;
          padding: 0;
          overflow: hidden;
          box-shadow:
            0 25px 60px -15px rgba(11, 34, 56, 0.35),
            0 0 0 1px rgba(255, 255, 255, 0.1),
            0 0 40px rgba(245, 104, 61, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: box-shadow 0.4s ease, border-color 0.4s ease;
        }

        .device-frame:hover {
          box-shadow:
            0 32px 75px -12px rgba(11, 34, 56, 0.42),
            0 0 0 1.5px rgba(245, 104, 61, 0.35),
            0 0 60px rgba(245, 104, 61, 0.22);
        }

        /* Header Bar of Mac Window */
        .device-header {
          background: linear-gradient(90deg, #0e1e2f 0%, #16273a 100%);
          padding: 12px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .window-dots {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          display: inline-block;
        }
        .dot-red { background: #ff5f56; }
        .dot-yellow { background: #ffbd2e; }
        .dot-green { background: #27c93f; }

        .window-title {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 500;
          letter-spacing: 0.02em;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .live-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #27c93f;
          box-shadow: 0 0 8px #27c93f;
          animation: blink 2s infinite ease-in-out;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }

        .window-actions {
          display: flex;
          align-items: center;
        }

        .yt-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }
        .yt-link-btn:hover {
          background: #f5683d;
          color: #ffffff;
          transform: translateY(-1px);
        }

        /* Video 16:9 Box */
        .video-player-box {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          background: #000000;
          overflow: hidden;
        }

        .yt-iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }

        /* Floating Sound Toggle Pill */
        .sound-toggle-pill {
          position: absolute;
          bottom: 22px;
          right: 22px;
          z-index: 10;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        }

        .sound-toggle-pill.muted {
          background: rgba(245, 104, 61, 0.92);
          color: #ffffff;
        }
        .sound-toggle-pill.muted:hover {
          background: #f5683d;
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 12px 28px rgba(245, 104, 61, 0.5);
        }

        .sound-toggle-pill.unmuted {
          background: rgba(11, 34, 56, 0.88);
          color: #ffffff;
        }
        .sound-toggle-pill.unmuted:hover {
          background: #0b2238;
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
        }

        .pulse-sound {
          animation: soundShake 1.8s infinite;
        }

        @keyframes soundShake {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.18); }
        }

        /* Playback Status Pill in corner */
        .playback-status-pill {
          position: absolute;
          top: 18px;
          left: 18px;
          z-index: 10;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: 30px;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          font-size: 11px;
          font-weight: 500;
          pointer-events: none;
        }

        .status-pulse {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ffbd2e;
        }
        .status-pulse.active {
          background: #27c93f;
          box-shadow: 0 0 8px #27c93f;
        }

        /* Highlights Row Below Video */
        .showcase-highlights-row {
          max-width: 960px;
          margin: 45px auto 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          position: relative;
          z-index: 2;
        }

        .highlight-item {
          background: #ffffff;
          border-radius: 16px;
          padding: 20px 22px;
          display: flex;
          align-items: center;
          gap: 16px;
          border: 1px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.03);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .highlight-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(0, 48, 97, 0.09);
          border-color: rgba(245, 104, 61, 0.3);
        }

        .highlight-icon {
          font-size: 26px;
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(245, 104, 61, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .highlight-item strong {
          display: block;
          font-size: 15px;
          color: #0b2238;
          font-weight: 700;
          margin-bottom: 2px;
        }

        .highlight-item p {
          font-size: 13px;
          color: #637381;
          margin: 0;
          line-height: 1.4;
        }

        /* Mobile & Tablet Responsive */
        @media (max-width: 991px) {
          .video-showcase-section {
            padding: 55px 0 65px 0;
          }
          .showcase-title {
            font-size: 30px;
          }
          .showcase-subtitle {
            font-size: 15px;
          }
          .showcase-highlights-row {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
            margin-top: 35px;
          }
        }

        @media (max-width: 767px) {
          .showcase-highlights-row {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .highlight-item {
            padding: 16px 18px;
          }
          .sound-toggle-pill {
            bottom: 14px;
            right: 14px;
            padding: 8px 14px;
            font-size: 12px;
          }
          .playback-status-pill {
            top: 12px;
            left: 12px;
            font-size: 10px;
            padding: 4px 10px;
          }
          .window-title {
            font-size: 11px;
          }
          .yt-link-btn {
            font-size: 11px;
            padding: 3px 9px;
          }
        }

        @media (max-width: 576px) {
          .video-showcase-section {
            padding: 42px 0 50px 0;
          }
          .showcase-title {
            font-size: 24px;
          }
          .badge-pill {
            font-size: 11px;
            padding: 6px 14px;
          }
          .device-frame {
            border-radius: 16px;
          }
          .device-header {
            padding: 10px 14px;
          }
        }
      `}</style>
    </section>
  );
};

export default LandingVideoShowcase;
