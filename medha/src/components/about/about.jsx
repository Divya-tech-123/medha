import React from 'react';
import { ArrowRight } from 'lucide-react';

const ChapterThree = ({ data, onOpenEnquiry }) => (
  <article
    className="about-chapter-block about-chapter-03"
    aria-labelledby="chapter-three-heading"
  >
    <div className="about-card">
      <div className="ch3-layout">
        <div className="ch3-editorial-col">
          <span className="chapter-kicker">Chapter 03 — The Possibilities</span>

          <h3 id="chapter-three-heading" className="ch3-headline">
            <span className="ch3-headline-mask">
              <span className="ch3-headline-inner">Every child has a</span>
            </span>
            <span className="ch3-headline-mask">
              <span className="ch3-headline-inner ch3-accent-word">
                world of possibilities.
              </span>
            </span>
          </h3>

          <p className="ch3-concluding ch3-desc">
            At Medha International Schools, intellectual rigour meets creative
            curiosity — empowering every learner to grow with confidence,
            character, and purpose.
          </p>

          <div className="ch3-concluding">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="ch3-cta"
            >
              <span>Begin your child’s journey</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="ch3-photo-grid">
          <div className="ch3-photo ch3-photo-main">
            <img src={data.images.student} alt="Medha student" loading="lazy" />
          </div>
          <div className="ch3-photo ch3-photo-sub">
            <img src={data.images.classroom} alt="Classroom" loading="lazy" />
          </div>
          <div className="ch3-photo ch3-photo-sub">
            <img src={data.images.campus} alt="Campus" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  </article>
);

export default ChapterThree;