import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Award, Sparkles, ArrowUpRight } from 'lucide-react';
import { achievementsData } from '../data/schoolData';
import { gsap, prefersReducedMotion } from '../utils/gsap';
import '../styles/Achievements.css';

const Achievements = () => {
  const { editorialShowcase, metrics } = achievementsData;
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);
  const activeItem = editorialShowcase.items[activeIdx];

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.ach-kpi-num').forEach((el) => {
        const target = Number(el.getAttribute('data-target') || 0);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val);
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="achievements-section" id="achievements" ref={sectionRef}>
      <div className="container">
        <div className="ach-top-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">
              <Trophy size={13} />
              <span>{editorialShowcase.label}</span>
            </span>
            <h2 className="section-title">{achievementsData.heading}</h2>
          </div>
          <p className="ach-top-sub">{achievementsData.subtitle}</p>
        </div>

        {/* Compact Cobalt & White KPI Ribbon */}
        <div className="ach-kpi-ribbon">
          {metrics.map((metric, idx) => (
            <div key={idx} className="ach-kpi-cell">
              <div className="ach-kpi-val">
                <span className="ach-kpi-num" data-target={metric.number}>
                  {metric.number}
                </span>
                <span>{metric.suffix}</span>
              </div>
              <div className="ach-kpi-label">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Editorial Split-Frame Hall of Distinction */}
        <div className="ach-hall-grid">
          {/* Left: Compact Index List */}
          <div className="ach-index-list">
            {editorialShowcase.items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ach-index-row ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  <span className="ach-index-num">{item.number}</span>
                  <div className="ach-index-copy">
                    <span className="ach-index-cat">{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <ArrowUpRight size={16} className="ach-index-arrow" />
                </button>
              );
            })}
          </div>

          {/* Right: Clip-Wipe Editorial Spotlight */}
          <div className="ach-spotlight-frame">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                className={`ach-spotlight-inner ${!activeItem.image ? 'is-plaque' : ''}`}
                initial={{ opacity: 0, clipPath: 'inset(0 8% 0 0)' }}
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeItem.image ? (
                  <div className="ach-spot-media">
                    <img
                      src={activeItem.image}
                      alt={activeItem.alt || activeItem.title}
                      className="ach-spot-img"
                      loading="lazy"
                    />
                    <span className="ach-spot-badge">{activeItem.year}</span>
                  </div>
                ) : (
                  <div className="ach-spot-plaque-top">
                    <Sparkles size={22} />
                    <span>{activeItem.year}</span>
                  </div>
                )}

                <div className="ach-spot-body">
                  <span className="ach-spot-cat">{activeItem.category}</span>
                  <h3>{activeItem.title}</h3>
                  <p>{activeItem.description}</p>
                  <div className="ach-spot-footer">
                    <Award size={15} />
                    <span>{activeItem.recognition}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
