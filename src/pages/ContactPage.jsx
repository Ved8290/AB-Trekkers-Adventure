import React, { useState } from 'react';
import { Phone, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import campingImg from '../assets/images/camping.jpg';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', topic: 'Trek Booking Enquiry', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    const msg = [
      `Hello AB Trekkers & Adventure Services,`,
      `Subject: ${form.topic}`,
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : ''
    ].filter(Boolean).join('\n');
    window.open(buildWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="page-hero">
        <img src={campingImg} alt="Sahyadri lakeside camp at dusk" />
        <div className="container page-hero__content">
          <span className="eyebrow eyebrow--light">Get In Touch</span>
          <h1 className="section-heading section-heading--light">Contact Us</h1>
          <p className="section-lead section-lead--light">
            Reach out for upcoming batch schedules, custom group treks, corporate outings, or historical study tours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Direct Channels</span>
            <h2 className="section-heading">Start Planning Your Expedition</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="trust-card__icon" style={{ marginBottom: 0 }}><Phone size={20} /></div>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#55605A' }}>Phone / WhatsApp</div>
                  <a href={`tel:${BUSINESS.phoneRaw}`} style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: '#102820' }}>{BUSINESS.phoneDisplay}</a>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="trust-card__icon" style={{ marginBottom: 0 }}><Instagram size={20} /></div>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#55605A' }}>Instagram</div>
                  <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: '#102820' }}>{BUSINESS.instagramHandle}</a>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="trust-card__icon" style={{ marginBottom: 0 }}><MapPin size={20} /></div>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#55605A' }}>Base Location</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: '#102820' }}>{BUSINESS.location}</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 8, padding: '2rem', boxShadow: 'var(--shadow-soft)' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>Send a WhatsApp Enquiry</h3>
            <p style={{ fontSize: '0.88rem', color: '#55605A' }}>We reply directly on WhatsApp with schedules and guidance.</p>
            <form className="form-grid" onSubmit={handleSubmit}>
              <div>
                <label className="form-label" htmlFor="ct-name">Name *</label>
                <input id="ct-name" className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
              </div>
              <div>
                <label className="form-label" htmlFor="ct-phone">Mobile / WhatsApp *</label>
                <input id="ct-phone" className="form-input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10-digit number" />
              </div>
              <div>
                <label className="form-label" htmlFor="ct-topic">Enquiry Type</label>
                <select id="ct-topic" className="form-select" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                  <option>Trek Booking Enquiry</option>
                  <option>Corporate Adventure / Group Outing</option>
                  <option>Historical Study Tour</option>
                  <option>Stargazing &amp; Camping</option>
                  <option>General Question</option>
                </select>
              </div>
              <div>
                <label className="form-label" htmlFor="ct-msg">Message</label>
                <textarea id="ct-msg" rows="3" className="form-textarea" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your preferred trek or group..." />
              </div>
              <button type="submit" className="btn btn-forest" style={{ width: '100%' }}>
                <MessageCircle size={18} /> Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
