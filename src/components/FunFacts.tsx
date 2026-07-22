import { siteContent } from '../data/siteContent';
import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';

function FunFactItem({
  value,
  label,
  delay,
  active,
}: {
  value: number;
  label: string;
  delay: string;
  active: boolean;
}) {
  const count = useCountUp(value, active);

  return (
    <div className="col-md-3 wow fadeIn" data-wow-delay={delay}>
      <div className="de_count">
        <h3 className="timer">{count}</h3>
        <span>{label}</span>
      </div>
    </div>
  );
}

export function FunFacts() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const delays = ['0', '.25s', '.5s', '.75s'];

  return (
    <section id="section-fun-facts" className="pt60 pb60 text-light bg-gradient">
      <div className="container">
        <div className="row" ref={ref}>
          {siteContent.funFacts.map((fact, i) => (
            <FunFactItem
              key={fact.label}
              value={fact.value}
              label={fact.label}
              delay={delays[i]}
              active={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
