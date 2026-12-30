import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ items, currentIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (currentIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIndex, onClose, onPrev, onNext]);

  if (currentIndex === null || !items[currentIndex]) return null;
  const item = items[currentIndex];

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        style={{
          position: 'fixed', top: '1.25rem', right: '1.25rem',
          background: 'rgba(16,40,32,0.8)', color: '#F6F4EC',
          border: '1px solid rgba(216,201,170,0.4)', borderRadius: '50%',
          width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
        }}
      >
        <X size={22} />
      </button>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous image"
        style={{
          position: 'fixed', left: '1rem', top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(16,40,32,0.8)', color: '#F6F4EC',
          border: '1px solid rgba(216,201,170,0.4)', borderRadius: '50%',
          width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
        }}
      >
        <ChevronLeft size={24} />
      </button>

      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: '88vw', maxHeight: '84vh', textAlign: 'center' }}>
        <img
          src={item.image}
          alt={item.title}
          style={{ maxWidth: '100%', maxHeight: '76vh', borderRadius: 6, objectFit: 'contain', margin: '0 auto' }}
        />
        <p style={{ color: '#F6F4EC', marginTop: '0.85rem', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
          {item.title} <span style={{ color: '#D8C9AA', fontWeight: 400 }}>— {item.category}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next image"
        style={{
          position: 'fixed', right: '1rem', top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(16,40,32,0.8)', color: '#F6F4EC',
          border: '1px solid rgba(216,201,170,0.4)', borderRadius: '50%',
          width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
        }}
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
