import React, { useState } from 'react';
import { Calendar, CheckCircle2, Phone, Clock, ArrowRight } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import '../styles/CampusVisit.css';

const CampusVisit = () => {
  const [form, setForm] = useState({
    parentName: '',
    phone: '',
    email: '',
    visitDate: '',
    grade: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="visit-section" id="book-visit">
      <div className="container">
        <div className="visit-bento-grid">
          {/* Left: Info Bento */}
          <div className="visit-info-card bento-card">
            <span className="section-eyebrow" style={{ alignSelf: 'flex-start' }}>
              <Calendar size={13} />
              <span>Book a Campus Visit</span>
            </span>
            <h2 className="section-title">Experience Medha in Person.</h2>
            <p className="section-subtitle">
              Walk through our smart classrooms, STEM laboratories, and sports arenas while meeting our admissions counsellors one-on-one.
            </p>

            <div className="visit-checklist">
              <div className="visit-check-item">
                <CheckCircle2 size={17} />
                <span>Guided 45-minute tour of classrooms & labs</span>
              </div>
              <div className="visit-check-item">
                <CheckCircle2 size={17} />
                <span>Meet our Academic Coordinator & Principal</span>
              </div>
              <div className="visit-check-item">
                <CheckCircle2 size={17} />
                <span>Transparent fee & curriculum walkthrough</span>
              </div>
            </div>

            <div className="visit-direct-box">
              <div>
                <span className="visit-direct-label">
                  <Phone size={14} /> Admissions Desk
                </span>
                <strong>{schoolInfo.phone}</strong>
              </div>
              <div>
                <span className="visit-direct-label">
                  <Clock size={14} /> Visiting Hours
                </span>
                <strong>{schoolInfo.workingHours}</strong>
              </div>
            </div>
          </div>

          {/* Right: Booking Form Bento */}
          <div className="visit-form-card bento-card">
            {submitted ? (
              <div className="visit-success-state">
                <div className="visit-success-icon">
                  <CheckCircle2 size={32} />
                </div>
                <h3>Campus Visit Requested!</h3>
                <p>
                  Thank you, <strong>{form.parentName || 'Parent'}</strong>. Our admissions team will confirm your visit slot shortly via {form.phone}.
                </p>
                <button
                  type="button"
                  className="btn-outline-slate"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ parentName: '', phone: '', email: '', visitDate: '', grade: '' });
                  }}
                >
                  Book Another Visit
                </button>
              </div>
            ) : (
              <form className="visit-form" onSubmit={handleSubmit}>
                <h3>Schedule Your Visit</h3>
                <p className="visit-form-sub">Select a convenient date and our team will welcome your family.</p>

                <div className="visit-form-row">
                  <label className="visit-field">
                    <span>Parent / Guardian Name *</span>
                    <input
                      type="text"
                      name="parentName"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={form.parentName}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="visit-field">
                    <span>Mobile Number *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="visit-form-row">
                  <label className="visit-field">
                    <span>Email Address *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="visit-field">
                    <span>Preferred Visit Date *</span>
                    <input
                      type="date"
                      name="visitDate"
                      required
                      value={form.visitDate}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <label className="visit-field">
                  <span>Grade Applying For *</span>
                  <select name="grade" required value={form.grade} onChange={handleChange}>
                    <option value="">Select Grade</option>
                    <option value="Pre-Primary">Pre-Primary (Nursery, LKG, UKG)</option>
                    <option value="Primary">Primary (Grades I – V)</option>
                    <option value="Middle">Middle School (Grades VI – VIII)</option>
                    <option value="Secondary">Secondary & Senior Secondary (Grades IX – XII)</option>
                  </select>
                </label>

                <button type="submit" className="btn-cobalt" style={{ width: '100%' }}>
                  <span>Confirm Campus Visit</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusVisit;
