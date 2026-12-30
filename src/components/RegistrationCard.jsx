import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../data/business';

export default function RegistrationCard() {
  return (
    <section className="section section--forest" aria-label="Registration and Credentials">
      <div className="container">
        <div className="reg-panel">
          <div>
            <span className="eyebrow eyebrow--light">Official Credentials</span>
            <h2 className="section-heading section-heading--light">
              Adventure with Confidence.
            </h2>
            <p className="section-lead section-lead--light">
              AB Trekkers &amp; Adventure Services operates as a formally registered adventure tourism organisation under the Government of Maharashtra.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', marginTop: '1.5rem', color: '#D8C9AA', fontSize: '0.88rem' }}>
              <ShieldCheck size={20} />
              <span>Verified Directorate of Tourism Registration</span>
            </div>
          </div>

          <div className="reg-details">
            <div>
              <div className="reg-row__label">Organisation</div>
              <div className="reg-row__val">{BUSINESS.name}</div>
            </div>
            <div>
              <div className="reg-row__label">Registering Authority</div>
              <div className="reg-row__val">{BUSINESS.registrationAuthority}</div>
            </div>
            <div>
              <div className="reg-row__label">Certificate No.</div>
              <div className="reg-row__val" style={{ letterSpacing: '0.03em' }}>{BUSINESS.certificateNo}</div>
            </div>
            <div>
              <div className="reg-row__label">Base Location</div>
              <div className="reg-row__val">{BUSINESS.location}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
