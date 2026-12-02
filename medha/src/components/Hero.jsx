import React, { useEffect, useRef } from 'react';
import { heroData } from '../data/schoolData';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/gsap';
import '../styles/Hero.css';

const STORY_BEATS = [
  {
    id: 'beat-1',
    kicker: '01 · Medha International Schools',
    line: 'Where Curiosity Takes Flight.'
  },
  {
    id: 'beat-2',
    kicker: '02 · 15:1 Mentorship',
    line: 'Educators Who Know Every Child.'
  },
  {
    id: 'beat-3',
    kicker: '03 · CBSE & Experiential Learning',
    line: 'Spaces Built for Discovery.'
  },
  {
    id: 'beat-4',
    kicker: '04 · Admissions 2026–27',
    line: 'Shaping Bright Minds. Building Brighter Futures.'
  }
];

const Hero = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const beatRefs = useRef([]);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    // Ensure the video never plays on its own
    video.pause();

    if (prefersReducedMotion()) {
      // Show only the final statement cleanly for reduced-motion users
      beatRefs.current.forEach((el, idx) => {
        if (!el) return;
        const isLast = idx === STORY_BEATS.length - 1;
        el.style.opacity = isLast ? '1' : '0';
        el.style.transform = 'none';
      });
      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = '0';
      }
      return;
    }

    let ctx;
    let lastSeekTime = -1;

    const setupScrollStory = () => {
      if (ctx) ctx.revert();

      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      const minStart = duration > 1 ? 0.4 : 0;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=320%',
            pin: true,
            pinSpacing: true,
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!duration) return;
              const targetTime = Math.min(
                minStart + self.progress * Math.max(duration - minStart - 0.04, 0),
                Math.max(duration - 0.04, 0)
              );
              // Avoid redundant decoder seeks on sub-frame deltas; use exact currentTime (not fastSeek) to preserve frame sharpness
              if (Math.abs(targetTime - lastSeekTime) >= 0.015) {
                lastSeekTime = targetTime;
                video.currentTime = targetTime;
              }
            }
          }
        });

        // Fade out initial scroll cue right as scrolling starts
        if (scrollCueRef.current) {
          tl.to(
            scrollCueRef.current,
            { opacity: 0, y: -10, duration: 0.08, ease: 'power1.out' },
            0
          );
        }

        // Sequenced, non-overlapping text beats synchronized across 0..1 timeline
        const totalBeats = STORY_BEATS.length;
        const slot = 1 / totalBeats;

        beatRefs.current.forEach((el, idx) => {
          if (!el) return;
          const start = idx * slot;
          const fadeInDur = slot * 0.24;
          const holdDur = slot * 0.46;
          const fadeOutDur = slot * 0.22;
          const isLast = idx === totalBeats - 1;

          // Ensure clean initial state
          gsap.set(el, { opacity: 0, y: 24 });

          // Fade in + subtle upward movement
          tl.to(
            el,
            {
              opacity: 1,
              y: 0,
              duration: fadeInDur,
              ease: 'power2.out'
            },
            start + 0.01
          );

          // Hold briefly while video moment plays, then fade out naturally before next beat
          if (!isLast) {
            tl.to(
              el,
              {
                opacity: 0,
                y: -16,
                duration: fadeOutDur,
                ease: 'power2.in'
              },
              start + fadeInDur + holdDur
            );
          } else {
            // Keep final statement steady through the end before unpinning
            tl.to(el, { opacity: 1, duration: slot * 0.3 }, start + fadeInDur + holdDur);
          }
        });
      }, sectionRef);

      ScrollTrigger.refresh();
    };

    const handleLoadedMetadata = () => {
      video.pause();
      video.currentTime = video.duration > 1 ? 0.4 : 0;
      // Never stretch or upscale the video beyond its native resolution
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        video.style.maxWidth = `${video.videoWidth}px`;
        video.style.maxHeight = `${video.videoHeight}px`;
      }
      setupScrollStory();
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true });
      // Fallback setup if metadata is delayed
      setupScrollStory();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section className="hero-section" id="hero" ref={sectionRef}>
      <div className="hero-video-stage">
        <video
          ref={videoRef}
          className="hero-video"
          muted
          playsInline
          preload="auto"
        >
          <source src={heroData.videoUrl} type="video/mp4" />
        </video>
        <div className="hero-contrast-scrim" aria-hidden="true" />
      </div>

      {/* Synchronized Minimal Storytelling Beats */}
      <div className="container hero-story-layer">
        <div className="hero-beats-anchor">
          {STORY_BEATS.map((beat, idx) => (
            <div
              key={beat.id}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              className="hero-beat-block"
            >
              <span className="hero-beat-kicker">{beat.kicker}</span>
              <h1 className="hero-beat-heading">{beat.line}</h1>
            </div>
          ))}
        </div>

        <div className="hero-scroll-hint" ref={scrollCueRef}>
          <span className="hero-scroll-line" aria-hidden="true" />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
