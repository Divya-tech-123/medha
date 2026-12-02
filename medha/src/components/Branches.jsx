import React from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight, Building } from 'lucide-react';
import { branchesData } from '../data/schoolData';
import '../styles/Branches.css';

const Branches = ({ onOpenEnquiry }) => {
  const campus = branchesData.campuses[0];

  return (
    <section className="branches-section" id="branches">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <MapPin size={13} />
            <span>Our Campus</span>
          </span>
          <h2 className="section-title">{branchesData.heading}</h2>
          <p className="section-subtitle">{branchesData.subtitle}</p>
        </div>

        <div className="branches-bento-grid">
          {/* Left: Campus Details Bento */}
          <div className="branch-info-card bento-card">
            <div className="branch-media-top">
              <img
                src={campus.image}
                alt={campus.name}
                className="branch-campus-img"
                loading="lazy"
              />
              <span className="branch-tag-pill">{campus.tag}</span>
            </div>

            <div className="branch-body">
              <div className="branch-grades-badge">
                <Building size={14} />
                <span>{campus.grades}</span>
              </div>
              <h3 className="branch-name">{campus.name}</h3>

              <div className="branch-meta-list">
                <div className="branch-meta-item">
                  <MapPin size={16} className="branch-icon" />
                  <div>
                    <strong>{campus.address}</strong>
                    <span>{campus.landmark}</span>
                  </div>
                </div>
                <div className="branch-meta-item">
                  <Phone size={16} className="branch-icon" />
                  <span>{campus.phone}</span>
                </div>
                <div className="branch-meta-item">
                  <Mail size={16} className="branch-icon" />
                  <span>{campus.email}</span>
                </div>
                <div className="branch-meta-item">
                  <Clock size={16} className="branch-icon" />
                  <span>{campus.timing}</span>
                </div>
              </div>

              <div className="branch-features-wrap">
                {campus.features.map((feat, idx) => (
                  <span key={idx} className="branch-feat-chip">
                    <CheckCircle2 size={13} />
                    {feat}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn-cobalt"
                style={{ width: '100%', marginTop: 'auto' }}
                onClick={onOpenEnquiry}
              >
                <span>Apply to Nizampet Campus</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right: Interactive Map Bento */}
          <div className="branch-map-card bento-card">
            <iframe
              title={`${campus.name} Location Map`}
              src={campus.mapEmbedUrl}
              className="branch-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Branches;
