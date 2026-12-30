import React, { useState } from 'react';
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery';
import Lightbox from '../components/Lightbox';
import harishImg from '../assets/images/harishchandragad.jpg';

export default function GalleryPage() {
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === category);

  return (
    <>
      <section className="page-hero">
        <img src={harishImg} alt="Konkan Kada cliff overlooking misty valley" />
        <div className="container page-hero__content">
          <span className="eyebrow eyebrow--light">Visual Journal</span>
          <h1 className="section-heading section-heading--light">Gallery</h1>
          <p className="section-lead section-lead--light">
            Sahyadri mountain ridges, historic hill forts, monsoon forests, waterfalls, camping nights, and rock climbing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${category === cat ? 'filter-btn--active' : ''}`}
                onClick={() => { setCategory(cat); setLightboxIdx(null); }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="masonry-grid">
            {items.map((item, idx) => (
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

      <Lightbox
        items={items}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() => setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)}
        onNext={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
      />
    </>
  );
}
