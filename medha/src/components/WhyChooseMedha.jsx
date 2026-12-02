import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { whyChooseData } from '../data/schoolData';
import { gsap, prefersReducedMotion } from '../utils/gsap';
import '../styles/WhyChooseMedha.css';

const EDITORIAL_PANELS = [
  {
    id: 'academic-excellence',
    number: '01',
    eyebrow: 'Academic Excellence',
    title: 'Intellectual Rigour Meets Personal Mentorship.',
    description:
      'Rooted in the CBSE framework and NEP 2020, our 15:1 mentor-to-student ratio ensures every learner receives individualized guidance, experiential STEM discovery, and structured academic mastery.',
    image: whyChooseData.features[1].image,
    highlights: [
      '15:1 Student-to-Mentor Ratio',
      'Experiential STEM & Smart Labs',
      'Individualized Growth Pathways'
    ],
    ctaLabel: 'Explore Academics',
    ctaHref: '#academics'
  },
  {
    id: 'beyond-classrooms',
    number: '02',
    eyebrow: 'Beyond Classrooms',
    title: 'Character, Creativity & Global Leadership.',
    description:
      'Education at Medha extends far beyond textbooks—from 24+ student-led clubs, robotics, and Model UN to regulation athletic arenas, classical performing arts, and ethical leadership.',
    image: whyChooseData.features[4].image,
    highlights: [
      '24+ Co-Curricular & STEM Clubs',
      'Athletics, Arts & Performing Studios',
      'Model UN, Coding & Sustainability'
    ],
    ctaLabel: 'Explore Campus Life',
    ctaHref: '#campus-life'
  }
];

const WhyChooseMedha = ({ onOpenEnquiry }) => {
  const sectionRef = useRef(null);
  const bgGlowRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    // Desktop & Tablet (>= 769px): Full directional + clip-path + subtle scrub depth
    mm.add('(min-width: 769px)', () => {
      // 1. Section Entrance
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true
        }
      });

      headerTl
        .fromTo(
          '.wm-header-eyebrow',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
        )
        .fromTo(
          '.wm-header-title',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.wm-header-sub',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.5'
        );

      // Subtle background ambient shift on scroll
      if (bgGlowRef.current) {
        gsap.fromTo(
          bgGlowRef.current,
          { opacity: 0.35, yPercent: -10 },
          {
            opacity: 0.9,
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }

      // 2. First Panel — Left to Right + clip-path reveal + staggered typography
      const panel1 = sectionRef.current.querySelector('.wm-panel-0');
      if (panel1) {
        const p1Tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.wm-panels-grid',
            start: 'top 78%',
            once: true
          }
        });

        p1Tl
          .fromTo(
            panel1,
            { x: -48, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
          )
          .fromTo(
            panel1.querySelector('.wm-panel-media'),
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 0.95, ease: 'power3.inOut' },
            '-=0.65'
          )
          .fromTo(
            panel1.querySelector('.wm-panel-img'),
            { scale: 1.1 },
            { scale: 1, duration: 1.05, ease: 'power3.out' },
            '<'
          )
          .fromTo(
            panel1.querySelector('.wm-panel-num'),
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
            '-=0.65'
          )
          .fromTo(
            panel1.querySelectorAll('.wm-stagger'),
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
            '-=0.45'
          );
      }

      // 3. Second Panel — Right to Left (starts slightly after first) + mask + independent text/accent
      const panel2 = sectionRef.current.querySelector('.wm-panel-1');
      if (panel2) {
        const p2Tl = gsap.timeline({
          delay: 0.16,
          scrollTrigger: {
            trigger: '.wm-panels-grid',
            start: 'top 78%',
            once: true
          }
        });

        p2Tl
          .fromTo(
            panel2,
            { x: 48, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
          )
          .fromTo(
            panel2.querySelector('.wm-panel-media'),
            { clipPath: 'inset(0 0 0 100%)' },
            { clipPath: 'inset(0 0 0 0%)', duration: 0.95, ease: 'power3.inOut' },
            '-=0.65'
          )
          .fromTo(
            panel2.querySelector('.wm-panel-img'),
            { scale: 1.1 },
            { scale: 1, duration: 1.05, ease: 'power3.out' },
            '<'
          )
          .fromTo(
            panel2.querySelector('.wm-panel-rule'),
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: 'power3.out' },
            '-=0.7'
          )
          .fromTo(
            panel2.querySelector('.wm-panel-num'),
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
            '-=0.6'
          )
          .fromTo(
            panel2.querySelectorAll('.wm-stagger'),
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
            '-=0.45'
          );
      }

      // Subtle layered image parallax scrub
      gsap.utils.toArray('.wm-panel-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '.wm-panels-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });

      // 5. Gentle Section Exit transition
      gsap.to('.wm-panels-grid', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'bottom 70%',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Mobile (<= 768px): Vertical stack, simple fade-up reveals, no horizontal x overflow
    mm.add('(max-width: 768px)', () => {
      gsap.fromTo(
        '.wm-header-eyebrow, .wm-header-title, .wm-header-sub',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true
          }
        }
      );

      gsap.utils.toArray('.wm-panel').forEach((panel) => {
        gsap.fromTo(
          panel,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 88%',
              once: true
            }
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const handleLinkClick = (href) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="why-section" id="why-medha" ref={sectionRef}>
      <div className="wm-bg-glow" ref={bgGlowRef} aria-hidden="true" />

      <div className="container wm-container">
        {/* Section Entrance Header */}
        <div className="wm-header-row">
          <div className="wm-header-copy">
            <span className="section-eyebrow wm-header-eyebrow">
              <Sparkles size={13} />
              <span>Why Medha</span>
            </span>
            <h2 className="section-title wm-header-title">{whyChooseData.heading}</h2>
          </div>
          <p className="section-subtitle wm-header-sub">{whyChooseData.subtitle}</p>
        </div>

        {/* Exactly Two Premium Editorial Feature Panels */}
        <div className="wm-panels-grid">
          {EDITORIAL_PANELS.map((panel, idx) => (
            <article key={panel.id} className={`wm-panel wm-panel-${idx}`}>
              <div className="wm-panel-media">
                <img
                  src={panel.image}
                  alt={panel.eyebrow}
                  className="wm-panel-img"
                  loading="lazy"
                />
                <div className="wm-media-overlay" aria-hidden="true" />
                <span className="wm-panel-num">{panel.number}</span>
              </div>

              <div className="wm-panel-body">
                <div className="wm-panel-rule" aria-hidden="true" />
                <span className="wm-panel-eyebrow wm-stagger">{panel.eyebrow}</span>
                <h3 className="wm-panel-title wm-stagger">{panel.title}</h3>
                <p className="wm-panel-desc wm-stagger">{panel.description}</p>

                <ul className="wm-panel-highlights wm-stagger">
                  {panel.highlights.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="wm-panel-actions wm-stagger">
                  <a
                    href={panel.ctaHref}
                    className="wm-editorial-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(panel.ctaHref);
                    }}
                  >
                    <span className="wm-link-text">
                      {panel.ctaLabel}
                      <span className="wm-link-underline" aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={17} className="wm-link-arrow" />
                  </a>

                  {onOpenEnquiry && idx === 0 && (
                    <button
                      type="button"
                      className="wm-enquire-pill"
                      onClick={onOpenEnquiry}
                    >
                      Apply 2026–27
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMedha;
