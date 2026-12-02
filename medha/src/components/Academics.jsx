import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';
import { academicsData } from '../data/schoolData';
import { gsap, prefersReducedMotion } from '../utils/gsap';
import '../styles/Academics.css';

const Academics = ({ onOpenEnquiry }) => {
  const sectionRef = useRef(null);
  const spineFillRef = useRef(null);
  const listRef = useRef(null);
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      const curvePath = spineFillRef.current;
      if (curvePath && typeof curvePath.getTotalLength === 'function') {
        const len = curvePath.getTotalLength();
        gsap.set(curvePath, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(curvePath, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.acad-timeline-wrap',
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: true
          }
        });
      }

      gsap.utils.toArray('.acad-stage-row').forEach((row, idx) => {
        const card = row.querySelector('.acad-stage-card');
        const img = row.querySelector('.acad-stage-img');
        const fromX = idx % 2 === 0 ? -44 : 44;

        gsap.fromTo(
          card,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 82%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.1 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  const scrollToStage = (idx) => {
    setActiveMobileIdx(idx);
    const list = listRef.current;
    if (!list) return;
    const targetRow = list.children[idx];
    if (targetRow) {
      targetRow.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const handleMobileScroll = () => {
    const list = listRef.current;
    if (!list || window.innerWidth > 768) return;
    const firstCard = list.children[0];
    if (!firstCard) return;
    const cardWidth = firstCard.getBoundingClientRect().width + 12;
    const idx = Math.round(list.scrollLeft / cardWidth);
    setActiveMobileIdx(Math.min(Math.max(idx, 0), academicsData.stages.length - 1));
  };

  return (
    <section className="academics-section" id="academics" ref={sectionRef}>
      <div className="container">
        <div className="section-header is-centered">
          <span className="section-eyebrow">
            <BookOpen size={13} />
            <span>Curricular Pathway · NEP 2020 & CBSE</span>
          </span>
          <h2 className="section-title">{academicsData.heading}</h2>
          <p className="section-subtitle">{academicsData.subtitle}</p>
        </div>

        {/* Mobile Quick-Jump Stage Pills */}
        <div className="acad-mobile-pills" role="tablist" aria-label="Academic Stages">
          {academicsData.stages.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={activeMobileIdx === idx}
              className={`acad-mobile-pill ${activeMobileIdx === idx ? 'is-active' : ''}`}
              onClick={() => scrollToStage(idx)}
            >
              <span>{`0${idx + 1}`}</span>
              <span>{stage.level.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Scroll-Scrubbed Curved Timeline (Desktop) / Swipeable Deck (Mobile) */}
        <div className="acad-timeline-wrap">
          <svg
            className="acad-spine-svg"
            viewBox="0 0 240 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="acad-spine-bg"
              d="M 120 0 C 40 120, 40 190, 120 250 C 200 310, 200 440, 120 500 C 40 560, 40 690, 120 750 C 200 810, 200 920, 120 1000"
              fill="none"
            />
            <path
              ref={spineFillRef}
              className="acad-spine-curve-fill"
              d="M 120 0 C 40 120, 40 190, 120 250 C 200 310, 200 440, 120 500 C 40 560, 40 690, 120 750 C 200 810, 200 920, 120 1000"
              fill="none"
            />
          </svg>

          <div className="acad-stages-list" ref={listRef} onScroll={handleMobileScroll}>
            {academicsData.stages.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={stage.id}
                  className={`acad-stage-row ${isEven ? 'is-left' : 'is-right'}`}
                >
                  <div className="acad-node-marker">
                    <div className="acad-node-dot">
                      <GraduationCap size={16} />
                    </div>
                    <span className="acad-node-num">{`0${idx + 1}`}</span>
                  </div>

                  <article className="acad-stage-card bento-card">
                    <div className="acad-stage-media">
                      <img
                        src={stage.image}
                        alt={stage.level}
                        className="acad-stage-img"
                        loading="lazy"
                      />
                      <div className="acad-media-scrim" aria-hidden="true" />
                      <div className="acad-media-pills">
                        <span className="acad-age-pill">{stage.ageRange}</span>
                        <span className="acad-grade-pill">{stage.grades}</span>
                      </div>
                    </div>

                    <div className="acad-stage-body">
                      <span className="acad-stage-kicker">{stage.tagline}</span>
                      <h3>{stage.level}</h3>
                      <p>{stage.description}</p>

                      <div className="acad-features-grid">
                        {stage.keyFeatures.map((feat, i) => (
                          <div key={i} className="acad-feature-chip">
                            <CheckCircle2 size={14} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="acad-stage-footer">
                        <button
                          type="button"
                          className="btn-cobalt"
                          onClick={onOpenEnquiry}
                        >
                          <span>Inquire for {stage.level}</span>
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;
