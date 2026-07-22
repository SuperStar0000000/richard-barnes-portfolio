import { siteContent } from '../data/siteContent';
import { useInView } from '../hooks/useInView';

export function About() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const skills = siteContent.about.skills;
  const columns = [skills.slice(0, 2), skills.slice(2, 4), skills.slice(4, 6)];

  return (
    <section id="section-about">
      <div className="container relative">
        <div className="row">
          <div className="col-md-12 text-center">
            <h5>
              <span className="id-color">{siteContent.about.eyebrow}</span>
            </h5>
            <h2>{siteContent.about.title}</h2>
          </div>
          <div className="col-md-8 col-md-offset-2 text-center">
            <p>{siteContent.about.bio}</p>
          </div>
        </div>

        <div className="spacer-single" />

        <div className="row" ref={ref}>
          {columns.map((col, colIndex) => (
            <div className="col-md-4" key={colIndex}>
              {col.map((skill) => (
                <div className="skill-bar style-2" key={skill.name}>
                  <h5>{skill.name}</h5>
                  <div className="de-progress">
                    <div className="value" />
                    <div
                      className="progress-bar"
                      style={{
                        width: inView ? `${skill.value}%` : '0%',
                        transition: 'width 1.2s ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
