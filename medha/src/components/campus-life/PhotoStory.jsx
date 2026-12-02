import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const STORY_CHAPTERS = [
  {
    id: 'learning-together',
    number: '01',
    title: 'LEARNING TOGETHER',
    subtitle: 'Classroom Interaction & Inquiry',
    caption:
      'Collaborative discussions, shared curiosity, and attentive mentorship turn everyday lessons into active discovery.',
    image:
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students participating in a collaborative classroom learning session',
    composition: 'wide-architectural',
    width: 1200,
    height: 750,
  },
  {
    id: 'creativity-in-action',
    number: '02',
    title: 'CREATIVITY IN ACTION',
    subtitle: 'Music, Arts & Expression',
    caption:
      'From instrumental practice to stagecraft and visual arts, students explore creative expression with confidence.',
    image:
      'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1000&q=80',
    alt: 'Students engaged in performing arts and musical expression',
    composition: 'tall-editorial',
    width: 1000,
    height: 1150,
  },
  {
    id: 'energy-and-play',
    number: '03',
    title: 'ENERGY & PLAY',
    subtitle: 'Sports & Outdoor Spirit',
    caption:
      'On the field and court, students build teamwork, resilience, and the simple joy of moving together.',
    image:
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students playing outdoor team sports on the school field',
    composition: 'balanced-frame',
    width: 1200,
    height: 920,
  },
  {
    id: 'celebrations-and-culture',
    number: '04',
    title: 'CELEBRATIONS & CULTURE',
    subtitle: 'Shared Gatherings & Student Voices',
    caption:
      'Youth forums, cultural programmes, and school-wide gatherings bring the entire Medha community together.',
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students collaborating and sharing ideas during a school leadership and cultural gathering',
    composition: 'panoramic-offset',
    width: 1200,
    height: 680,
  },
];

const PhotoStory = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const total = STORY_CHAPTERS.length;
  const activeChapter = STORY_CHAPTERS[activeIndex];
  const progressPercent = ((activeIndex + 1) / total) * 100;

  const goToChapter = useCallback(
    (nextIndex) => {
      if (nextIndex === activeIndex) return;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(nextIndex);
    },
    [activeIndex]
  );

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const slideVariants = {
    enter: (dir) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? 48 : -48, clipPath: 'inset(0% 8% 0% 8%)' },
    center: {
      opacity: 1,
      x: 0,
      clipPath: 'inset(0% 0% 0% 0%)',
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? -48 : 48,
            transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          },
  };

  return (
    <div
      className="cl-story-section"
      onKeyDown={handleKeyDown}
      aria-roledescription="interactive photo story"
      aria-label="Moments That Move — Interactive Photo Story"
    >
      <div className="container">
        <div className="cl-story-top-bar">
          <div>
            <span className="cl-editorial-kicker cl-kicker-gold">
              MOMENTS THAT MOVE
            </span>
            <h3 className="cl-story-heading">Chapters of Student Life</h3>
          </div>

          <div className="cl-story-controls">
            <div
              className="cl-story-numbers"
              role="tablist"
              aria-label="Photo story chapters"
            >
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`story-panel-${chapter.id}`}
                    id={`story-tab-${chapter.id}`}
                    onClick={() => goToChapter(idx)}
                    className={`cl-story-num-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="cl-story-num">{chapter.number}</span>
                    <span className="cl-story-num-label">{chapter.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="cl-story-arrows">
              <button
                type="button"
                onClick={handlePrev}
                className="cl-story-arrow-btn"
                aria-label="Previous chapter"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="cl-story-arrow-btn"
                aria-label="Next chapter"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Progress Indicator */}
        <div className="cl-story-progress-track" aria-hidden="true">
          <div
            className="cl-story-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Chapter Stage */}
        <div
          className="cl-story-stage"
          role="tabpanel"
          id={`story-panel-${activeChapter.id}`}
          aria-labelledby={`story-tab-${activeChapter.id}`}
          aria-live="polite"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeChapter.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className={`cl-story-layout cl-story-layout-${activeChapter.composition}`}
            >
              <div className="cl-story-media-frame">
                <img
                  src={activeChapter.image}
                  alt={activeChapter.alt}
                  className="cl-story-img"
                  loading="lazy"
                  width={activeChapter.width}
                  height={activeChapter.height}
                />
              </div>

              <div className="cl-story-copy">
                <span className="cl-story-chapter-index">
                  {activeChapter.number} — {activeChapter.subtitle}
                </span>
                <h4 className="cl-story-chapter-title">{activeChapter.title}</h4>
                <p className="cl-story-chapter-caption">{activeChapter.caption}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PhotoStory;
