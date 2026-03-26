import { useScrollReveal } from '@/hooks/useScrollReveal';
import { experience } from '@/data/experience';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import './Experience.css';

export default function Experience() {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="experience" ref={ref}>
      <div className="container">
        <SectionHeader number="02" heading="Experience" accentWord="Experience" />

        <div className="experience__list">
          {experience.map((item, i) => (
            <article key={i} className="experience__item reveal">
              <div className="experience__left">
                <span className="experience__period">{item.period}</span>
                <span className="experience__company">{item.company}</span>
              </div>
              <div className="experience__right">
                <h3 className="experience__role">{item.role}</h3>
                <p className="experience__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
