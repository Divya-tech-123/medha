import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, Star } from 'lucide-react';
import { testimonialsData } from '../data/schoolData';
import '../styles/Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-header is-centered">
          <span className="section-eyebrow">
            <MessageSquareQuote size={13} />
            <span>Parent Reflections</span>
          </span>
          <h2 className="section-title">{testimonialsData.heading}</h2>
          <p className="section-subtitle">{testimonialsData.subtitle}</p>
        </div>

        <div className="testimonials-bento-grid">
          {testimonialsData.quotes.map((item, idx) => (
            <motion.article
              key={item.id}
              className="testimonial-bento-card bento-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="testimonial-top-row">
                <div className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, s) => (
                    <Star key={s} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="testimonial-campus-pill">{item.campus}</span>
              </div>

              <blockquote className="testimonial-quote">
                “{item.quote}”
              </blockquote>

              <div className="testimonial-author-row">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="testimonial-avatar"
                  loading="lazy"
                />
                <div>
                  <h4 className="testimonial-author">{item.author}</h4>
                  <p className="testimonial-relation">{item.relation}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
