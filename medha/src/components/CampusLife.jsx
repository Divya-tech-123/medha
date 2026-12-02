import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Maximize2, X, ArrowUpRight } from 'lucide-react';
import { campusLifeData } from '../data/schoolData';
import '../styles/CampusLife.css';

const CampusLife = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section className="campus-life-section" id="campus-life">
      <div className="container">
        <div className="campus-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">
              <Camera size={13} />
              <span>Life at Medha</span>
            </span>
            <h2 className="section-title">{campusLifeData.heading}</h2>
            <p className="section-subtitle">{campusLifeData.subtitle}</p>
          </div>
          <span className="campus-hint-pill">Hover or tap any panel to explore</span>
        </div>

        {/* Kinetic Expandable Cinema Strip */}
        <div className="campus-cinema-strip">
          {campusLifeData.gallery.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={item.id}
                className={`campus-cinema-panel ${isActive ? 'is-expanded' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="campus-cinema-img"
                  loading="lazy"
                />
                <div className="campus-cinema-scrim" />

                {/* Collapsed Vertical Label */}
                <div className="campus-panel-collapsed">
                  <span className="campus-panel-num">{`0${idx + 1}`}</span>
                  <span className="campus-panel-vtitle">{item.title}</span>
                </div>

                {/* Expanded Content */}
                <div className="campus-panel-expanded">
                  <div className="campus-panel-top">
                    <span className="campus-panel-cat">{item.category}</span>
                    <button
                      type="button"
                      className="campus-panel-zoom"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxItem(item);
                      }}
                      aria-label={`View ${item.title} larger`}
                    >
                      <Maximize2 size={15} />
                    </button>
                  </div>

                  <div className="campus-panel-bottom">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <button
                      type="button"
                      className="campus-panel-link"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxItem(item);
                      }}
                    >
                      <span>View Moment</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className="campus-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              className="campus-lightbox-card"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="campus-lightbox-close"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="campus-lightbox-img"
              />
              <div className="campus-lightbox-body">
                <span className="section-eyebrow" style={{ marginBottom: 10 }}>
                  {lightboxItem.category}
                </span>
                <h3>{lightboxItem.title}</h3>
                <p>{lightboxItem.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CampusLife;
