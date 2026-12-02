import React, { useState, useEffect } from 'react';

const photos = [
  { file: 'g1.jpg', ar: 'امي', en: 'Mother' },
  { file: 'g2.jpg', ar: 'عهد', en: 'Ahd' },
  { file: 'g3.jpg', ar: 'لين', en: 'Leen' },
  { file: 'g4.jpg', ar: 'هتون', en: 'Hatoon' },
  { file: 'g5.jpg', ar: 'اسوارة الدرعية', en: 'Diriyah bracelet' },
  { file: 'g6.jpg', ar: 'نجمة', en: 'Najma' },
  { file: 'g7.jpg', ar: 'هاله', en: 'Hala' },
  { file: 'g8.jpg', ar: 'شيخة', en: 'Sheikha' },
  { file: 'g9.jpg', ar: 'سمر', en: 'Samar' },
  { file: 'g10.jpg', ar: 'تهاني', en: 'Tahani' },
  { file: 'g11.jpg', ar: 'ملاذ', en: 'Malath' },
  { file: 'g12.jpg', ar: 'شهد', en: 'Shahad' },
  { file: 'g13.jpg', ar: 'إيمان', en: 'Eman' },
  { file: 'g14.jpg', ar: 'حلا', en: 'Hala' },
  { file: 'g15.jpg', ar: 'الحب الأول', en: 'First love' },
  { file: 'g16.jpg', ar: 'خديجة', en: 'Khadija' },
  { file: 'g17.jpg', ar: 'ايه', en: 'Aya' },
  { file: 'g18.jpg', ar: 'بنان', en: 'Banan' },
  { file: 'g19.jpg', ar: 'نسيبة', en: 'Nasiba' },
  { file: 'g20.jpg', ar: 'منى', en: 'Mona' },
];

export default function Gallery({ isAr }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const current = active !== null ? photos[active] : null;

  return (
    <section id="gallery" className="gallery-section section-wrap">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{isAr ? 'معرض الصور' : 'GALLERY'}</span>
          <h2>{isAr ? 'تصاميمنا' : 'Our designs'}</h2>
        </div>
      </div>

      <div className="gallery-grid">
        {photos.map((p, i) => (
          <button
            key={p.file}
            type="button"
            className="gallery-item"
            onClick={() => setActive(i)}
          >
            <img src={'/' + p.file} alt={isAr ? p.ar : p.en} loading="lazy" />
            <span className="gallery-name">{isAr ? p.ar : p.en}</span>
          </button>
        ))}
      </div>

      {current && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            ×
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={'/' + current.file} alt={isAr ? current.ar : current.en} />
            <figcaption>{isAr ? current.ar : current.en}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
