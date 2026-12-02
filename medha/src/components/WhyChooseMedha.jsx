import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { whyChooseData } from '../data/schoolData';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/gsap';
import '../styles/WhyChooseMedha.css';

const WhyChooseMedha = ({ onOpenEnquiry }) => {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(whyChooseData.features[0].id);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      const cards = gsap.utils.toArray('.why-cine-card');

      cards.forEach((card) => {
        const img = card.querySelector('.why-cine-img');
        const id = card.getAttribute('data-id');

        gsap.fromTo(
          card,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            }
          );
        }

        ScrollTrigger.create({
          trigger: card,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveId(id),
          onEnterBack: () => setActiveId(id)
        });
      });
    });

    return () => mm.revert();
  }, []);

  const scrollToCard = (id) => {
    const el = document.querySelector(`.why-cine-card[data-id="${id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section className="why-section" id="why-medha" ref={sectionRef}>
      <div className="container">
        <div className="why-cine-layout">
          {/* Left Sticky Editorial Column */}
          <div className="why-sticky-col">
            <span className="section-eyebrow">
              <Sparkles size={13} />
              <span>The Medha Advantage</span>
            </span>
            <h2 className="section-title">{whyChooseData.heading}</h2>
            <p className="section-subtitle">{whyChooseData.subtitle}</p>

            {/* Live Scroll Tracker */}
            <div className="why-tracker-list">
              {whyChooseData.features.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`why-tracker-item ${activeId === item.id ? 'is-active' : ''}`}
                  onClick={() => scrollToCard(item.id)}
                >
                  <span className="why-tracker-num">{item.id}</span>
                  <span className="why-tracker-title">{item.title}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn-cobalt"
              style={{ alignSelf: 'flex-start', marginTop: 8 }}
              onClick={onOpenEnquiry}
            >
              <span>Schedule an Enquiry</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right Scrolling Bento Cards */}
          <div className="why-cards-stream">
            {whyChooseData.features.map((item) => (
              <article
                key={item.id}
                data-id={item.id}
                className="why-cine-card bento-card"
              >
                <div className="why-cine-media">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="why-cine-img"
                    loading="lazy"
                  />
                  <span className="why-cine-badge">
                    {item.id} · {item.subtitle}
                  </span>
                </div>

                <div className="why-cine-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="why-cine-highlights">
                    {item.highlights.map((hl, i) => (
                      <span key={i} className="why-cine-chip">
                        <CheckCircle2 size={14} />
                        <span>{hl}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMedha;
