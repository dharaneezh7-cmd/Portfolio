import { BriefcaseBusiness } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { GridShowcase, type GridCardItem } from '../../components/layout/GridShowcase';

export function ExperiencePage() {
  const { data, loading, error } = usePortfolio();
  const experience = [...(data?.experience || [])].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  const items: GridCardItem[] = experience.map((e, i) => ({
    id: e._id || `${e.role}-${i}`,
    title: e.role,
    subtitle: [e.company, e.location].filter(Boolean).join(' • '),
    description:
      e.description || (e.highlights && e.highlights[0]) || 'Experience details coming soon.',
    meta: [
      ...(e.technologies || []),
      [e.startDate, e.endDate].filter(Boolean).join(' - '),
    ].filter(Boolean) as string[],
    footer: (e.endDate || 'EXPERIENCE').toUpperCase(),
    featured: i === 0,
    icon: <BriefcaseBusiness size={16} />,
  }));

  const fallback: GridCardItem[] = items.length
    ? items
    : [
        {
          id: 'e1',
          title: 'Full Stack Developer (Projects)',
          subtitle: 'Personal & Academic Projects • India',
          description:
            'Designed and developed full-stack web applications with modern tooling, REST APIs, and clean component architecture.',
          meta: ['React', 'TypeScript', 'Node.js', 'MongoDB', '2024 - Present'],
          footer: 'PRESENT',
          featured: true,
          icon: <BriefcaseBusiness size={16} />,
        },
      ];

  return (
    <GridShowcase
      items={fallback}
      sectionLabel="MY JOURNEY"
      heading="Work"
      accent="Experience"
      subheading="Roles, responsibilities, and engineering impact across projects and development work."
      columns={2}
      loading={loading && !data}
      loadingText="Loading experience..."
      error={error}
    />
  );
}
