import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ClipboardCheck,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Compass,
  FileText,
  Users,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { admissionsData } from '../data/schoolData';
import '../styles/Admissions.css';

const STEP_ICONS = [MessageSquare, Compass, FileText, Users, CheckCircle2];

const Admissions = ({ onOpenEnquiry }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = admissionsData.steps[activeIdx];
  const ActiveIcon = STEP_ICONS[activeIdx] || ClipboardCheck;
  const progressPercent = (activeIdx / (admissionsData.steps.length - 1)) * 100;

  return (
    <section className="admissions-section" id="admissions">
      <div className="container">
        <div className="adm-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">
              <ClipboardCheck size={13} />
              <span>Admissions Process</span>
            </span>
            <h2 className="section-title">{admissionsData.heading}</h2>
            <p className="section-subtitle">{admissionsData.subtitle}</p>
          </div>

          <button
            type="button"
            className="btn-cobalt"
            onClick={onOpenEnquiry}
          >
            <span>Start Online Application</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Horizontal Animated Journey Track */}
        <div className="adm-track-wrapper">
          <div className="adm-track-rail" aria-hidden="true">
            <motion.div
              className="adm-track-fill"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="adm-track-nodes">
            {admissionsData.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx] || ClipboardCheck;
              const isCompleted = idx <= activeIdx;
              const isCurrent = idx === activeIdx;

              return (
                <button
                  key={step.number}
                  type="button"
                  className={`adm-node-btn ${isCompleted ? 'is-reached' : ''} ${isCurrent ? 'is-current' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="adm-node-circle">
                    <Icon size={16} />
                  </span>
                  <span className="adm-node-meta">
                    <span className="adm-node-step">Step {step.number}</span>
                    <span className="adm-node-label">{step.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Interactive Detail Stage */}
        <div className="adm-stage-grid">
          {/* Left: Compact Step Selector List */}
          <div className="adm-step-list">
            {admissionsData.steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  className={`adm-list-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="adm-list-num">{step.number}</span>
                  <span className="adm-list-title">{step.title}</span>
                  <ChevronRight size={16} className="adm-list-arrow" />
                </button>
              );
            })}
          </div>

          {/* Right: Animated Cobalt Spotlight Card */}
          <div className="adm-spotlight-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                className="adm-spotlight-inner"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="adm-watermark" aria-hidden="true">
                  {activeStep.number}
                </span>

                <div className="adm-spot-top">
                  <div className="adm-spot-icon">
                    <ActiveIcon size={22} />
                  </div>
                  <span className="adm-spot-badge">
                    Step {activeStep.number} of 0{admissionsData.steps.length}
                  </span>
                </div>

                <h3>{activeStep.title}</h3>
                <p>{activeStep.desc}</p>

                <div className="adm-spot-actions">
                  {activeIdx < admissionsData.steps.length - 1 ? (
                    <button
                      type="button"
                      className="adm-next-btn"
                      onClick={() => setActiveIdx((prev) => prev + 1)}
                    >
                      <span>Next: {admissionsData.steps[activeIdx + 1].title}</span>
                      <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="adm-next-btn"
                      onClick={onOpenEnquiry}
                    >
                      <span>Begin Application Now</span>
                      <ArrowRight size={15} />
                    </button>
                  )}

                  <span className="adm-notice-inline">
                    <Sparkles size={14} />
                    <span>15:1 Mentor Ratio · 2026–27 Open</span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
