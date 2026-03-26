import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { Project } from '@/types';
import Sidebar from './Sidebar';
import './ProjectDetail.css';

interface Props {
  project: Project;
}

export default function ProjectDetail({ project }: Props) {
  const sectionIds = useMemo(
    () => project.sections.map((s) => s.id),
    [project.sections]
  );
  const activeId = useActiveSection(sectionIds);
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div className="detail container" ref={ref}>
      <Sidebar sections={project.sections} activeId={activeId} />

      <article className="detail__content">
        <Link to="/#projects" className="detail__back" data-cursor="hover">
          &larr; Back to projects
        </Link>

        <div className="detail__header reveal">
          <span className="detail__tag">{project.status}</span>
          <h1 className="detail__title">{project.name}</h1>
          <div className="detail__meta">
            <span className="detail__chip">{project.meta.role}</span>
            <span className="detail__chip">{project.meta.year}</span>
            <span className="detail__chip">{project.meta.platform}</span>
          </div>
        </div>

        {project.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="detail__section reveal"
          >
            {section.badge && (
              <span className="detail__badge">{section.badge}</span>
            )}
            <h2 className="detail__heading">{section.heading}</h2>
            <p className="detail__body">{section.body}</p>

            {section.pullQuote && (
              <blockquote className="detail__quote">
                {section.pullQuote}
              </blockquote>
            )}

            {section.stackChips && section.stackChips.length > 0 && (
              <div className="detail__stack">
                {section.stackChips.map((chip) => (
                  <span key={chip} className="detail__stack-chip">
                    {chip}
                  </span>
                ))}
              </div>
            )}

            {section.actionLinks && section.actionLinks.length > 0 && (
              <div className="detail__actions">
                {section.actionLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail__action"
                    data-cursor="hover"
                  >
                    {link.label} &rarr;
                  </a>
                ))}
              </div>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
