import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  ShieldCheck,
  Award,
  HeartPulse,
  Map,
  Users,
  Calendar,
  Clock,
  Mountain,
  MapPin,
  MessageCircle
} from 'lucide-react';
import HeroVideo from '../components/HeroVideo';
import RegistrationCard from '../components/RegistrationCard';
import Lightbox from '../components/Lightbox';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import { EXPERIENCES } from '../data/experiences';
import { DESTINATIONS, DESTINATION_CATEGORIES } from '../data/destinations';
import { UPCOMING_TREKS } from '../data/upcomingTreks';
import { GALLERY_ITEMS } from '../data/gallery';

import rajgadTornaImg from '../assets/images/rajgad-torna.jpg';
import vasotaImg from '../assets/images/vasota.jpg';
import groupImg from '../assets/images/group-trek.jpg';

const WHY_CHOOSE = [
  { icon: Award, title: '14+ Years Experience', desc: 'Over a decade and a half navigating the forts, forests, and ridges of the Sahyadri ranges.' },
  { icon: ShieldCheck, title: 'Maharashtra Tourism Registered', desc: `Registered with the Directorate of Tourism, Government of Maharashtra (${BUSINESS.certificateNo}).` },
  { icon: Compass, title: 'Experienced Trek Leaders', desc: 'Dedicated leaders who prioritise route awareness, pacing, and group cohesion on every trail.' },
  { icon: HeartPulse, title: 'Certified First-Aid Support', desc: 'Certified first-aid support carried on expeditions in association with Red Cross Society, Pune.' },
  { icon: Map, title: 'Offbeat Destinations', desc: 'Thoughtfully curated trails spanning classic forts, hidden monsoon jungles, and dark-sky campsites.' },
  { icon: Users, title: 'Organised Trekking Batches', desc: 'Clear communication, pre-trek briefings, and responsible tourism standards on every departure.' }
];

