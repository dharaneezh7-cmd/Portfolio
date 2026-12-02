import { Award } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { GridShowcase, type GridCardItem } from '../../components/layout/GridShowcase';

export function AchievementsPage() {
  const { data, loading, error } = usePortfolio();
  const achievements = [...(data?.achievements || [])].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  const items: GridCardItem[] = achievements.map((a, i) => ({
    id: a._id || `${a.title}-${i}`,
    title: a.title,
    subtitle: [a.issuer, a.date].filter(Boolean).join(' • '),
    description: a.description || 'Achievement details coming soon.',
    meta: [a.issuer, a.date].filter(Boolean) as string[],
    footer: (a.date || 'MILESTONE').toUpperCase(),
    featured: i === 0,
    icon: <Award size={16} />,
  }));

  const fallback: GridCardItem[] = items.length
    ? items
    : [
        {
          id: 'a1',
          title: 'Continuous Learner',
          subtitle: 'Self-driven • 2026',
          description:
            'Consistently building and improving projects to strengthen full-stack development skills.',
          meta: ['Growth', '2026'],
          footer: '2026',
          featured: true,
          icon: <Award size={16} />,
        },
      ];

  return (
    <GridShowcase
      items={fallback}
      sectionLabel="MILESTONES"
      heading="Key"
      accent="Achievements"
      subheading="Highlights, recognitions, and engineering milestones."
      columns={3}
      loading={loading && !data}
      loadingText="Loading achievements..."
      error={error}
    />
  );
}
