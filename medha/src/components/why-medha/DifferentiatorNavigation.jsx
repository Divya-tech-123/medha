import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

/**
 * DifferentiatorNavigation
 * Vertical editorial list of numbered differentiators with an animated
 * gold progress indicator, hover support on desktop, and tap support on mobile.
 */
const DifferentiatorNavigation = ({ items, activeIndex, onSelect }) => {
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const updateIndicator = (immediate = false) => {
      const activeEl = itemRefs.current[activeIndex];
      const indicatorEl = indicatorRef.current;
      if (!activeEl || !indicatorEl) return;

      const targetY = activeEl.offsetTop;
      const targetHeight = activeEl.offsetHeight;

      if (immediate || prefersReducedMotion()) {
        gsap.set(indicatorEl, { y: targetY, height: targetHeight });
      } else {
        gsap.to(indicatorEl, {
          y: targetY,
          height: targetHeight,
          duration: 0.45,
          ease: 'power3.out',
        });
      }
    };

    // Wait one frame for CSS grid-template-rows expansion height
    const rafId = requestAnimationFrame(() => updateIndicator(false));
    const timerId = setTimeout(() => updateIndicator(false), 260);

    const handleResize = () => updateIndicator(true);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeIndex]);

  const handlePointerEnter = (idx) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      onSelect(idx);
    }
  };

  return (
    <div
      className="why-diff-nav"
      ref={navRef}
      role="tablist"
      aria-label="Medha differentiators"
    >
      <div className="why-diff-progress-track" aria-hidden="true">
        <div className="why-diff-progress-indicator" ref={indicatorRef} />
      </div>

      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-expanded={isActive}
            className={`why-diff-item ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelect(idx)}
            onMouseEnter={() => handlePointerEnter(idx)}
          >
            <div className="why-diff-row">
              <span className="why-diff-num">{item.id}</span>
              <div className="why-diff-heading-group">
                <h3 className="why-diff-title">{item.title}</h3>
              </div>
            </div>

            <div className="why-diff-details">
              <div className="why-diff-details-inner">
                <p className="why-diff-desc">{item.description}</p>
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="why-diff-highlights">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default DifferentiatorNavigation;
