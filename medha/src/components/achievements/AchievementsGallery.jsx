import React, { useState, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

const AchievementsGallery = ({ categories, items }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const galleryRef = useRef(null);
  const itemsRef = useRef([]);
  const isFirstRender = useRef(true);

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const isFilteredView = activeCategory !== 'All';

  // Initial ScrollTrigger reveal for editorial gallery items
  useEffect(() => {
    const container = galleryRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      itemsRef.current.filter(Boolean).forEach((el) => {
        gsap.set(el, { clearProps: 'all', opacity: 1 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      const cards = itemsRef.current.filter(Boolean);
      cards.forEach((card, index) => {
        const media = card.querySelector('.ach-entry-media-mask');
        const img = card.querySelector('.ach-entry-img');
        const copy = card.querySelector('.ach-entry-body');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });

        if (media) {
          const directionClip =
            index % 2 === 0 ? 'inset(0 100% 0 0)' : 'inset(100% 0 0 0)';
          tl.fromTo(
            media,
            { clipPath: directionClip },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              ease: 'power3.inOut',
            }
          );
        }

        if (img) {
          tl.fromTo(
            img,
            { scale: 1.07 },
            { scale: 1, duration: 1.2, ease: 'power3.out' },
            0
          );
        }

        if (copy) {
          tl.fromTo(
            copy,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
            0.22
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  // Directional mask transition when switching categories
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = galleryRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      itemsRef.current.filter(Boolean).forEach((el) => {
        gsap.set(el, { clearProps: 'all', opacity: 1 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      const visibleCards = itemsRef.current.filter(Boolean);

      visibleCards.forEach((card, idx) => {
        const media = card.querySelector('.ach-entry-media-mask');
        const img = card.querySelector('.ach-entry-img');
        const copy = card.querySelector('.ach-entry-body');

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.85,
              delay: idx * 0.08,
              ease: 'power3.inOut',
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.06 },
            {
              scale: 1,
              duration: 0.95,
              delay: idx * 0.08,
              ease: 'power3.out',
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: 0.14 + idx * 0.08,
              ease: 'power2.out',
            }
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleTabKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (index + 1) % categories.length;
      setActiveCategory(categories[next]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (index - 1 + categories.length) % categories.length;
      setActiveCategory(categories[prev]);
    }
  };

  // Reset refs array before rendering filtered list
  itemsRef.current = [];

  return (
    <div className="ach-showcase-wrapper" ref={galleryRef}>
      <div className="container">
        {/* Interactive Category Navigation */}
        <div className="ach-gallery-header">
          <div className="ach-gallery-heading-group">
            <span className="ach-gallery-kicker">CURATED ARCHIVE</span>
            <h3 className="ach-gallery-heading">Milestones of Distinction</h3>
          </div>

          <nav
            className="ach-filter-bar"
            role="tablist"
            aria-label="Filter achievements by category"
          >
            {categories.map((category, index) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  className={`ach-filter-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                >
                  <span>{category}</span>
                  <span className="ach-filter-underline" aria-hidden="true" />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Editorial Magazine-Style Showcase */}
        <div
          className={`ach-editorial-spread ${
            isFilteredView ? 'is-filtered' : 'is-magazine'
          }`}
          role="tabpanel"
          aria-label={`${activeCategory} achievements`}
        >
          {filteredItems.map((item, idx) => {
            const layoutClass = isFilteredView
              ? 'ach-entry--filtered'
              : `ach-entry--${item.layout}`;

            return (
              <article
                key={item.id}
                className={`ach-entry ${layoutClass}`}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
              >
                {item.image && (
                  <div className="ach-entry-media">
                    <div className="ach-entry-media-mask">
                      <img
                        src={item.image}
                        alt={item.alt || item.title}
                        className="ach-entry-img"
                        loading="lazy"
                        decoding="async"
                        width={1200}
                        height={850}
                      />
                    </div>
                  </div>
                )}

                <div className="ach-entry-body">
                  <div className="ach-entry-meta-top">
                    <span className="ach-entry-number" aria-hidden="true">
                      {item.number}
                    </span>
                    <span className="ach-entry-category">{item.category}</span>
                  </div>

                  <h4 className="ach-entry-title">{item.title}</h4>

                  {item.description && (
                    <p className="ach-entry-desc">{item.description}</p>
                  )}

                  <dl className="ach-entry-facts">
                    <div className="ach-fact-row">
                      <dt>Event</dt>
                      <dd>{item.event}</dd>
                    </div>
                    <div className="ach-fact-row">
                      <dt>Recognition</dt>
                      <dd>{item.recognition}</dd>
                    </div>
                    {item.recipient && (
                      <div className="ach-fact-row">
                        <dt>Honouree</dt>
                        <dd>{item.recipient}</dd>
                      </div>
                    )}
                    <div className="ach-fact-row">
                      <dt>Record</dt>
                      <dd>{item.year}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AchievementsGallery;
