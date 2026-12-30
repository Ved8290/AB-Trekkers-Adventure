import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Mountain, Clock, MapPin, Users } from 'lucide-react';
import { UPCOMING_TREKS } from '../data/upcomingTreks';
import kalsubaiImg from '../assets/images/kalsubai.jpg';

export default function UpcomingTreksPage({ onOpenBooking }) {
  return (
    <>
      <section className="page-hero">
        <img src={kalsubaiImg} alt="Kalsubai summit trail above morning clouds" />
        <div className="container page-hero__content">
          <span className="eyebrow eyebrow--light">Batch Calendar</span>
          <h1 className="section-heading section-heading--light">Upcoming Treks</h1>
          <p className="section-lead section-lead--light">
            Sample schedule placeholders shown below. Enquire on WhatsApp for live confirmed dates, fees, pickup points, and available seats.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ background: '#EFECE1', border: '1px solid var(--color-border)', borderRadius: 8, padding: '1rem 1.25rem', marginBottom: '2.25rem', fontSize: '0.9rem', color: '#202723' }}>
            <strong>Scheduling Note:</strong> Official batch dates, exact trek fees, and live seat counts are confirmed directly with the AB Trekkers team on WhatsApp rather than displayed as estimated placeholders.
          </div>

          <div className="event-grid">
            {UPCOMING_TREKS.map((ev) => (
              <article key={ev.id} className="event-card">
                <div className="event-card__img">
                  <img src={ev.image} alt={ev.trekName} loading="lazy" />
                  <span className="event-card__pill">{ev.category}</span>
                </div>
                <div className="event-card__body">
                  <Link to={`/treks/${ev.destinationSlug}`}>
                    <h2 style={{ fontSize: '1.22rem' }}>{ev.trekName}</h2>
                  </Link>
                  <p style={{ fontSize: '0.88rem', color: '#55605A', marginTop: '0.25rem' }}>{ev.destination}</p>

                  <div className="event-card__meta">
                    <span className="event-card__meta-item"><Calendar size={14} /> {ev.date}</span>
                    <span className="event-card__meta-item"><Mountain size={14} /> {ev.difficulty}</span>
                    <span className="event-card__meta-item"><Clock size={14} /> {ev.duration}</span>
                    <span className="event-card__meta-item"><Users size={14} /> {ev.seats}</span>
                    <span className="event-card__meta-item" style={{ gridColumn: '1 / -1' }}><MapPin size={14} /> {ev.pickup}</span>
                  </div>

                  <div className="event-card__foot">
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', color: '#173D32' }}>{ev.price}</span>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '0.68rem 1.1rem', fontSize: '0.74rem' }}
                      onClick={() => onOpenBooking(ev.trekName)}
                    >
                      Book / Enquire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
