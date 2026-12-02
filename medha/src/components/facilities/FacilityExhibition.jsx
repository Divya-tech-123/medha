import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

/**
 * Architectural crop positions per verified facility so each space
 * presents a distinct photographic composition.
 */
const CROP_POSITIONS = {
  classrooms: '50% 42%',
  labs: '46% 35%',
  library: '52% 48%',
  sports: '50% 58%',
  arts: '48% 36%',
  transport: '50% 62%',
};

/**
 * FacilityExhibition
 * Interactive architectural exhibition:
 * - Left 30% (Desktop): Minimal vertical list of verified facility names + gold progress indicator.
 * - Right 70% (Desktop): Large architectural photograph with directional mask reveal, index, and short description.
 * - Mobile/Tablet: Compact horizontal scrollable tab list with single large image stage.
 */
const FacilityExhibition = ({
  facilities,
  activeIndex,
  onSelectFacility,
}) => {
  const mediaRef = useRef(null);
  const imgRef = useRef(null);
  const captionRef = useRef(null);
  const prevIndexRef = useRef(activeIndex);
  const tabRefs = useRef([]);

  const activeFacility = facilities[activeIndex] || facilities[0];
  const totalCount = facilities.length;
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const progressPercent = ((activeIndex + 1) / totalCount) * 100;

  // Directional mask reveal when the selected facility changes
  useEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    const direction = activeIndex > prevIndexRef.current ? 'forward' : 'backward';
    prevIndexRef.current = activeIndex;

    if (prefersReducedMotion()) return;

    const mediaEl = mediaRef.current;
    const imgEl = imgRef.current;
    const captionEl = captionRef.current;

    if (mediaEl) {
      gsap.killTweensOf(mediaEl);
      gsap.fromTo(
        mediaEl,
        {
          clipPath:
            direction === 'forward'
              ? 'inset(0% 0% 0% 100%)'
              : 'inset(0% 100% 0% 0%)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.72,
          ease: 'power3.inOut',
        }
      );
    }

    if (imgEl) {
      gsap.killTweensOf(imgEl);
      gsap.fromTo(
        imgEl,
        { scale: 1.07 },
        { scale: 1, duration: 0.95, ease: 'power2.out' }
      );
    }

    if (captionEl) {
      gsap.killTweensOf(captionEl);
      gsap.fromTo(
        captionEl,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.14, ease: 'power2.out' }
      );
    }
  }, [activeIndex]);

  const handleKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      nextIdx = (idx + 1) % totalCount;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (idx - 1 + totalCount) % totalCount;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIdx = totalCount - 1;
    }

    if (nextIdx !== null) {
      onSelectFacility(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="fac-exhibition">
      <div className="container">
        <div className="fac-exhibition-header">
          <div className="fac-exhibition-heading-wrap">
            <span className="fac-section-kicker">EXPLORE OUR SPACES</span>
            <h3 className="fac-exhibition-title">
              Architectural Exhibition of Learning Spaces
            </h3>
          </div>

          <div className="fac-exhibition-progress-meta">
            <span className="fac-progress-counter">
              {formattedIndex} / {String(totalCount).padStart(2, '0')}
            </span>
            <div className="fac-progress-track" aria-hidden="true">
              <div
                className="fac-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="fac-exhibition-grid">
          {/* Left 30%: Minimal Vertical Facility Navigation */}
          <nav
            className="fac-exhibition-nav"
            aria-label="Campus facilities directory"
            role="tablist"
            aria-orientation="vertical"
          >
            {facilities.map((facility, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <button
                  key={facility.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`fac-stage-${facility.id}`}
                  id={`fac-tab-${facility.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onSelectFacility(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`fac-nav-item ${isActive ? 'is-active' : ''}`}
                >
                  <span className="fac-nav-indicator" aria-hidden="true" />
                  <span className="fac-nav-num">{num}</span>
                  <span className="fac-nav-name">{facility.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Right 70%: Large Architectural Photograph Stage */}
          <div
            className="fac-exhibition-stage"
            role="tabpanel"
            id={`fac-stage-${activeFacility.id}`}
            aria-labelledby={`fac-tab-${activeFacility.id}`}
          >
            <div className="fac-stage-top-bar">
              <span className="fac-stage-index">{formattedIndex} / FACILITY</span>
              <span className="fac-stage-campus">NIZAMPET CAMPUS</span>
            </div>

            <div className="fac-stage-frame">
              <div ref={mediaRef} className="fac-stage-media">
                <img
                  ref={imgRef}
                  src={activeFacility.image}
                  alt={`${activeFacility.name} at Medha International Schools`}
                  className="fac-stage-img"
                  style={{
                    objectPosition:
                      CROP_POSITIONS[activeFacility.id] || '50% 50%',
                  }}
                  loading="lazy"
                  width="1400"
                  height="933"
                />
              </div>
            </div>

            <div ref={captionRef} className="fac-stage-caption">
              <h4 className="fac-stage-facility-name">{activeFacility.name}</h4>
              <p className="fac-stage-facility-desc">
                {activeFacility.shortDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityExhibition;
