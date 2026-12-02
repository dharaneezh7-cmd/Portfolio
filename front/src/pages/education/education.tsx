import { GraduationCap } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { GridShowcase, type GridCardItem } from '../../components/layout/GridShowcase';

export function EducationPage() {
  const { data, loading, error } = usePortfolio();
  const education = [...(data?.education || [])].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  const items: GridCardItem[] = education.map((e, i) => ({
    id: e._id || `${e.institution}-${i}`,
    title: e.institution,
    subtitle: [e.degree, e.field].filter(Boolean).join(' • '),
    description: e.description || 'Education details coming soon.',
    meta: [[e.startDate, e.endDate].filter(Boolean).join(' - '), e.grade].filter(
      Boolean
    ) as string[],
    footer: (e.endDate || 'EDUCATION').toUpperCase(),
    featured: i === 0,
    icon: <GraduationCap size={16} />,
  }));

  const fallback: GridCardItem[] = items.length
    ? items
    : [
        {
          id: 'ed1',
          title: 'Your Institution',
          subtitle: "Bachelor's Degree • Software Systems",
          description:
            'Focused on software engineering, systems thinking, and modern application development.',
          meta: ['2022 - Present'],
          footer: 'PRESENT',
          featured: true,
          icon: <GraduationCap size={16} />,
        },
      ];

  return (
    <GridShowcase
      items={fallback}
      sectionLabel="ACADEMIC BACKGROUND"
      heading="Education"
      accent="Path"
      subheading="Academic foundations, coursework, and learning milestones."
      columns={2}
      loading={loading && !data}
      loadingText="Loading education..."
      error={error}
    />
  );
}
