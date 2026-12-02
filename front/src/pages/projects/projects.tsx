import { Layers } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { GridShowcase, type GridCardItem } from '../../components/layout/GridShowcase';

export function ProjectsPage() {
  const { data, loading, error } = usePortfolio();
  const projects = [...(data?.projects || [])].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  const items: GridCardItem[] = projects.map((p, i) => ({
    id: p._id || `${p.name}-${i}`,
    title: p.name,
    subtitle: p.category || (p.featured ? 'Featured Project' : 'Project'),
    description: p.description || 'Project details coming soon.',
    meta: p.technologies || [],
    footer: p.featured ? 'FEATURED' : 'PROJECT',
    featured: Boolean(p.featured),
    link: p.liveDemoUrl || undefined,
    linkLabel: 'Live Demo',
    secondaryLink: p.githubUrl || undefined,
    secondaryLabel: 'GitHub',
    icon: <Layers size={16} />,
  }));

  const fallback: GridCardItem[] = items.length
    ? items
    : [
        {
          id: 'p1',
          title: 'Visual DSA',
          subtitle: 'Learning Platform',
          description:
            'An interactive platform to learn, visualize, and practice data structures and algorithms.',
          meta: ['React', 'TypeScript', 'Python', 'MongoDB'],
          footer: 'FEATURED',
          featured: true,
          icon: <Layers size={16} />,
        },
        {
          id: 'p2',
          title: 'White Contact',
          subtitle: 'Startup Platform',
          description:
            'A platform connecting startup founders, investors, and communities in one ecosystem.',
          meta: ['React', 'Node.js', 'PostgreSQL', 'MongoDB'],
          footer: 'PROJECT',
          icon: <Layers size={16} />,
        },
      ];

  return (
    <GridShowcase
      items={fallback}
      sectionLabel="WHAT I'VE BUILT"
      heading="Featured"
      accent="Projects"
      subheading="Selected full-stack applications and engineering builds presented in a clean grid."
      columns={3}
      enableFilter
      loading={loading && !data}
      loadingText="Loading projects..."
      error={error}
    />
  );
}
