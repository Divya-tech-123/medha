import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Phone,
  Mail,
  ArrowRight,
  ChevronDown,
  BookOpen,
  GraduationCap,
  FlaskConical,
  Sparkles,
  Compass,
  Users,
  Calendar,
  ShieldCheck,
  Lightbulb
} from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import '../styles/Navbar.css';

const NAV_ITEMS = [
  { id: 'why-medha', label: 'Why Medha', href: '#why-medha', hasMenu: true },
  { id: 'academics', label: 'Academics', href: '#academics', hasMenu: true },
  { id: 'campus-life', label: 'Campus Life', href: '#campus-life' },
  { id: 'facilities', label: 'Facilities', href: '#facilities' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'admissions', label: 'Admissions', href: '#admissions' }
];

const MEGA_MENUS = {
  'why-medha': {
    eyebrow: 'The Medha Advantage',
    title: 'Built Around Every Learner',
    items: [
      { title: 'Holistic Learning', desc: 'STEM, arts & social-emotional growth.', href: '#why-medha', icon: Lightbulb },
      { title: 'Experienced Educators', desc: 'Certified CBSE scholars & mentors.', href: '#why-medha', icon: Users },
      { title: '15:1 Individual Attention', desc: 'Personalized pacing & growth tracking.', href: '#why-medha', icon: ShieldCheck },
      { title: 'Future-Ready Skills', desc: 'Coding, robotics, AI & Model UN.', href: '#why-medha', icon: Compass }
    ]
  },
  academics: {
    eyebrow: 'CBSE & NEP 2020',
    title: 'Curricular Pathway (Pre-KG to XII)',
    items: [
      { title: 'Pre-Primary Wing', desc: 'Nursery, LKG & UKG · Ages 3–6', href: '#academics', icon: Sparkles },
      { title: 'Primary School', desc: 'Grades I to V · Ages 6–11', href: '#academics', icon: BookOpen },
      { title: 'Middle School', desc: 'Grades VI to VIII · Ages 11–14', href: '#academics', icon: FlaskConical },
      { title: 'Senior Secondary', desc: 'Grades IX to XII · Ages 14–18', href: '#academics', icon: GraduationCap }
    ]
  }
};

const Navbar = ({ onOpenEnquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMouseEnter = (id) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMenu(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => setActiveMenu(null), 150);
  };

  const handleNavClick = (href) => {
    setActiveMenu(null);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`floating-navbar-wrap ${scrolled ? 'is-scrolled' : ''}`}
      onMouseLeave={handleMouseLeave}
    >
      <div className="floating-nav-shell">
        {/* Left: Brand Logo */}
        <a
          href="#hero"
          className="fnav-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
        >
          <img src="/logo.svg" alt="Medha International Schools" className="fnav-logo" />
        </a>

        {/* Center: Segmented Navigation Pill */}
        <nav className="fnav-center-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isOpen = activeMenu === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`fnav-link ${isOpen ? 'is-active' : ''}`}
                onMouseEnter={() => (item.hasMenu ? handleMouseEnter(item.id) : setActiveMenu(null))}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                <span>{item.label}</span>
                {item.hasMenu && (
                  <ChevronDown size={13} className={`fnav-chevron ${isOpen ? 'is-rotated' : ''}`} />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="fnav-actions">
          <a
            href="#book-visit"
            className="fnav-visit-btn"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#book-visit');
            }}
          >
            <Calendar size={14} />
            <span>Visit</span>
          </a>

          <button
            type="button"
            className="btn-cobalt fnav-apply-btn"
            onClick={onOpenEnquiry}
          >
            <span>Apply</span>
            <ArrowRight size={14} />
          </button>

          <button
            type="button"
            className="fnav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Floating Popover Mega Menu */}
      <AnimatePresence>
        {activeMenu && MEGA_MENUS[activeMenu] && (
          <motion.div
            className="fnav-popover"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => handleMouseEnter(activeMenu)}
          >
            <div className="fnav-popover-head">
              <span className="section-eyebrow" style={{ marginBottom: 4 }}>
                {MEGA_MENUS[activeMenu].eyebrow}
              </span>
              <h3>{MEGA_MENUS[activeMenu].title}</h3>
            </div>

            <div className="fnav-popover-grid">
              {MEGA_MENUS[activeMenu].items.map((sub) => {
                const Icon = sub.icon;
                return (
                  <a
                    key={sub.title}
                    href={sub.href}
                    className="fnav-popover-card"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(sub.href);
                    }}
                  >
                    <div className="fnav-popover-icon">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h4>{sub.title}</h4>
                      <p>{sub.desc}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fnav-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="fnav-mobile-links">
              {[...NAV_ITEMS, { id: 'branches', label: 'Campus', href: '#branches' }, { id: 'book-visit', label: 'Book a Visit', href: '#book-visit' }].map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="fnav-mobile-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={16} />
                </a>
              ))}
            </div>

            <div className="fnav-mobile-footer">
              <button
                type="button"
                className="btn-cobalt"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
              >
                <span>Apply for Admissions 2026–27</span>
                <ArrowRight size={16} />
              </button>
              <div className="fnav-mobile-contacts">
                <a href={`tel:${schoolInfo.phone.replace(/\s+/g, '')}`}>
                  <Phone size={14} /> {schoolInfo.phone}
                </a>
                <a href={`mailto:${schoolInfo.admissionsEmail}`}>
                  <Mail size={14} /> {schoolInfo.admissionsEmail}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
