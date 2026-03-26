import { useParams, Link } from 'react-router-dom';
import { projects } from '@/data/projects';
import ProjectDetail from '@/components/ProjectDetail/ProjectDetail';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="container" style={{ paddingTop: 'var(--space-5xl)', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--fs-3xl)', marginBottom: 'var(--space-lg)' }}>
          Project not found
        </h1>
        <Link
          to="/"
          style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-sm)' }}
          data-cursor="hover"
        >
          &larr; Back to home
        </Link>
      </div>
    );
  }

  return <ProjectDetail project={project} />;
}
