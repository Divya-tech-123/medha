import React, { useLayoutEffect, useRef } from 'react';
import { aboutData } from '../../data/schoolData';
import { gsap } from '../../utils/gsap';

const POSSIBILITY_WORDS = [
  { term: 'CURIOUS.', label: 'INQUIRY', posClass: 'why-possibility-word--tl', speed: -18 },
  { term: 'CONFIDENT.', label: 'VOICE', posClass: 'why-possibility-word--tr', speed: -26 },
  { term: 'CREATIVE.', label: 'EXPRESSION', posClass: 'why-possibility-word--ml', speed: 16 },
  { term: 'CAPABLE.', label: 'MASTERY', posClass: 'why-possibility-word--br', speed: -22 },
  { term: 'INSPIRED.', label: 'PURPOSE', posClass: 'why-possibility-word--bl', speed: 20 },
];

/**
 * StudentPossibilities
 * Signature editorial composition: a central student portrait surrounded by
 * expressive themes aligned with Medha's verified educational philosophy.
 */
const StudentPossibilities = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { desktop } = context.conditions;

        const portrait = el.querySelector('.why-possibilities-portrait');
        const words = el.querySelectorAll('.why-possibility-word');
        const lines = el.querySelectorAll('.why-connect-line');

        // Prepare SVG line dash lengths for progressive drawing
        lines.forEach((line) => {
          const length = line.getTotalLength ? line.getTotalLength() : 220;
          gsap.set(line, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top 72%',
            end: 'bottom 25%',
            toggleActions: 'play none none reverse',
          },
        });

        tl.fromTo(
          portrait,
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.05, ease: 'power3.out' }
        )
          .to(
            lines,
            {
              strokeDashoffset: 0,
              duration: 0.9,
              stagger: 0.1,
              ease: 'power2.out',
            },
            '-=0.55'
          )
          .fromTo(
            words,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
              ease: 'power3.out',
            },
            '-=0.65'
          );

        if (desktop) {
          words.forEach((wordEl, idx) => {
            const speed = POSSIBILITY_WORDS[idx]?.speed ?? 0;
            gsap.to(wordEl, {
              yPercent: speed,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            });
          });
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="why-possibilities" ref={containerRef}>
      <div className="container">
        <div className="why-possibilities-header">
          <span className="why-possibilities-kicker">One Child, Many Possibilities</span>
          <h3 className="why-possibilities-heading">
            Nurturing intellectual rigour, character, and creative curiosity in equal measure.
          </h3>
        </div>

        <div className="why-possibilities-canvas">
          {/* Fine architectural connecting lines (desktop) */}
          <svg
            className="why-possibilities-lines"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line className="why-connect-line" x1="210" y1="95" x2="395" y2="215" />
            <line className="why-connect-line" x1="780" y1="115" x2="605" y2="225" />
            <line className="why-connect-line" x1="185" y1="300" x2="360" y2="300" />
            <line className="why-connect-line" x1="790" y1="470" x2="605" y2="380" />
            <line className="why-connect-line" x1="250" y1="505" x2="405" y2="395" />
          </svg>

          {/* Central Student Portrait */}
          <div className="why-possibilities-portrait">
            <img
              src={aboutData.images.student}
              alt="Medha student engaged in learning"
              loading="lazy"
            />
          </div>

          {/* Surrounding Expressive Words */}
          <div className="why-possibilities-words-mobile">
            {POSSIBILITY_WORDS.map((item) => (
              <div
                key={item.term}
                className={`why-possibility-word ${item.posClass}`}
              >
                <span className="why-possibility-label">{item.label}</span>
                <span className="why-possibility-term">{item.term}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPossibilities;
