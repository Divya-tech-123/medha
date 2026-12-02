import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WhyChooseMedha from '../components/WhyChooseMedha';
import Academics from '../components/Academics';
import CampusLife from '../components/CampusLife';
import Facilities from '../components/Facilities';
import Achievements from '../components/Achievements';
import Testimonials from '../components/Testimonials';
import Branches from '../components/Branches';
import Admissions from '../components/Admissions';
import CampusVisit from '../components/CampusVisit';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import EnquiryModal from '../components/EnquiryModal';

const Home = () => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const openEnquiry = () => setEnquiryOpen(true);
  const closeEnquiry = () => setEnquiryOpen(false);

  return (
    <div className="home-page">
      {/* Sticky Navigation */}
      <Navbar onOpenEnquiry={openEnquiry} />

      {/* Section 01 — Cinematic Hero */}
      <Hero onOpenEnquiry={openEnquiry} />

      {/* Section 03 — Why Choose Medha */}
      <WhyChooseMedha onOpenEnquiry={openEnquiry} />

      {/* Section 04 — Academics & Curriculum */}
      <Academics onOpenEnquiry={openEnquiry} />

      {/* Section 05 — Campus Life Gallery */}
      <CampusLife />

      {/* Section 06 — Facilities & Learning Environment */}
      <Facilities onOpenEnquiry={openEnquiry} />

      {/* Section 07 — Achievements & Excellence */}
      <Achievements />

      {/* Section 08 — Testimonials */}
      <Testimonials />

      {/* Section 09 — Our Branches / Campus Location */}
      <Branches onOpenEnquiry={openEnquiry} />

      {/* Section 10 — Admissions Journey */}
      <Admissions onOpenEnquiry={openEnquiry} />

      {/* Section 11 — Book a Campus Visit */}
      <CampusVisit />

      {/* Section 12 — Final CTA */}
      <FinalCTA onOpenEnquiry={openEnquiry} />

      {/* Section 13 — Premium Footer */}
      <Footer onOpenEnquiry={openEnquiry} />

      {/* Global Enquiry Modal */}
      <EnquiryModal isOpen={enquiryOpen} onClose={closeEnquiry} />
    </div>
  );
};

export default Home;
