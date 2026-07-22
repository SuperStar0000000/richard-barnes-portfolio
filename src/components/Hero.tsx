import { siteContent } from '../data/siteContent';
import { TypedText } from './TypedText';

export function Hero() {
  return (
    <section
      id="section-hero"
      className="full-height relative no-top no-bottom text-white"
      data-stellar-background-ratio=".2"
    >
      <div className="overlay-gradient">
        <div className="overlay-bg t30">
          <div className="center-y fadeScroll relative" data-scroll-speed="4">
            <div className="container">
              <div className="row">
                <div className="col-md-8">
                  <div className="spacer-double" />
                  <h5 className="mb20">{siteContent.hero.eyebrow}</h5>

                  <div className="h1_big text-white">
                    I&apos;m {siteContent.name}, a
                    <br /> {siteContent.location}-based{' '}
                    <TypedText strings={siteContent.roles} />
                  </div>

                  <div className="spacer-double" />
                  <a href={siteContent.hero.ctaHref} className="btn btn-custom color-2">
                    {siteContent.hero.ctaLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
