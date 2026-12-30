import React from 'react';
import { ShieldCheck, HeartPulse, Compass, Leaf, Users, AlertTriangle } from 'lucide-react';
import RegistrationCard from '../components/RegistrationCard';
import { BUSINESS } from '../data/business';
import tailbailaImg from '../assets/images/tailbaila.jpg';

const SAFETY_PILLARS = [
  { icon: HeartPulse, title: 'Certified First-Aid Support', desc: BUSINESS.firstAidSupport },
  { icon: Compass, title: 'Experienced Trek Leaders', desc: '14+ years navigating Sahyadri terrain with structured front-lead and sweep supervision.' },
  { icon: ShieldCheck, title: 'DoT Registered Organisation', desc: `Registered with the ${BUSINESS.registrationAuthority} (${BUSINESS.certificateNo}).` },
  { icon: Users, title: 'Pre-Trek Safety Briefing', desc: 'Every batch begins with clear trail instructions, hydration pacing, and hazard awareness.' },
  { icon: AlertTriangle, title: 'Weather & Route Discipline', desc: 'Conservative decision-making during heavy monsoon rains, lightning, or poor visibility.' },
  { icon: Leaf, title: 'Responsible Tourism', desc: 'Strict Leave No Trace policy respecting wildlife corridors, forts, and village communities.' }
];

export default function SafetyPage() {
  return (
    <>
      <section className="page-hero">
        <img src={tailbailaImg} alt="Rock climbing safety equipment at Tailbaila" />
        <div className="container page-hero__content">
          <span className="eyebrow eyebrow--light">Safety First</span>
          <h1 className="section-heading section-heading--light">Safety &amp; Responsible Adventure</h1>
          <p className="section-lead section-lead--light">
            Our highest priority on every fort, forest, cliff, and campsite is bringing every participant back safely.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="trust-grid">
            {SAFETY_PILLARS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="trust-card">
                <div className="trust-card__icon">
                  <Icon size={22} />
                </div>
                <h2 className="trust-card__title">{title}</h2>
                <p className="trust-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RegistrationCard />
    </>
  );
}
