import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/gsap';

const JOURNAL_MOMENTS = [
  {
    number: '01',
    caption: 'LEARNING TOGETHER',
    note: 'Young learners collaborating over hands-on classroom activities.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students collaborating together at a classroom table with learning materials',
    variant: 'landscape',
    revealType: 'center',
    width: 1200,
    height: 800,
  },
  {
    number: '02',
    caption: 'A MOMENT OF DISCOVERY',
    note: 'Testing ideas and building scientific curiosity with real apparatus.',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80',
    alt: 'Student exploring scientific apparatus and hands-on lab work',
    variant: 'vertical',
    revealType: 'horizontal',
    width: 900,
    height: 1200,
  },
  {
    number: '03',
    caption: 'MEMORIES IN THE MAKING',
    note: 'Quiet hours among shelves of stories, reflection, and shared reading.',
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
    alt: 'School library shelves filled with books for student reading and research',
    variant: 'square-small',
    revealType: 'expand',
    width: 900,
    height: 750,
  },
  {
    number: '04',
    caption: 'THE JOY OF PARTICIPATION',
    note: 'Guided classroom conversations where every student’s voice is heard.',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    alt: 'Educator guiding students in an interactive classroom discussion',
    variant: 'offset-small',
    revealType: 'layer',
    width: 900,
    height: 620,
  },
];

const REVEAL_FROM_MAP = {
  center: { clipPath: 'inset(0% 50% 0% 50%)', scale: 1.05 },
  horizontal: { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.04 },
  expand: { clipPath: 'inset(16% 12% 16% 12%)', scale: 1.08 },
  layer: { clipPath: 'inset(100% 0% 0% 0%)', y: 36, scale: 1.03 },
};

const PhotoJournal = () => {
  const journalRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const container = journalRef.current;
    if (!container || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const frame = el.querySelector('.cl-journal-media');
        const meta = el.querySelector('.cl-journal-meta');
        const revealType = JOURNAL_MOMENTS[idx].revealType;
        const fromVars = REVEAL_FROM_MAP[revealType] || REVEAL_FROM_MAP.center;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        });

        tl.fromTo(
          frame,
          fromVars,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
          }
        ).fromTo(
          meta,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.45'
        );
      });
    }, journalRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={journalRef} className="cl-journal-section">
      <div className="container">
        <div className="cl-journal-intro">
          <span className="cl-editorial-kicker">EVERYDAY MOMENTS</span>
          <h3 className="cl-journal-heading">The Photo Journal</h3>
        </div>

        <div className="cl-journal-composition">
          {JOURNAL_MOMENTS.map((moment, idx) => (
            <figure
              key={moment.number}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`cl-journal-item cl-journal-${moment.variant}`}
            >
              <div className="cl-journal-media-wrap">
                <div className="cl-journal-media">
                  <img
                    src={moment.image}
                    alt={moment.alt}
                    className="cl-journal-img"
                    loading="lazy"
                    width={moment.width}
                    height={moment.height}
                  />
                </div>
              </div>

              <figcaption className="cl-journal-meta">
                <span className="cl-journal-number">{moment.number}</span>
                <div className="cl-journal-caption-block">
                  <span className="cl-journal-caption">{moment.caption}</span>
                  <p className="cl-journal-note">{moment.note}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoJournal;
