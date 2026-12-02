import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { heroData } from '../data/schoolData';
import '../styles/Hero.css';

const HERO_TEXT_VISIBLE_MS = 3500;

const Hero = ({ onOpenEnquiry }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [showHeroText, setShowHeroText] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHeroText(false);
    }, HERO_TEXT_VISIBLE_MS);

    return () => clearTimeout(timer);
  }, []);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const scrollToWhy = () => {
    const el = document.querySelector('#why-medha');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-video-stage">
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
        >
          <source src={heroData.videoUrl} type="video/mp4" />
        </video>
        <div
          className={`hero-contrast-scrim${showHeroText ? '' : ' is-faded'}`}
          aria-hidden="true"
        />
      </div>

      <div className="container hero-center-layer">
        <AnimatePresence>
          {showHeroText && (
            <motion.div
              className="hero-center-content"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="hero-pill-badge">
                <Sparkles size={13} />
                <span>{heroData.badge}</span>
              </span>

              <h1 className="hero-main-title">{heroData.headline}</h1>
              {heroData.subheadline && (
                <p className="hero-main-sub">{heroData.subheadline}</p>
              )}

              <div className="hero-cta-group">
                <button
                  type="button"
                  className="btn-cobalt"
                  onClick={onOpenEnquiry}
                >
                  <span>{heroData.ctaPrimary}</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="hero-ghost-btn"
                  onClick={scrollToWhy}
                >
                  <span>{heroData.ctaSecondary}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className="hero-sound-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          title={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </section>
  );
};

export default Hero;
