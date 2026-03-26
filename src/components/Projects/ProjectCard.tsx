import { Link } from 'react-router-dom';
import type { Project } from '@/types';
import './ProjectCard.css';

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="project-card reveal"
      data-cursor="hover"
    >
      <div className="project-card__top">
        <span className="project-card__number">{project.number}</span>
        <span className="project-card__arrow" aria-hidden="true">&#8599;</span>
      </div>

      <h3 className="project-card__name">{project.name}</h3>
      <p className="project-card__tagline">{project.tagline}</p>

      <div className="project-card__bottom">
        <span className="project-card__status">{project.status}</span>
        <div className="project-card__tech">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="project-card__tech-tag">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="project-card__tech-tag">+{project.tech.length - 4}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
