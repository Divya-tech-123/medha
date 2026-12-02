import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { aboutData } from '../../data/schoolData';
import { gsap } from '../../utils/gsap';

/**
 * ClosingStatement
 * Transitions from warm ivory (#F8F6F0) to deep navy (#142B45) with a
 * horizontal statement mask, gold rule draw, and CTA to Academics.
 */
const ClosingStatement = () => {
  const closingRef = useRef(null);

  useLayoutEffect(() => {
    const el = closingRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const statementEl = el.querySelector('.why-closing-statement');
      const ruleEl = el.querySelector('.why-closing-rule');
      const descEl = el.querySelector('.why-closing-desc');
      const ctaEl = el.querySelector('.why-closing-cta');

      // Background light blue-grey -> deep navy transition
      gsap.fromTo(
        el,
        { backgroundColor: '#F5F8FC' },
        {
          backgroundColor: '#102A56',
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.6,
          },
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        statementEl,
        { clipPath: 'inset(0 100% 0 0%)' },
        { clipPath: 'inset(0 0% 0 0%)', duration: 1.05, ease: 'power3.out' }
      )
        .fromTo(
          ruleEl,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.45'
        )
        .fromTo(
          descEl,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          ctaEl,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.35'
        );
    });

    return () => mm.revert();
  }, []);

  const handleNavigateAcademics = () => {
    const target = document.getElementById('academics');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="why-closing" ref={closingRef}>
      <div className="container">
        <div className="why-closing-inner">
          <span className="why-closing-eyebrow">The Medha Difference</span>

          <h3 className="why-closing-statement">
            THE GREATEST POSSIBILITIES BEGIN WITH THE{' '}
            <span className="text-gold-italic">RIGHT OPPORTUNITIES.</span>
          </h3>

          <div className="why-closing-rule" aria-hidden="true" />

          <p className="why-closing-desc">{aboutData.philosophy}</p>

          <button
            type="button"
            className="why-closing-cta"
            onClick={handleNavigateAcademics}
          >
            <span>Explore Our Academic Journey</span>
            <span className="why-closing-cta-arrow" aria-hidden="true">
              <ArrowRight size={17} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClosingStatement;
