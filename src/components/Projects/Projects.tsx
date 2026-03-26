import { useScrollReveal } from '@/hooks/useScrollReveal';
import { projects } from '@/data/projects';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import ProjectCard from './ProjectCard';
import './Projects.css';

export default function Projects() {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <SectionHeader number="04" heading="Projects" accentWord="Projects" />

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
