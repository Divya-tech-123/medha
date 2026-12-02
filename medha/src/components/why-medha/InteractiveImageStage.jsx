import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

/**
 * InteractiveImageStage
 * 65%-width editorial photographic stage with directional clip-path mask
 * and crossfade transitions between differentiator chapters.
 */
const InteractiveImageStage = ({ items, activeIndex }) => {
  const [layerState, setLayerState] = useState({
    current: activeIndex,
    previous: null,
    direction: 1,
  });

  const activeLayerRef = useRef(null);
  const prevLayerRef = useRef(null);

  useEffect(() => {
    setLayerState((prev) => {
      if (prev.current === activeIndex) return prev;
      return {
        current: activeIndex,
        previous: prev.current,
        direction: activeIndex > prev.current ? 1 : -1,
      };
    });
  }, [activeIndex]);

  useEffect(() => {
    const activeEl = activeLayerRef.current;
    const prevEl = prevLayerRef.current;
    if (!activeEl) return;

    if (prefersReducedMotion()) {
      gsap.set(activeEl, { clipPath: 'inset(0 0% 0 0%)', opacity: 1, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const startClip =
        layerState.direction >= 0 ? 'inset(0 0% 0 100%)' : 'inset(0 100% 0 0%)';

      gsap.fromTo(
        activeEl,
        { clipPath: startClip, opacity: 0.45, scale: 1.07 },
        {
          clipPath: 'inset(0 0% 0 0%)',
          opacity: 1,
          scale: 1,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'will-change',
        }
      );

      if (prevEl) {
        gsap.fromTo(
          prevEl,
          { opacity: 1, scale: 1 },
          {
            opacity: 0.35,
            scale: 1.03,
            duration: 0.72,
            ease: 'power2.out',
          }
        );
      }
    });

    return () => ctx.revert();
  }, [layerState.current, layerState.previous, layerState.direction]);

  const currentItem = items[layerState.current];
  const previousItem =
    layerState.previous !== null && layerState.previous !== layerState.current
      ? items[layerState.previous]
      : null;

  return (
    <div className="why-image-stage" aria-live="polite">
      {previousItem && (
        <div
          key={`prev-${previousItem.id}`}
          ref={prevLayerRef}
          className="why-stage-layer is-previous"
          aria-hidden="true"
        >
          <img
            src={previousItem.image}
            alt=""
            className="why-stage-img"
            loading="lazy"
          />
        </div>
      )}

      {currentItem && (
        <div
          key={`curr-${currentItem.id}`}
          ref={activeLayerRef}
          className="why-stage-layer is-active"
        >
          <img
            src={currentItem.image}
            alt={currentItem.title}
            className="why-stage-img"
          />
        </div>
      )}

      <div className="why-stage-scrim" aria-hidden="true" />

      {currentItem && (
        <div className="why-stage-caption">
          <div>
            <span className="why-stage-chapter">
              Chapter {currentItem.id} — {currentItem.title}
            </span>
            <p className="why-stage-subtitle">{currentItem.subtitle}</p>
          </div>
          <span className="why-stage-counter">
            {currentItem.id} / {String(items.length).padStart(2, '0')}
          </span>
        </div>
      )}
    </div>
  );
};

export default InteractiveImageStage;
