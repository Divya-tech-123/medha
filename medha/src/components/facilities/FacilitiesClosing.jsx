import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';
import { aboutData } from '../../data/schoolData';

/**
 * FacilitiesClosing — Experience The Spaces
 * Architectural closing band with authentic campus photography and
 * direct navigation to the existing Campus Visit (#book-visit) and Admissions (#admissions) flows.
 */
const FacilitiesClosing = ({ onOpenEnquiry }) => {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const frame = root.querySelector('.fac-closing-photo-frame');
      const img = root.querySelector('.fac-closing-img');
      const rule = root.querySelector('.fac-closing-gold-rule');
      const content = root.querySelector('.fac-closing-content');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });

      tl.fromTo(
        frame,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut' }
      )
        .fromTo(
          img,
          { scale: 1.08 },
          { scale: 1, duration: 1.2, ease: 'power2.out' },
          '<'
        )
        .fromTo(
          rule,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power3.inOut' },
          '-=0.55'
        )
        .fromTo(
          content,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          '-=0.4'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleBookVisit = (e) => {
    const target = document.getElementById('book-visit');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onOpenEnquiry) {
      e.preventDefault();
      onOpenEnquiry();
    }
  };

  const handleExploreAdmissions = (e) => {
    const target = document.getElementById('admissions');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={rootRef} className="fac-closing">
      <div className="container">
        <div className="fac-closing-grid">
          <div className="fac-closing-media">
            <div className="fac-closing-photo-frame">
              <img
                src={aboutData.images.campus}
                alt="Medha International Schools Nizampet campus architecture"
                className="fac-closing-img"
                loading="lazy"
                width="1200"
                height="800"
              />
            </div>
          </div>

          <div className="fac-closing-content">
            <div className="fac-closing-gold-rule" aria-hidden="true" />
            <span className="fac-closing-kicker">EXPERIENCE THE SPACES</span>
            <h3 className="fac-closing-headline">
              SEE THE SPACES WHERE POSSIBILITIES TAKE SHAPE.
            </h3>
            <p className="fac-closing-desc">
              Discover the learning environment at Medha and experience it in
              person.
            </p>

            <div className="fac-closing-actions">
              <a
                href="#book-visit"
                onClick={handleBookVisit}
                className="btn btn-gold fac-cta-primary"
              >
                <span>BOOK A CAMPUS VISIT</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a
                href="#admissions"
                onClick={handleExploreAdmissions}
                className="btn btn-outline-light fac-cta-secondary"
              >
                <span>EXPLORE ADMISSIONS</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilitiesClosing;
