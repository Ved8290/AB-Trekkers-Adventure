import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DESTINATIONS, DESTINATION_CATEGORIES } from '../data/destinations';
import rajgadImg from '../assets/images/rajgad.jpg';

export default function DestinationsPage() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [category, setCategory] = useState(
    DESTINATION_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && DESTINATION_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const list =
    category === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === category);

  return (
    <>
      <section className="page-hero">
        <img src={rajgadImg} alt="Rajgad Fort mountain ridge" />
        <div className="container page-hero__content">
          <span className="eyebrow eyebrow--light">All Treks &amp; Expeditions</span>
          <h1 className="section-heading section-heading--light">Discover the Sahyadri</h1>
          <p className="section-lead section-lead--light">
            Browse all 16 fort treks, jungle routes, waterfalls, rock climbing walls, and stargazing camps.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {DESTINATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${category === cat ? 'filter-btn--active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="dest-grid">
            {list.map((dest) => (
              <Link key={dest.slug} to={`/treks/${dest.slug}`} className="dest-card">
                <img src={dest.image} alt={dest.alt} loading="lazy" />
                <div className="dest-card__overlay">
                  <span className="dest-card__cat">{dest.category}</span>
                  <h2 className="dest-card__title">{dest.name}</h2>
                  <span className="dest-card__region">{dest.region}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