export default function HomePage({ onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredDestinations =
    activeCategory === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === activeCategory);

  const homeGallery = GALLERY_ITEMS.slice(0, 12);

  return (
    <>
      {/* 1. Hero Section */}
      <HeroVideo />

      {/* 2. Brand Introduction */}
      <section className="section" id="brand-intro">
        <div className="container">
          <div className="intro-grid">
            <div>
              <span className="eyebrow">About AB Trekkers</span>
              <h2 className="section-heading">
                More Than Just a Trek.<br />
                <span className="editorial-serif" style={{ color: '#173D32' }}>It&apos;s an Experience.</span>
              </h2>
              <p style={{ color: '#55605A', marginBottom: '1rem', fontSize: '1.05rem' }}>
                At AB Trekkers, every journey is an opportunity to discover something extraordinary.
              </p>
              <p style={{ color: '#55605A', marginBottom: '1.5rem' }}>
                From ancient hill forts and hidden jungle trails to breathtaking waterfalls and unforgettable nights under the stars, we bring people closer to nature, history and adventure.
              </p>
              <Link to="/about" className="text-link">
                Read Our Story <ArrowRight size={15} />
              </Link>

              <div className="stats-row">
                <div>
                  <div className="stat-item__value">14+ Years</div>
                  <div className="stat-item__label">Sahyadri Experience</div>
                </div>
                <div>
                  <div className="stat-item__value">DoT Registered</div>
                  <div className="stat-item__label">Govt. of Maharashtra</div>
                </div>
                <div>
                  <div className="stat-item__value">Multiple</div>
                  <div className="stat-item__label">Adventure Experiences</div>
                </div>
              </div>
            </div>

            <div className="intro-media">
              <img
                src={rajgadTornaImg}
                alt="Trekkers traversing the scenic green Sahyadri mountain ridge connecting Rajgad and Torna"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Experiences */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">What We Offer</span>
              <h2 className="section-heading">Our Experiences</h2>
              <p className="section-lead">
                Professionally managed outdoor journeys designed around safety, heritage, and raw Western Ghats wilderness.
              </p>
            </div>
            <Link to="/experiences" className="btn btn-outline-dark">
              View All Experiences
            </Link>
          </div>

          <div className="exp-grid">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="exp-card">
                <div className="exp-card__img">
                  <img src={exp.image} alt={exp.alt} loading="lazy" />
                </div>
                <div className="exp-card__body">
                  <h3 className="exp-card__title">{exp.title}</h3>
                  <p className="exp-card__desc">{exp.description}</p>
                  <Link
                    to={exp.filterCategory === 'All' ? '/destinations' : `/destinations?category=${encodeURIComponent(exp.filterCategory)}`}
                    className="text-link"
                  >
                    Explore More <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Destinations */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Destinations</span>
              <h2 className="section-heading">Discover the Sahyadri</h2>
              <p className="section-lead">
                Explore 16 iconic forts, dense monsoon jungles, dramatic waterfalls, rock faces, and dark-sky campsites across Maharashtra.
              </p>
            </div>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Destination categories">
            {DESTINATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-btn ${activeCategory === cat ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="dest-grid">
            {filteredDestinations.map((dest) => (
              <Link key={dest.slug} to={`/treks/${dest.slug}`} className="dest-card">
                <img src={dest.image} alt={dest.alt} loading="lazy" />
                <div className="dest-card__overlay">
                  <span className="dest-card__cat">{dest.category}</span>
                  <h3 className="dest-card__title">{dest.name}</h3>
                  <span className="dest-card__region">{dest.region}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Signature Experience: Vasota */}
      <section className="signature-banner" aria-label="Signature Experience: Vasota Fort Jungle Trek">
        <img
          src={vasotaImg}
          alt="Calm emerald waters of Shivsagar Lake surrounded by the misty forested mountains of Vasota Fort"
          loading="lazy"
        />
        <div className="signature-banner__overlay" />
        <div className="container signature-banner__content">
          <span className="eyebrow eyebrow--light">Signature Experience</span>
          <h2 className="section-heading section-heading--light">
            Vasota Fort Jungle Trek
          </h2>
          <p className="section-lead section-lead--light" style={{ marginBottom: '0.9rem' }}>
            Explore one of the most exciting jungle trekking experiences in Maharashtra. Discover dense forest trails, enjoy a boat ride across Shivsagar Lake and explore the historic Vasota Fort.
          </p>
          <p style={{ color: '#D8C9AA', fontSize: '0.95rem', marginBottom: '2rem', fontWeight: 500 }}>
            Additional experience: Lakeside camping on selected batches.
          </p>
          <Link to="/treks/vasota" className="btn btn-primary">
            Explore Vasota <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 6. Why Choose AB Trekkers */}
      <section className="section section--alt">
        <div className="container">
          <div style={{ maxWidth: 640, marginBottom: '3rem' }}>
            <span className="eyebrow">Why Travel With Us</span>
            <h2 className="section-heading">Why Choose AB Trekkers?</h2>
          </div>

          <div className="trust-grid">
            {WHY_CHOOSE.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="trust-card">
                <div className="trust-card__icon">
                  <Icon size={22} />
                </div>
                <h3 className="trust-card__title">{title}</h3>
                <p className="trust-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Upcoming Treks */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Upcoming Schedule</span>
              <h2 className="section-heading">Your Next Adventure Starts Here.</h2>
              <p className="section-lead">
                Live dates, batch pricing, and seat availability are updated directly on WhatsApp. Enquire below for the next open departure.
              </p>
            </div>
            <Link to="/upcoming-treks" className="btn btn-outline-dark">
              View All Upcoming Treks
            </Link>
          </div>

          <div className="event-grid">
            {UPCOMING_TREKS.slice(0, 3).map((ev) => (
              <article key={ev.id} className="event-card">
                <div className="event-card__img">
                  <img src={ev.image} alt={ev.trekName} loading="lazy" />
                  <span className="event-card__pill">{ev.category}</span>
                </div>
                <div className="event-card__body">
                  <h3 style={{ fontSize: '1.2rem' }}>{ev.trekName}</h3>
                  <p style={{ fontSize: '0.88rem', color: '#55605A', marginTop: '0.25rem' }}>{ev.destination}</p>

                  <div className="event-card__meta">
                    <span className="event-card__meta-item"><Calendar size={14} /> {ev.date}</span>
                    <span className="event-card__meta-item"><Mountain size={14} /> {ev.difficulty}</span>
                    <span className="event-card__meta-item"><Clock size={14} /> {ev.duration}</span>
                    <span className="event-card__meta-item"><MapPin size={14} /> Pune Pickup</span>
                  </div>

                  <div className="event-card__foot">
                    <div>
                      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#55605A' }}>Fee &amp; Seats</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: '#173D32' }}>{ev.price}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-forest"
                      style={{ padding: '0.68rem 1.1rem', fontSize: '0.74rem' }}
                      onClick={() => onOpenBooking(ev.trekName)}
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Our Journey */}
      <section className="section section--alt">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-media">
              <img
                src={groupImg}
                alt="AB Trekkers group pausing with trek leader on a misty green Sahyadri mountain plateau"
                loading="lazy"
              />
            </div>
            <div>
              <span className="eyebrow">Our Heritage</span>
              <h2 className="section-heading">14 Years of Exploring the Unexplored.</h2>
              <p style={{ color: '#55605A', marginBottom: '1rem' }}>
                For over fourteen years, AB Trekkers &amp; Adventure Services has been rooted in Pune with a single purpose: introducing travellers to the quiet majesty, rugged trails, and Maratha heritage of the Sahyadri ranges.
              </p>
              <p style={{ color: '#55605A', marginBottom: '1.75rem' }}>
                Every expedition reflects a commitment to responsible tourism, respecting local mountain ecosystems, maintaining steady group safety, and honouring the history etched into Maharashtra&apos;s stone forts.
              </p>
              <Link to="/safety" className="btn btn-outline-dark">
                Explore Safety Standards
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Gallery */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">From The Trails</span>
              <h2 className="section-heading">Gallery</h2>
              <p className="section-lead">
                Glimpses across forts, rainforest canopies, waterfalls, cliffs, lakesides, and starlit Sahyadri ridges.
              </p>
            </div>
            <Link to="/gallery" className="btn btn-outline-dark">
              Full Gallery
            </Link>
          </div>

          <div className="masonry-grid">
            {homeGallery.map((item, idx) => (
              <div
                key={item.id}
                className="masonry-item"
                onClick={() => setLightboxIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setLightboxIdx(idx)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="masonry-item__cap">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Registration & Credentials */}
      <RegistrationCard />

      {/* 11. Final CTA */}
      <section className="section section--dark" style={{ textAlign: 'center', borderTop: '1px solid rgba(216,201,170,0.16)' }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <span className="eyebrow eyebrow--light" style={{ justifyContent: 'center' }}>Ready to Begin</span>
          <h2 className="section-heading section-heading--light">The Mountains Are Calling.</h2>
          <p className="section-lead section-lead--light" style={{ margin: '0 auto 2.2rem' }}>
            Discover new places, challenge yourself and create unforgettable memories with AB Trekkers.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/upcoming-treks" className="btn btn-primary">
              Explore Upcoming Treks
            </Link>
            <a
              href={buildWhatsAppLink('Hello AB Trekkers, I would like to plan my next Sahyadri adventure.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <MessageCircle size={17} /> Contact Us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Lightbox
        items={homeGallery}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() => setLightboxIdx((lightboxIdx - 1 + homeGallery.length) % homeGallery.length)}
        onNext={() => setLightboxIdx((lightboxIdx + 1) % homeGallery.length)}
      />
    </>
  );
}
