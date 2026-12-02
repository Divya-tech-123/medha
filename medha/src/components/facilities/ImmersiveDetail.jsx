import React, { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';
import { facilitiesData } from '../../data/schoolData';

/**
 * ImmersiveDetail — A Closer Look
 * Three distinct architectural compositions using verified Medha facility photographs:
 * 1. The Learning Environment (Wide 16:9 classroom)
 * 2. Resources & Exploration (Vertical 3:4 laboratory / resource frame with overlapping editorial block)
 * 3. Spaces for Activity (Panoramic 21:9 sports & activity space)
 */
const ImmersiveDetail = () => {
  const rootRef = useRef(null);

  const classroom = facilitiesData.items.find((f) => f.id === 'classrooms') || facilitiesData.items[0];
  const labOrLibrary = facilitiesData.items.find((f) => f.id === 'labs') || facilitiesData.items[1];
  const sports = facilitiesData.items.find((f) => f.id === 'sports') || facilitiesData.items[3];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const plates = root.querySelectorAll('.fac-detail-plate');

      plates.forEach((plate) => {
        const frame = plate.querySelector('.fac-detail-frame');
        const img = plate.querySelector('.fac-detail-img');
        const rule = plate.querySelector('.fac-detail-gold-rule');
        const meta = plate.querySelector('.fac-detail-meta');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: plate,
            start: 'top 78%',
            once: true,
          },
        });

        if (frame) {
          tl.fromTo(
            frame,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut' }
          );
        }

        if (img) {
          tl.fromTo(
            img,
            { scale: 1.07 },
            { scale: 1, duration: 1.2, ease: 'power2.out' },
            '<'
          );
        }

        if (rule) {
          tl.fromTo(
            rule,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.75, ease: 'power3.inOut' },
            '-=0.55'
          );
        }

        if (meta) {
          tl.fromTo(
            meta,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
            '-=0.45'
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="fac-immersive-detail">
      <div className="container">
        <div className="fac-detail-intro">
          <span className="fac-section-kicker">A CLOSER LOOK</span>
          <h3 className="fac-detail-heading">
            Architectural Studies of Everyday Learning
          </h3>
        </div>
      </div>

      {/* First Composition — The Learning Environment (Wide) */}
      <article className="fac-detail-plate fac-plate-wide">
        <div className="container">
          <div className="fac-detail-frame fac-frame-wide">
            <img
              src={classroom.image}
              alt={`${classroom.name} — The Learning Environment at Medha`}
              className="fac-detail-img"
              loading="lazy"
              width="1400"
              height="788"
            />
          </div>
          <div className="fac-detail-gold-rule" aria-hidden="true" />
          <div className="fac-detail-meta fac-meta-wide">
            <div className="fac-meta-left">
              <span className="fac-plate-index">01 / STUDY</span>
              <h4 className="fac-plate-title">The Learning Environment</h4>
            </div>
            <p className="fac-plate-caption">
              {classroom.name} — {classroom.shortDesc}
            </p>
          </div>
        </div>
      </article>

      {/* Second Composition — Resources & Exploration (Vertical + Overlapping Architectural Block) */}
      <article className="fac-detail-plate fac-plate-vertical">
        <div className="container">
          <div className="fac-vertical-layout">
            <div className="fac-detail-frame fac-frame-vertical">
              <img
                src={labOrLibrary.image}
                alt={`${labOrLibrary.name} — Resources and Exploration at Medha`}
                className="fac-detail-img"
                loading="lazy"
                width="1000"
                height="1333"
              />
            </div>

            <div className="fac-vertical-aside">
              <div className="fac-detail-gold-rule" aria-hidden="true" />
              <div className="fac-detail-meta fac-meta-vertical">
                <span className="fac-plate-index">02 / STUDY</span>
                <h4 className="fac-plate-title">Resources &amp; Exploration</h4>
                <p className="fac-plate-space-name">{labOrLibrary.name}</p>
                <p className="fac-plate-caption">{labOrLibrary.fullDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Third Composition — Spaces for Activity (Panoramic) */}
      <article className="fac-detail-plate fac-plate-panoramic">
        <div className="container">
          <div className="fac-detail-frame fac-frame-panoramic">
            <img
              src={sports.image}
              alt={`${sports.name} — Spaces for Activity at Medha`}
              className="fac-detail-img"
              style={{ objectPosition: '50% 56%' }}
              loading="lazy"
              width="1400"
              height="600"
            />
          </div>
          <div className="fac-detail-gold-rule" aria-hidden="true" />
          <div className="fac-detail-meta fac-meta-wide">
            <div className="fac-meta-left">
              <span className="fac-plate-index">03 / STUDY</span>
              <h4 className="fac-plate-title">Spaces for Activity</h4>
            </div>
            <p className="fac-plate-caption">
              {sports.name} — {sports.shortDesc}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ImmersiveDetail;
