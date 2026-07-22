import { siteContent } from '../data/siteContent';

export function Services() {
  return (
    <section
      id="section-services"
      className="no-top no-bottom text-light"
      data-stellar-background-ratio=".2"
    >
      <div className="overlay-gradient">
        <div className="overlay-bg">
          <div className="container">
            <div className="row">
              <div className="col-md-12 text-center">
                <h5>
                  <span className="id-color">{siteContent.services.eyebrow}</span>
                </h5>
                <h2>{siteContent.services.title}</h2>

                <div id="carousel-3" className="sequence" data-anim="fadeInUp">
                  {siteContent.services.items.map((item) => (
                    <div className="feature-box col-md-4 carousel-item sq-item wow fadeInUp" key={item.title}>
                      <div className="inner">
                        <i className={`${item.icon} id-color`} />
                        <div className="text">
                          <h3>{item.title}</h3>
                          {item.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
