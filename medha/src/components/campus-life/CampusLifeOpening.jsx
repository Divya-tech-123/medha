import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../utils/gsap';

const KEYWORDS = ['LEARN.', 'PLAY.', 'CREATE.', 'CONNECT.'];

const CampusLifeOpening = () => {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const labelRef = useRef(null);
  const headlineLinesRef = useRef([]);
  const keywordRefs = useRef([]);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      gsap.set(frameRef.current, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 76%',
          once: true,
        },
      });

      // Step 1-2: Reveal the photograph from an ivory canvas through an irregular horizontal mask
      tl.fromTo(
        frameRef.current,
        {
          clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
        },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 96% 100%, 0% 100%)',
          duration: 1.15,
          ease: 'power3.inOut',
        }
      )
        .to(
          frameRef.current,
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.25'
        )
        // Step 3: Staggered headline reveal
        .fromTo(
          labelRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          headlineLinesRef.current.filter(Boolean),
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
          },
          '-=0.35'
        )
        // Step 4: Reveal small keywords individually
        .fromTo(
          keywordRefs.current.filter(Boolean),
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '-=0.35'
        );
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <div ref={sectionRef} className="cl-opening-wrapper">
      {/* 1. Creative Concept Intro — Life Between The Lessons */}
      <div className="container cl-concept-header">
        <div className="cl-concept-eyebrow">
          <span className="cl-editorial-rule" aria-hidden="true" />
          <span>LIFE BETWEEN THE LESSONS</span>
        </div>
        <h2 className="cl-concept-headline">
          THE BEST MEMORIES HAPPEN ALONG THE WAY.
        </h2>
        <p className="cl-concept-subtitle">
          From everyday discoveries to unforgettable celebrations, every moment adds
          something special to a child&apos;s school journey.
        </p>
      </div>

      {/* 2. Opening — A Day at Medha (Asymmetric 80% Canvas) */}
      <div className="cl-day-canvas">
        <div ref={frameRef} className="cl-day-media-frame">
          <img
            src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1600&q=80"
            alt="Students engaged together in an everyday classroom learning activity at Medha"
            className="cl-day-img"
            width="1600"
            height="1000"
          />
          <div className="cl-day-scrim" aria-hidden="true" />

          <div className="cl-day-overlay-content">
            <span ref={labelRef} className="cl-day-label">
              LIFE AT MEDHA
            </span>

            <h3 className="cl-day-headline">
              <span
                ref={(el) => {
                  headlineLinesRef.current[0] = el;
                }}
                className="cl-day-headline-line"
              >
                MORE THAN CLASSES.
              </span>
              <span
                ref={(el) => {
                  headlineLinesRef.current[1] = el;
                }}
                className="cl-day-headline-line"
              >
                A WORLD OF EXPERIENCES.
              </span>
            </h3>

            <p className="cl-day-keywords" aria-label="Learn. Play. Create. Connect.">
              {KEYWORDS.map((word, idx) => (
                <span
                  key={word}
                  ref={(el) => {
                    keywordRefs.current[idx] = el;
                  }}
                  className="cl-day-keyword"
                >
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampusLifeOpening;
