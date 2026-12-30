import React from 'react';
import { Link } from 'react-router-dom';
import RegistrationCard from '../components/RegistrationCard';
import heroImg from '../assets/images/hero-sahyadri.jpg';
import groupImg from '../assets/images/group-trek.jpg';
import raigadImg from '../assets/images/raigad.jpg';

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <img src={heroImg} alt="Sahyadri mountain ranges in mist" />
        <div className="container page-hero__content">
          <span className="eyebrow eyebrow--light">About Us</span>
          <h1 className="section-heading section-heading--light">AB Trekkers &amp; Adventure Services</h1>
          <p className="section-lead section-lead--light">
            14+ years exploring the natural beauty, historical heritage, and hidden trails of Maharashtra.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <div>
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-heading">Safe • Scenic • Offbeat</h2>
              <p style={{ color: '#55605A', marginBottom: '1rem' }}>
                AB Trekkers &amp; Adventure Services is an adventure and trekking organisation dedicated to exploring the natural beauty, historical heritage and hidden destinations of Maharashtra.
              </p>
              <p style={{ color: '#55605A', marginBottom: '1rem' }}>
                With over 14 years of experience exploring the Sahyadri mountain ranges, we provide professionally managed trekking expeditions, fort explorations, jungle treks, waterfall adventures, camping experiences and outdoor activities.
              </p>
              <p style={{ color: '#55605A', marginBottom: '1.75rem' }}>
                Our focus remains grounded in safety, memorable experiences, responsible tourism and discovering unexplored destinations across the Western Ghats.
              </p>
              <Link to="/destinations" className="btn btn-forest">Explore All Destinations</Link>
            </div>
            <div className="intro-media">
              <img src={groupImg} alt="AB Trekkers guided expedition group in the Sahyadri" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-media">
              <img src={raigadImg} alt="Historic arches of Raigad Fort" />
            </div>
            <div>
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="section-heading">Heritage Meets Responsible Travel</h2>
              <p style={{ color: '#55605A', marginBottom: '1rem' }}>
                Whether walking the ancient ramparts of Rajgad and Raigad or descending quietly through the dense forests of Vasota and Aadrai, we believe outdoor travel carries a duty of care toward both participants and fragile mountain ecosystems.
              </p>
              <p style={{ color: '#55605A' }}>
                Every expedition carries certified first-aid support in association with Red Cross Society, Pune, and follows structured Leave No Trace standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RegistrationCard />
    </>
  );
}
