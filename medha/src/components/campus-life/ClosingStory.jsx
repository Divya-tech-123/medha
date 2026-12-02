import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

const ClosingStory = () => {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const lineRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 78%',
          once: true,
        },
      });

      tl.fromTo(
        photoRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
        }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          copyRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          '-=0.45'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="cl-closing-section">
      <div className="container">
        <div className="cl-closing-grid">
          <figure className="cl-closing-figure">
            <div ref={photoRef} className="cl-closing-media">
              <img
                src="https://images.unsplash.com/photo-1587691592099-24045742c181?auto=format&fit=crop&w=1200&q=80"
                alt="Young Medha students sharing a joyful moment during early years learning"
                className="cl-closing-img"
                loading="lazy"
                width="1200"
                height="900"
              />
            </div>
            <figcaption className="cl-closing-caption">
              A MOMENT TO REMEMBER
            </figcaption>
          </figure>

          <div className="cl-closing-connector" aria-hidden="true">
            <span ref={lineRef} className="cl-closing-gold-line" />
          </div>

          <div ref={copyRef} className="cl-closing-copy">
            <h3 className="cl-closing-headline">
              EVERY DAY BRINGS A NEW STORY.
            </h3>
            <p className="cl-closing-supporting">
              And every story becomes part of a journey that lasts a lifetime.
            </p>
            <a href="#facilities" className="cl-closing-cta">
              <span>EXPLORE MEDHA</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClosingStory;
