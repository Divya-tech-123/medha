import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  Monitor,
  FlaskConical,
  Library,
  Trophy,
  Palette,
  Bus,
  X,
  ArrowUpRight
} from 'lucide-react';
import { facilitiesData } from '../data/schoolData';
import '../styles/Facilities.css';

const FACILITY_ICONS = {
  classrooms: Monitor,
  labs: FlaskConical,
  library: Library,
  sports: Trophy,
  arts: Palette,
  transport: Bus
};

const Facilities = ({ onOpenEnquiry }) => {
  const [selectedFacility, setSelectedFacility] = useState(null);

  // Duplicate list for seamless infinite side-by-side floating stream
  const streamItems = [...facilitiesData.items, ...facilitiesData.items];

  return (
    <section className="facilities-section" id="facilities">
      <div className="fac-ambient-glow" aria-hidden="true" />

      <div className="container fac-container">
        <div className="fac-float-header">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">
              <Building2 size={13} />
              <span>Campus Infrastructure</span>
            </span>
            <h2 className="section-title">{facilitiesData.heading}</h2>
            <p className="section-subtitle">{facilitiesData.subtitle}</p>
          </div>

          <button
            type="button"
            className="btn-cobalt"
            onClick={onOpenEnquiry}
          >
            <span>Tour Our Campus</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Full-Width Side-by-Side Floating Cards Stream */}
      <div className="fac-marquee-viewport">
        <div className="fac-marquee-track">
          {streamItems.map((item, idx) => {
            const Icon = FACILITY_ICONS[item.id] || Building2;
            const displayNum = `0${(idx % facilitiesData.items.length) + 1}`;
            const floatVariant = idx % 2 === 0 ? 'float-even' : 'float-odd';

            return (
              <article
                key={`${item.id}-${idx}`}
                className={`fac-float-card ${floatVariant}`}
                onClick={() => setSelectedFacility(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedFacility(item);
                  }
                }}
              >
                <div className="fac-float-media">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="fac-float-img"
                    loading="lazy"
                  />
                  <span className="fac-float-num">{displayNum}</span>
                </div>

                <div className="fac-float-icon-badge">
                  <Icon size={18} />
                </div>

                <div className="fac-float-body">
                  <h3>{item.name}</h3>
                  <p>{item.shortDesc}</p>

                  <div className="fac-float-tags">
                    {item.features.slice(0, 2).map((feat, i) => (
                      <span key={i} className="fac-float-tag">
                        <CheckCircle2 size={12} />
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="fac-float-link">
                    <span>Explore Facility</span>
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Floating Detail Modal */}
      <AnimatePresence>
        {selectedFacility && (
          <motion.div
            className="fac-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFacility(null)}
          >
            <motion.div
              className="fac-modal-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="fac-modal-close"
                onClick={() => setSelectedFacility(null)}
                aria-label="Close facility details"
              >
                <X size={19} />
              </button>

              <div className="fac-modal-media">
                <img
                  src={selectedFacility.image}
                  alt={selectedFacility.name}
                  className="fac-modal-img"
                />
              </div>

              <div className="fac-modal-body">
                <h3>{selectedFacility.name}</h3>
                <p>{selectedFacility.fullDesc}</p>

                <div className="fac-modal-features">
                  {selectedFacility.features.map((feat, i) => (
                    <div key={i} className="fac-modal-feat-item">
                      <CheckCircle2 size={15} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn-cobalt"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setSelectedFacility(null);
                    onOpenEnquiry();
                  }}
                >
                  <span>Book a Tour of This Facility</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Facilities;
