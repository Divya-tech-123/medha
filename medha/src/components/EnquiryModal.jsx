import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import '../styles/EnquiryModal.css';

const EnquiryModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    phone: '',
    email: '',
    grade: '',
    source: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep1 = () => {
    const errs = {};
    if (!formData.parentName.trim()) errs.parentName = 'Parent name is required';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      errs.phone = 'Enter a valid 10-digit number';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Enter a valid email address';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs = {};
    if (!formData.grade) errs.grade = 'Please select a grade';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep2()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setSubmitted(false);
      setErrors({});
      setFormData({
        parentName: '',
        childName: '',
        phone: '',
        email: '',
        grade: '',
        source: '',
        message: ''
      });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="enquiry-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="enquiry-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="enquiry-modal-header">
              <div>
                <span className="section-eyebrow" style={{ marginBottom: 8 }}>
                  <Sparkles size={13} />
                  <span>{schoolInfo.admissionsSession}</span>
                </span>
                <h3>Admissions Enquiry</h3>
              </div>
              <button
                type="button"
                className="enquiry-close-btn"
                onClick={handleClose}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {submitted ? (
              <div className="enquiry-success">
                <div className="enquiry-success-icon">
                  <CheckCircle2 size={32} />
                </div>
                <h4>Application Enquiry Received!</h4>
                <p>
                  Thank you, <strong>{formData.parentName}</strong>. Our admissions counsellor will reach out to <strong>{formData.phone}</strong> within 24 hours.
                </p>
                <button type="button" className="btn-cobalt" onClick={handleClose}>
                  Done
                </button>
              </div>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit}>
                <div className="enquiry-step-bar">
                  <span className={step === 1 ? 'is-active' : 'is-done'}>1. Parent Details</span>
                  <span className={step === 2 ? 'is-active' : ''}>2. Student & Grade</span>
                </div>

                {step === 1 ? (
                  <div className="enquiry-fields">
                    <label className="enquiry-field">
                      <span>Parent / Guardian Name *</span>
                      <input
                        type="text"
                        placeholder="Full name"
                        value={formData.parentName}
                        onChange={(e) => updateField('parentName', e.target.value)}
                      />
                      {errors.parentName && <em className="enquiry-err">{errors.parentName}</em>}
                    </label>

                    <label className="enquiry-field">
                      <span>Mobile Number *</span>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                      />
                      {errors.phone && <em className="enquiry-err">{errors.phone}</em>}
                    </label>

                    <label className="enquiry-field">
                      <span>Email Address *</span>
                      <input
                        type="email"
                        placeholder="parent@example.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                      />
                      {errors.email && <em className="enquiry-err">{errors.email}</em>}
                    </label>

                    <button
                      type="button"
                      className="btn-cobalt"
                      style={{ width: '100%', marginTop: 6 }}
                      onClick={handleNext}
                    >
                      <span>Continue to Student Details</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="enquiry-fields">
                    <label className="enquiry-field">
                      <span>Student Name</span>
                      <input
                        type="text"
                        placeholder="Child's full name"
                        value={formData.childName}
                        onChange={(e) => updateField('childName', e.target.value)}
                      />
                    </label>

                    <label className="enquiry-field">
                      <span>Grade Applying For *</span>
                      <select
                        value={formData.grade}
                        onChange={(e) => updateField('grade', e.target.value)}
                      >
                        <option value="">Select Grade</option>
                        <option value="Nursery / LKG / UKG">Pre-Primary (Nursery / LKG / UKG)</option>
                        <option value="Grades I - V">Primary (Grades I – V)</option>
                        <option value="Grades VI - VIII">Middle School (Grades VI – VIII)</option>
                        <option value="Grades IX - XII">Secondary & Senior Secondary (Grades IX – XII)</option>
                      </select>
                      {errors.grade && <em className="enquiry-err">{errors.grade}</em>}
                    </label>

                    <label className="enquiry-field">
                      <span>Questions or Notes (Optional)</span>
                      <textarea
                        rows={3}
                        placeholder="Transport route, curriculum questions, etc."
                        value={formData.message}
                        onChange={(e) => updateField('message', e.target.value)}
                      />
                    </label>

                    <div className="enquiry-btn-row">
                      <button
                        type="button"
                        className="btn-outline-slate"
                        onClick={() => setStep(1)}
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="btn-cobalt"
                        disabled={submitting}
                        style={{ flex: 1 }}
                      >
                        <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="enquiry-trust-note">
                  <ShieldCheck size={14} />
                  <span>Your details are kept confidential by the MITS Admissions Desk.</span>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EnquiryModal;
