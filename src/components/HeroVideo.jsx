import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../data/business';

import heroPoster from '../assets/images/hero-sahyadri.jpg';

export default function HeroVideo() {
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="hero" aria-label="AB Trekkers Hero">
      <div className="hero__media">
        <img
          src={heroPoster}
          alt="Aerial view of misty Sahyadri mountain ranges and historic hill fort in Maharashtra"
          className="hero__poster"
        />
        {!videoFailed && (
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroPoster}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            style={{ opacity: videoReady ? 1 : 0, transition: 'opacity 0.8s ease' }}
          >
            <source src={BUSINESS.heroVideoPath} type="video/mp4" />
          </video>
        )}
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <div className="hero__badge">
          <ShieldCheck size={14} />
          Maharashtra Tourism Registered
        </div>

        <h1 className="hero__title">
          EXPLORE THE 
        </h1>
        <h1 className="hero__title">
          UNEXPLORED. 
        </h1>

        <p className="hero__tagline">{BUSINESS.tagline}</p>

        <p className="hero__subtitle">
          Discover the hidden beauty of Sahyadri with AB Trekkers &amp; Adventure Services.
        </p>

        <p className="hero__desc">
          Explore ancient forts, mysterious jungles, breathtaking waterfalls and unforgettable mountain adventures.
        </p>

        <div className="hero__actions">
          <Link to="/destinations" className="btn btn-primary">
            Explore Treks <ArrowRight size={16} />
          </Link>
          <Link to="/upcoming-treks" className="btn btn-outline-light">
            Upcoming Adventures
          </Link>
        </div>
      </div>

      {/* <a href="#brand-intro" className="hero__scroll" aria-label="Scroll to introduction">
        <span>Scroll</span>
        <ChevronDown size={18} />
      </a> */}
    </section>
  );
}
