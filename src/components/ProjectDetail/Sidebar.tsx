import type { ProjectSection } from '@/types';
import './Sidebar.css';

interface Props {
  sections: ProjectSection[];
  activeId: string;
}

export default function Sidebar({ sections, activeId }: Props) {
  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="sidebar">
      <nav className="sidebar__nav" aria-label="Table of contents">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`sidebar__link ${activeId === section.id ? 'is-active' : ''}`}
            onClick={() => handleClick(section.id)}
            data-cursor="hover"
          >
            {section.heading}
          </button>
        ))}
      </nav>
    </aside>
  );
}
