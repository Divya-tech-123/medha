import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import '../styles/Footer.css';

const Footer = ({ onOpenEnquiry }) => {
  const quickLinks = [
    { name: 'Why Medha', href: '#why-medha' },
    { name: 'Academic Curriculum', href: '#academics' },
    { name: 'Campus Life', href: '#campus-life' },
    { name: 'Campus Facilities', href: '#facilities' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Parent Testimonials', href: '#testimonials' }
  ];

  const admissionsLinks = [
    { name: 'Admissions 2026–27', href: '#admissions' },
    { name: 'Our Nizampet Campus', href: '#branches' },
    { name: 'Book a Campus Visit', href: '#book-visit' },
    { name: 'Online Enquiry Form', action: onOpenEnquiry }
  ];

  const socialLinks = [
    { Icon: Facebook, href: '#footer', label: 'Facebook' },
    { Icon: Instagram, href: '#footer', label: 'Instagram' },
    { Icon: Youtube, href: '#footer', label: 'YouTube' },
    { Icon: Twitter, href: '#footer', label: 'Twitter' },
    { Icon: Linkedin, href: '#footer', label: 'LinkedIn' }
  ];

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <a
              href="#hero"
              className="footer-logo-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#hero');
              }}
            >
              <img src="/logo.svg" alt="Medha International Schools" className="footer-logo" />
            </a>
            <p className="footer-desc">
              Medha International Schools (MITS) is a progressive CBSE-affiliated institution in Nizampet, Hyderabad — nurturing curious, ethical, and globally ready learners from Pre-KG to Grade XII.
            </p>
            <div className="footer-cbse-badge">
              <ShieldCheck size={15} />
              <span>{schoolInfo.cbseAffiliationNotice}</span>
            </div>
            <div className="footer-socials">
              {socialLinks.map(({ Icon, href, label }) => (
                <a key={label} href={href} className="footer-social-btn" aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div className="footer-links-col">
            <h4>Explore</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions Links */}
          <div className="footer-links-col">
            <h4>Admissions</h4>
            <ul>
              {admissionsLinks.map((link) => (
                <li key={link.name}>
                  {link.action ? (
                    <button type="button" className="footer-link-btn" onClick={link.action}>
                      <span>{link.name}</span>
                      <ArrowRight size={13} />
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-contact-col">
            <h4>Contact Campus</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>Road No. 3, KTR Colony, Nizampet, Hyderabad – 500090</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={16} />
                <span>{schoolInfo.phone} / {schoolInfo.secondaryPhone}</span>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} />
                <span>{schoolInfo.admissionsEmail}</span>
              </div>
              <div className="footer-contact-item">
                <Clock size={16} />
                <span>{schoolInfo.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {schoolInfo.name}. All rights reserved.</p>
          <p>{schoolInfo.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
