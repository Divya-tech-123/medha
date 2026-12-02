import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

const CinematicMoment = () => {
  const wrapperRef = useRef(null);
  const mediaRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const container = wrapperRef.current;
    if (!container || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { scale: 1.07 },
        {
          scale: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="cl-cinematic-section">
      <div className="cl-cinematic-frame">
        <div ref={mediaRef} className="cl-cinematic-media">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80"
            alt="Students focused and smiling together during an interactive class at Medha"
            className="cl-cinematic-img"
            loading="lazy"
            width="1600"
            height="900"
          />
        </div>
        <div className="cl-cinematic-scrim" aria-hidden="true" />

        <div ref={textRef} className="cl-cinematic-overlay container">
          <span className="cl-cinematic-kicker">FEEL THE ENERGY</span>
          <h3 className="cl-cinematic-headline">
            THIS IS WHAT GROWING UP LOOKS LIKE.
          </h3>
          <p className="cl-cinematic-note">
            Real classrooms, real friendships, and the quiet confidence built day by day.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CinematicMoment;
