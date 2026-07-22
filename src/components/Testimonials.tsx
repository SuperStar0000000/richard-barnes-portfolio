import { useEffect, useState } from 'react';
import { siteContent } from '../data/siteContent';

export function Testimonials() {
  const items = siteContent.testimonials.items;
  const [page, setPage] = useState(0);
  const pageSize = 2;
  const pageCount = Math.ceil(items.length / pageSize);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPage((p) => (p + 1) % pageCount);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [pageCount]);

  const visible = items.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <section id="section-testimonial">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <h5>
              <span className="id-color">{siteContent.testimonials.eyebrow}</span>
            </h5>
            <h2>{siteContent.testimonials.title}</h2>
          </div>

          <div id="testimonial-carousel" className="de_carousel sequence" data-wow-delay=".3s">
            {visible.map((item) => (
              <div className="col-md-6 item sq-item wow fadeInUp" key={item.name}>
                <div className="de_testi opt-2">
                  <blockquote>
                    <div className="de_testi_by">
                      <img src={item.image} className="img-circle" alt={item.name} />
                      <span>{item.name}</span>
                    </div>
                    <p>{item.quote}</p>
                  </blockquote>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-12 text-center react-carousel-dots">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                className={i === page ? 'active' : undefined}
                aria-label={`Testimonials page ${i + 1}`}
                onClick={() => setPage(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
