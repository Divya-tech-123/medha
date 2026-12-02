import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

const AchievementsHero = ({ data }) => {
  const heroRef = useRef(null);
  const bgLayerRef = useRef(null);
  const labelRef = useRef(null);
  const titleLinesRef = useRef([]);
  const descRef = useRef(null);
  const goldLineRef = useRef(null);
  const photoFrameRef = useRef(null);
  const photoImgRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const container = heroRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      gsap.set(
        [
          bgLayerRef.current,
          labelRef.current,
          ...titleLinesRef.current,
          descRef.current,
          goldLineRef.current,
          photoFrameRef.current,
          photoImgRef.current,
          captionRef.current,
        ].filter(Boolean),
        { clearProps: 'all', opacity: 1, clipPath: 'none', transform: 'none' }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 78%',
          once: true,
        },
      });

      // 1. Navy background reveals smoothly
      tl.fromTo(
        bgLayerRef.current,
        { opacity: 0.35 },
        { opacity: 1, duration: 0.9, ease: 'power2.out' }
      );

      // Eyebrow label
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        0.12
      );

      // 2. Headline appears through a staggered text mask
      tl.fromTo(
        titleLinesRef.current.filter(Boolean),
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power4.out',
        },
        0.2
      );

      // Supporting description
      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
        0.52
      );

      // 3. Photograph expands from a narrow architectural crop
      tl.fromTo(
        photoFrameRef.current,
        { clipPath: 'inset(12% 24% 12% 24%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.25,
          ease: 'power3.inOut',
        },
        0.25
      );

      tl.fromTo(
        photoImgRef.current,
        { scale: 1.1 },
        { scale: 1, duration: 1.4, ease: 'power3.out' },
        0.25
      );

      // 4. Gold line draws into position
      tl.fromTo(
        goldLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: 'power3.inOut',
          transformOrigin: 'left center',
        },
        0.72
      );

      // 5. Caption appears subtly
      tl.fromTo(
        captionRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
        0.95
      );
    }, container);

    return () => ctx.revert();
  }, []);

  const { label, titleLines, supportingText, hero } = data;

  return (
    <div className="ach-hero" ref={heroRef}>
      <div className="ach-hero-bg-layer" ref={bgLayerRef} aria-hidden="true" />

      <div className="container ach-hero-grid">
        {/* Left Side: Editorial Typography */}
        <div className="ach-hero-content">
          <span className="ach-eyebrow" ref={labelRef}>
            {label}
          </span>

          <h2 className="ach-hero-title">
            {titleLines.map((line, index) => (
              <span className="ach-title-mask" key={line}>
                <span
                  className="ach-title-line"
                  ref={(el) => {
                    titleLinesRef.current[index] = el;
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <p className="ach-hero-desc" ref={descRef}>
            {supportingText}
          </p>

          <div className="ach-hero-rule-wrap">
            <span className="ach-hero-gold-line" ref={goldLineRef} aria-hidden="true" />
          </div>
        </div>

        {/* Right Side: Architectural Photograph & Verified Caption */}
        <div className="ach-hero-media">
          <div className="ach-hero-frame-outer">
            <div className="ach-hero-photo-frame" ref={photoFrameRef}>
              <img
                ref={photoImgRef}
                src={hero.image}
                alt={hero.alt}
                className="ach-hero-img"
                width={1600}
                height={1100}
                decoding="async"
              />
              <div className="ach-hero-scrim" aria-hidden="true" />
            </div>
          </div>

          <figcaption className="ach-hero-caption" ref={captionRef}>
            <span className="ach-caption-kicker">{hero.year}</span>
            <span className="ach-caption-title">{hero.title}</span>
            <span className="ach-caption-meta">
              {hero.recognition} — {hero.event}
              {hero.recipient ? ` • ${hero.recipient}` : ''}
            </span>
          </figcaption>
        </div>
      </div>
    </div>
  );
};

export default AchievementsHero;
