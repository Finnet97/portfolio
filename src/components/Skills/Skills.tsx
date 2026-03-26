import { useScrollReveal } from '@/hooks/useScrollReveal';
import { skills } from '@/data/skills';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import './Skills.css';

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <SectionHeader number="03" heading="Skills" accentWord="Skills" />

        <div className="skills__grid">
          {skills.map((category) => (
            <div key={category.title} className="skills__category reveal">
              <h3 className="skills__category-title">{category.title}</h3>
              <div className="skills__tags">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`skills__tag ${skill.primary ? 'skills__tag--primary' : ''}`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
