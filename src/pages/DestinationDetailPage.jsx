import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, ShieldAlert, MessageCircle, Calendar, Mountain, Clock, Ruler, Sun } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { buildWhatsAppLink } from '../data/business';

export default function DestinationDetailPage({ onOpenBooking }) {
  const { slug } = useParams();
  const dest = DESTINATIONS.find((d) => d.slug === slug);

  if (!dest) {
    return (
      <section className="section" style={{ paddingTop: '9rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="section-heading">Destination Not Found</h1>
          <p className="section-lead" style={{ margin: '0 auto 2rem' }}>
            We could not find the trek page you are looking for.
          </p>
          <Link to="/destinations" className="btn btn-forest">View All Destinations</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero" style={{ minHeight: 460 }}>
        <img src={dest.image} alt={dest.alt} />
        <div className="container page-hero__content">
          <Link to="/destinations" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D8C9AA', fontSize: '0.82rem', marginBottom: '1rem' }}>
            <ArrowLeft size={15} /> Back to Destinations
          </Link>
          <span className="eyebrow eyebrow--light" style={{ display: 'flex' }}>{dest.category}</span>
          <h1 className="section-heading section-heading--light">{dest.name}</h1>
          <p className="section-lead section-lead--light">{dest.shortIntro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div>
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.75rem' }}>Destination Overview</h2>
              <p style={{ color: '#55605A', fontSize: '1.03rem' }}>{dest.overview}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
              {[
                { icon: Mountain, label: 'Difficulty', val: dest.difficulty },
                { icon: Clock, label: 'Duration', val: dest.duration },
                { icon: Ruler, label: 'Distance', val: dest.distance },
                { icon: Sun, label: 'Best Season', val: dest.bestSeason }
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} style={{ padding: '1.1rem', background: '#fff', border: '1px solid var(--color-border)', borderRadius: 8 }}>
                  <Icon size={18} color="#173D32" />
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#55605A', marginTop: '0.5rem' }}>{label}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.92rem', color: '#102820', marginTop: '0.15rem' }}>{val}</div>
                </div>
              ))}
            </div>

            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Typical Itinerary Outline</h2>
              <p style={{ fontSize: '0.88rem', color: '#7B8B65', marginBottom: '0.85rem' }}>
                Note: Exact timings, pickup locations, and route checkpoints are confirmed per batch prior to departure.
              </p>
              <ol style={{ paddingLeft: '1.25rem', color: '#55605A', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {dest.itinerary.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 8, padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <CheckCircle2 size={18} color="#173D32" /> What Is Included
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.92rem', color: '#55605A' }}>
                  {dest.includes.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
              </div>

              <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 8, padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <XCircle size={18} color="#C7622C" /> What Is Not Included
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.92rem', color: '#55605A' }}>
                  {dest.excludes.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.9rem' }}>Things to Carry</h2>
              <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.55rem 1.5rem', paddingLeft: '1.15rem', color: '#55605A' }}>
                {dest.thingsToCarry.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div style={{ background: '#EFECE1', padding: '1.65rem', borderRadius: 8, border: '1px solid var(--color-border)' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldAlert size={20} color="#173D32" /> Safety Guidelines
              </h2>
              <ul style={{ paddingLeft: '1.2rem', color: '#202723', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.94rem' }}>
                {dest.safetyGuidelines.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Frequently Asked Questions</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {dest.faqs.map((faq, i) => (
                  <div key={i} style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 8, padding: '1.2rem' }}>
                    <h3 style={{ fontSize: '1.02rem', marginBottom: '0.35rem' }}>{faq.q}</h3>
                    <p style={{ fontSize: '0.92rem', color: '#55605A' }}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="detail-sidebar">
            <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>Upcoming Batches</span>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>Plan This Expedition</h3>
            <p style={{ fontSize: '0.9rem', color: '#55605A', marginBottom: '1.25rem' }}>
              Dates, batch fees, and available seats for <strong>{dest.name}</strong> are shared directly on WhatsApp.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#173D32', fontWeight: 600, marginBottom: '1.5rem' }}>
              <Calendar size={16} /> Next Batch: To be announced
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginBottom: '0.75rem' }}
              onClick={() => onOpenBooking(dest.name)}
            >
              Book / Enquire Now
            </button>
            <a
              href={buildWhatsAppLink(`Hello AB Trekkers, I would like details and upcoming batch dates for ${dest.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark"
              style={{ width: '100%' }}
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
