import React, { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { buildWhatsAppLink } from '../data/business';

export default function BookingModal({ isOpen, initialTrek = '', onClose }) {
  const [form, setForm] = useState({
    trek: initialTrek || DESTINATIONS[0].name,
    name: '',
    phone: '',
    participants: '1',
    pickup: 'Pune (To be confirmed)',
    notes: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        trek: initialTrek || prev.trek
      }));
      setError('');
    }
  }, [isOpen, initialTrek]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your full name and WhatsApp / mobile number.');
      return;
    }
    const message = [
      'Hello AB Trekkers & Adventure Services,',
      'I would like to enquire about a trek booking:',
      '',
      `Trek / Experience: ${form.trek}`,
      `Name: ${form.name.trim()}`,
      `Mobile / WhatsApp: ${form.phone.trim()}`,
      `Participants: ${form.participants}`,
      `Preferred Pickup: ${form.pickup}`,
      form.notes.trim() ? `Additional Notes: ${form.notes.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book your adventure">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking form"
          style={{
            position: 'absolute',
            top: '1.1rem',
            right: '1.1rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#202723'
          }}
        >
          <X size={22} />
        </button>

        <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>WhatsApp Booking Enquiry</span>
        <h3 style={{ fontSize: '1.55rem' }}>Reserve Your Spot</h3>
        <p style={{ fontSize: '0.9rem', color: '#55605A', marginTop: '0.35rem' }}>
          Submitting opens WhatsApp directly with our team to share confirmed batch dates, fees, and seat availability.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div>
            <label className="form-label" htmlFor="bk-trek">Select Trek / Adventure</label>
            <select
              id="bk-trek"
              className="form-select"
              value={form.trek}
              onChange={(e) => setForm({ ...form, trek: e.target.value })}
            >
              {DESTINATIONS.map((d) => (
                <option key={d.slug} value={d.name}>{d.name}</option>
              ))}
              <option value="Custom / Corporate Group Outing">Custom / Corporate Group Outing</option>
            </select>
          </div>

          <div>
            <label className="form-label" htmlFor="bk-name">Full Name *</label>
            <input
              id="bk-name"
              type="text"
              className="form-input"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: '0.85rem' }}>
            <div>
              <label className="form-label" htmlFor="bk-phone">WhatsApp / Mobile *</label>
              <input
                id="bk-phone"
                type="tel"
                className="form-input"
                placeholder="10-digit number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="form-label" htmlFor="bk-count">People</label>
              <input
                id="bk-count"
                type="number"
                min="1"
                max="50"
                className="form-input"
                value={form.participants}
                onChange={(e) => setForm({ ...form, participants: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="bk-pickup">Preferred Pickup Location</label>
            <select
              id="bk-pickup"
              className="form-select"
              value={form.pickup}
              onChange={(e) => setForm({ ...form, pickup: e.target.value })}
            >
              <option>Pune (To be confirmed)</option>
              <option>Swargate / Katraj</option>
              <option>Shivajinagar / Deccan</option>
              <option>Wakad / Hinjewadi</option>
              <option>Self-drive to Base Village</option>
            </select>
          </div>

          <div>
            <label className="form-label" htmlFor="bk-notes">Questions or Notes (Optional)</label>
            <textarea
              id="bk-notes"
              rows="2"
              className="form-textarea"
              placeholder="Preferred dates, group details, or questions..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          {error && (
            <p style={{ color: '#AE5120', fontSize: '0.86rem', fontWeight: 600 }}>{error}</p>
          )}

          <button type="submit" className="btn btn-forest" style={{ width: '100%' }}>
            <MessageCircle size={18} /> Continue on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
