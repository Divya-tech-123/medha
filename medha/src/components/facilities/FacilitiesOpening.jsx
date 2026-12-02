import React, { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';
import { aboutData, facilitiesData } from '../../data/schoolData';

const HEADLINE_LINES = [
  'DESIGNED FOR',
  'DISCOVERY.',
  'BUILT FOR GROWTH.',
];

/**
 * FacilitiesOpening
 * Editorial architectural opening for Section 06 — Facilities & Infrastructure.
 * Sequence:
 * 1. Photograph enters through a vertical architectural reveal.
 * 2. Heading reveals line by line.
 * 3. Thin gold architectural guide line draws across the composition.
 * 4. Vertical caption appears after the photograph settles.
 */
const FacilitiesOpening = () => {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const photoFrame = root.querySelector('.fac-open-photo-frame');
      const photoImg = root.querySelector('.fac-open-photo-img');
      const lineInners = root.querySelectorAll('.fac-open-line-inner');
      const guideLine = root.querySelector('.fac-open-gold-guide');
      const verticalCaption = root.querySelector('.fac-open-vertical-caption');
      const metaItems = root.querySelectorAll('.fac-open-meta-reveal');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.querySelector('.fac-open-split'),
          start: 'top 78%',
          once: true,
        },
      });

      // 1. Vertical architectural image reveal + subtle scale settle
      tl.fromTo(
        photoFrame,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' }
      )
        .fromTo(
          photoImg,
          { scale: 1.08 },
          { scale: 1, duration: 1.25, ease: 'power2.out' },
          '<'
        )
        // 2. Heading reveals line by line
        .fromTo(
          lineInners,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.12,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        // Supporting label, paragraph, and section index
        .fromTo(
          metaItems,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.45'
        )
        // 3. Thin gold architectural guide line draws across the composition
        .fromTo(
          guideLine,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: 'power3.inOut' },
          '-=0.4'
        )
        // 4. Vertical caption appears after the photograph settles
        .fromTo(
          verticalCaption,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
          '-=0.25'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const openingPhoto =
    facilitiesData.items[0]?.image || aboutData.images.campus;

  return (
    <div ref={rootRef} className="fac-opening">
      {/* 1. Creative Direction Intro */}
      <div className="container fac-intro-band">
        <div className="fac-intro-eyebrow">
          <span className="fac-gold-rule-sm" aria-hidden="true" />
          <span>SPACES THAT INSPIRE</span>
        </div>
        <h2 className="fac-intro-headline">
          EVERY SPACE HAS A PURPOSE. EVERY SPACE CREATES POSSIBILITIES.
        </h2>
        <p className="fac-intro-subtitle">
          Thoughtfully designed spaces and resources create an environment where
          students can explore, discover and develop.
        </p>
      </div>

      {/* 2. Opening — The Architecture of Learning */}
      <div className="container fac-open-split">
        <div className="fac-open-left">
          <div className="fac-open-top">
            <span className="fac-open-label fac-open-meta-reveal">
              FACILITIES &amp; INFRASTRUCTURE
            </span>

            <h3 className="fac-open-headline">
              {HEADLINE_LINES.map((line) => (
                <span key={line} className="fac-open-line-mask">
                  <span className="fac-open-line-inner">{line}</span>
                </span>
              ))}
            </h3>

            <p className="fac-open-desc fac-open-meta-reveal">
              {facilitiesData.subtitle}
            </p>
          </div>

          <div className="fac-open-bottom">
            <div className="fac-open-gold-guide" aria-hidden="true" />
            <div className="fac-open-index-row fac-open-meta-reveal">
              <span className="fac-open-index">06 / THE MEDHA EXPERIENCE</span>
              <span className="fac-open-campus">NIZAMPET CAMPUS</span>
            </div>
          </div>
        </div>

        <div className="fac-open-right">
          <figure className="fac-open-figure">
            <div className="fac-open-photo-frame">
              <img
                src={openingPhoto}
                alt="Smart digitized classroom architecture at Medha International Schools"
                className="fac-open-photo-img"
                width="1400"
                height="933"
              />
            </div>
            <figcaption className="fac-open-vertical-caption">
              <span className="fac-caption-line" aria-hidden="true" />
              <span>SMART DIGITIZED CLASSROOM — NIZAMPET</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
};

export default FacilitiesOpening;
