import React, { useLayoutEffect, useRef, useState } from 'react';
import { whyChooseData, campusLifeData } from '../../data/schoolData';
import { gsap } from '../../utils/gsap';
import InteractiveImageStage from './InteractiveImageStage';
import DifferentiatorNavigation from './DifferentiatorNavigation';
import StudentPossibilities from './StudentPossibilities';
import ClosingStatement from './ClosingStatement';
import '../../styles/WhyMedha.css';

const HEADLINE_LINES = [
  { text: 'EVERY CHILD DESERVES', accent: false },
  { text: 'THE OPPORTUNITY', accent: false },
  { text: 'TO SHINE.', accent: true },
];

/**
 * WhyMedhaSection
 * Student-centred editorial storytelling experience for Medha International Schools.
 */
const WhyMedhaSection = () => {
  const sectionRef = useRef(null);
  const openingRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const differentiators = whyChooseData.features;
  const heroStudentPhoto = differentiators[0]?.image;
  const detailPhotoOne = differentiators[2]?.image;
  const detailPhotoTwo = campusLifeData.gallery[2]?.image || differentiators[4]?.image;

  useLayoutEffect(() => {
    const openingEl = openingRef.current;
    if (!openingEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { desktop } = context.conditions;

        const watermark = openingEl.querySelector('.why-opening-watermark');
        const mainPhoto = openingEl.querySelector('.why-hero-photo-wrap');
        const mainPhotoImg = openingEl.querySelector('.why-hero-photo');
        const ring = openingEl.querySelector('.why-hero-photo-ring');
        const detail1 = openingEl.querySelector('.why-detail-photo-1');
        const detail2 = openingEl.querySelector('.why-detail-photo-2');
        const headlineInners = openingEl.querySelectorAll('.why-headline-line-inner');
        const goldLine = openingEl.querySelector('.why-opening-gold-line');
        const label = openingEl.querySelector('.why-opening-label');
        const supporting = openingEl.querySelector('.why-opening-supporting');

        // Coordinated sequential opening timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: openingEl,
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        });

        // 1. Ivory background presence + 2. "WHY" horizontal clip-mask reveal
        tl.fromTo(
          openingEl,
          { opacity: 0.85 },
          { opacity: 1, duration: 0.45, ease: 'power1.out' }
        )
          .fromTo(
            watermark,
            { clipPath: 'inset(0 100% 0 0%)' },
            { clipPath: 'inset(0 0% 0 0%)', duration: 0.9, ease: 'power3.out' },
            '-=0.2'
          )
          // 3. Main student photo expands from small crop into organic frame
          .fromTo(
            mainPhoto,
            { clipPath: 'inset(26% 26% 26% 26% round 50%)', opacity: 0.35, scale: 0.92 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0%)',
              opacity: 1,
              scale: 1,
              duration: 1.05,
              ease: 'power3.out',
            },
            '-=0.5'
          )
          .fromTo(
            mainPhotoImg,
            { scale: 1.18 },
            { scale: 1.03, duration: 1.15, ease: 'power2.out' },
            '<'
          )
          .fromTo(
            ring,
            { opacity: 0, scale: 0.92 },
            { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
            '-=0.8'
          )
          // 4. Supporting photographs enter from different directions at different speeds
          .fromTo(
            detail1,
            { x: -42, y: 44, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
            '-=0.65'
          )
          .fromTo(
            detail2,
            { x: 38, y: -34, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.72, ease: 'power3.out' },
            '-=0.7'
          )
          // 6. Headline reveals line by line
          .fromTo(
            headlineInners,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: 'power3.out',
            },
            '-=0.55'
          )
          // 7. Small gold indicator draws into place
          .fromTo(
            goldLine,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.55, ease: 'power2.out' },
            '-=0.45'
          )
          .fromTo(
            label,
            { x: -10, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
            '-=0.35'
          )
          // 8. Supporting text appears last
          .fromTo(
            supporting,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' },
            '-=0.25'
          );

        // 5. Subtle layered parallax on desktop
        if (desktop) {
          gsap.to(detail1, {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: openingEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          });

          gsap.to(detail2, {
            y: 28,
            ease: 'none',
            scrollTrigger: {
              trigger: openingEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          });

          gsap.to(watermark, {
            xPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: openingEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          });
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="why-medha-section" id="why-medha" ref={sectionRef}>
      {/* 1 & 2. OPENING — A CHILD'S WORLD */}
      <div className="why-opening" ref={openingRef}>
        <div className="why-opening-watermark" aria-hidden="true">
          WHY
        </div>

        <div className="container why-opening-container">
          <div className="why-opening-grid">
            {/* Editorial Copy */}
            <div className="why-opening-copy">
              <div className="why-opening-label-row">
                <span className="why-opening-gold-line" aria-hidden="true" />
                <span className="why-opening-label">04 — THE MEDHA DIFFERENCE</span>
              </div>

              <h2 className="why-opening-headline">
                {HEADLINE_LINES.map((line) => (
                  <span key={line.text} className="why-headline-line">
                    <span
                      className={`why-headline-line-inner ${
                        line.accent ? 'why-headline-accent' : ''
                      }`}
                    >
                      {line.text}
                    </span>
                  </span>
                ))}
              </h2>

              <p className="why-opening-supporting">
                Discover the experiences and opportunities that shape a child&apos;s journey at
                Medha.
              </p>
            </div>

            {/* Layered Photographic Composition */}
            <div className="why-opening-visuals">
              <div className="why-hero-photo-ring" aria-hidden="true" />

              <div className="why-hero-photo-wrap">
                <img
                  src={heroStudentPhoto}
                  alt="Student engaged in experiential learning at Medha International Schools"
                  className="why-hero-photo"
                />
              </div>

              <div className="why-detail-photo-1" aria-hidden="true">
                <img src={detailPhotoOne} alt="" loading="lazy" />
              </div>

              <div className="why-detail-photo-2" aria-hidden="true">
                <img src={detailPhotoTwo} alt="" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE DIFFERENTIATORS — THE MEDHA EXPERIENCE */}
      <div className="why-experience">
        <div className="container">
          <div className="why-experience-header">
            <div>
              <span className="why-experience-eyebrow">The Medha Experience</span>
              <h3 className="why-experience-title">
                Six pillars shaping a thoughtful, student-centred education.
              </h3>
            </div>
            <p className="why-experience-hint">
              Select or hover any chapter to explore
            </p>
          </div>

          <div className="why-experience-layout">
            <InteractiveImageStage
              items={differentiators}
              activeIndex={activeIndex}
            />

            <DifferentiatorNavigation
              items={differentiators}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
            />
          </div>
        </div>
      </div>

      {/* 4. SIGNATURE EXPERIENCE — ONE CHILD, MANY POSSIBILITIES */}
      <StudentPossibilities />

      {/* 5. FINAL STATEMENT — THE MEDHA DIFFERENCE */}
      <ClosingStatement />
    </section>
  );
};

export default WhyMedhaSection;
