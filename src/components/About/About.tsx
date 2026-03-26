import { useScrollReveal } from '@/hooks/useScrollReveal';
import { personal } from '@/data/personal';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import './About.css';

export default function About() {
  const ref = useScrollReveal();

  const age = new Date().getFullYear() - personal.birthYear;

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <SectionHeader number="01" heading="About me" accentWord="me" />

        <div className="about__grid">
          <div className="about__bio reveal">
            {personal.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <aside className="about__sidebar reveal">
            <div className="about__info-row">
              <span className="about__info-label">Location</span>
              <span className="about__info-value">{personal.location}</span>
            </div>
            <div className="about__info-row">
              <span className="about__info-label">Education</span>
              <span className="about__info-value">
                {personal.education[0].title}, {personal.education[0].institution}
              </span>
            </div>
            <div className="about__info-row">
              <span className="about__info-label">Age</span>
              <span className="about__info-value">{age}</span>
            </div>
            <div className="about__info-row">
              <span className="about__info-label">Languages</span>
              <span className="about__info-value">{personal.languages.join(', ')}</span>
            </div>
            <div className="about__info-row">
              <span className="about__info-label">Status</span>
              <span className="about__info-value about__info-value--accent">
                {personal.status}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
