import { siteContent } from '../data/siteContent';

export function Experiences() {
  return (
    <section
      id="section-experiences"
      className="no-top no-bottom text-light"
      data-stellar-background-ratio=".2"
    >
      <div className="overlay-gradient">
        <div className="overlay-bg">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="padding20 wow fadeInRight">
                  <h2>Experience</h2>
                  {siteContent.experiences.work.map((item) => (
                    <div className="exp-box" key={item.title}>
                      <h5>{item.period}</h5>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-6">
                <div className="padding20 wow fadeInRight" data-wow-delay=".25s">
                  <h2>Education</h2>
                  {siteContent.experiences.education.map((item) => (
                    <div className="exp-box" key={item.title}>
                      <h5>{item.period}</h5>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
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
