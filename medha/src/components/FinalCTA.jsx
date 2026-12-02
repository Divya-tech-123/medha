import React from 'react';
import { ArrowRight, Sparkles, Calendar } from 'lucide-react';
import '../styles/FinalCTA.css';

const FinalCTA = ({ onOpenEnquiry }) => {
  const scrollToVisit = () => {
    const el = document.querySelector('#book-visit');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="final-cta-section" id="final-cta">
      <div className="container">
        <div className="final-cta-bento">
          <div className="final-cta-copy">
            <span className="final-cta-badge">
              <Sparkles size={14} />
              <span>Admissions Open 2026–27</span>
            </span>
            <h2>Give Your Child a Foundation Built for Tomorrow.</h2>
            <p>
              Limited seats per cohort to preserve our 15:1 student-to-mentor ratio. Begin your family’s journey with Medha International Schools today.
            </p>
          </div>

          <div className="final-cta-actions">
            <button
              type="button"
              className="final-cta-primary"
              onClick={onOpenEnquiry}
            >
              <span>Apply Online Now</span>
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="final-cta-secondary"
              onClick={scrollToVisit}
            >
              <Calendar size={16} />
              <span>Book a Campus Tour</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
