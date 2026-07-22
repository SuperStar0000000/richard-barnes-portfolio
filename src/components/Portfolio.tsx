import { useEffect, useState } from 'react';
import { siteContent } from '../data/siteContent';

export function Portfolio() {
  const [filter, setFilter] = useState('*');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items =
    filter === '*'
      ? [...siteContent.portfolio.items]
      : siteContent.portfolio.items.filter((item) =>
          (item.categories as readonly string[]).includes(filter),
        );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id="section-portfolio">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <h5>
              <span className="id-color">{siteContent.portfolio.eyebrow}</span>
            </h5>
            <h2>{siteContent.portfolio.title}</h2>
          </div>

          <div className="col-md-12 text-center mt50">
            <ul id="filters">
              {siteContent.portfolio.filters.map((f) => (
                <li key={f.id}>
                  <a
                    href="#"
                    className={filter === f.id ? 'selected' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setFilter(f.id);
                    }}
                  >
                    {f.label}
                  </a>
                </li>
              ))}
            </ul>

            <div
              id="gallery"
              className="gallery full-gallery de-gallery pf_full_width pf_3_cols grid sequence"
            >
              {items.map((item) => (
                <div
                  className={`item ${item.categories.join(' ')} gallery-item`}
                  key={item.id}
                >
                  <div className="picframe wow">
                    <a
                      className="image-popup"
                      href={item.image}
                      onClick={(e) => {
                        e.preventDefault();
                        setLightbox(item.image);
                      }}
                    >
                      <span className="overlay">
                        <span className="pf_text">
                          <span className="project-name">{item.name}</span>
                        </span>
                      </span>
                      <img src={item.image} alt={item.name} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="react-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="react-lightbox-close"
            aria-label="Close"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
          <img
            src={lightbox}
            alt=""
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
