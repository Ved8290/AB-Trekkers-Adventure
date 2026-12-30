import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Instagram, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="navbar__brand" style={{ marginBottom: '1.1rem' }}>
              <span className="navbar__logo-main" style={{ fontSize: '1.25rem' }}>{BUSINESS.shortName}</span>
              <span className="navbar__logo-sub">{BUSINESS.subLabel}</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '320px', color: 'rgba(246,244,236,0.72)' }}>
              {BUSINESS.tagline}. Over 14 years of professionally managed trekking expeditions, fort explorations, jungle treks, and outdoor adventures across Maharashtra.
            </p>
            <p style={{ fontSize: '0.78rem', marginTop: '1rem', color: '#D8C9AA' }}>
              DoT Cert. No.: {BUSINESS.certificateNo}
            </p>
          </div>

          <div>
            <h4 className="footer__heading">Navigation</h4>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/experiences">Experiences</Link></li>
              <li><Link to="/destinations">Destinations</Link></li>
              <li><Link to="/upcoming-treks">Upcoming Treks</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/safety">Safety</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Adventures</h4>
            <ul className="footer__links">
              <li><Link to="/treks/rajgad-fort">Rajgad Fort</Link></li>
              <li><Link to="/treks/vasota">Vasota Jungle Trek</Link></li>
              <li><Link to="/treks/kalsubai">Kalsubai Peak</Link></li>
              <li><Link to="/treks/harishchandragad">Harishchandragad</Link></li>
              <li><Link to="/treks/raigad">Raigad Study Tour</Link></li>
              <li><Link to="/treks/tailbaila">Tailbaila Climbing</Link></li>
              <li><Link to="/treks/stargazing-camping">Stargazing Camping</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Connect</h4>
            <ul className="footer__links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Phone size={15} color="#D8C9AA" />
                <a href={`tel:${BUSINESS.phoneRaw}`}>{BUSINESS.phoneDisplay}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Instagram size={15} color="#D8C9AA" />
                <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">
                  {BUSINESS.instagramHandle}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <MapPin size={15} color="#D8C9AA" />
                <span>{BUSINESS.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div>
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </div>
          <div className="footer__credit">
            Designed &amp; Developed by{' '}
            <a
              href={BUSINESS.developer.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ved Mahajan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
