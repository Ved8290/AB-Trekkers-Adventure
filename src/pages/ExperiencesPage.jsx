import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCES } from '../data/experiences';
import aadraiImg from '../assets/images/aadrai.jpg';

export default function ExperiencesPage({ onOpenBooking }) {
  return (
    <>
      <section className="page-hero">
        <img src={aadraiImg} alt="Misty green forest trail" />
        <div className="container page-hero__content">
          <span className="eyebrow eyebrow--light">What We Do</span>
          <h1 className="section-heading section-heading--light">Our Experiences</h1>
          <p className="section-lead section-lead--light">
            From historical fort walks and deep monsoon jungles to rock rappelling and dark-sky stargazing camps.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="exp-grid">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="exp-card">
                <div className="exp-card__img">
                  <img src={exp.image} alt={exp.alt} loading="lazy" />
                </div>
                <div className="exp-card__body">
                  <h2 className="exp-card__title">{exp.title}</h2>
                  <p className="exp-card__desc">{exp.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <Link
                      to={exp.filterCategory === 'All' ? '/destinations' : `/destinations?category=${encodeURIComponent(exp.filterCategory)}`}
                      className="text-link"
                    >
                      Explore More <ArrowRight size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(exp.title)}
                      style={{ background: 'none', border: 'none', color: '#C7622C', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.06em' }}
                    >
                      Enquire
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
