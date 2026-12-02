import { Cpu } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { GridShowcase, type GridCardItem } from '../../components/layout/GridShowcase';

export function SkillsPage() {
  const { data, loading, error } = usePortfolio();
  const skills = [...(data?.skills || [])].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  const items: GridCardItem[] = skills.map((s, i) => ({
    id: s._id || `${s.name}-${i}`,
    title: s.name,
    subtitle: s.category || 'Skill',
    description: s.proficiencyLevel
      ? `Proficiency: ${s.proficiencyLevel}`
      : 'Technology I use to build modern applications.',
    meta: [s.category, s.proficiencyLevel].filter(Boolean) as string[],
    footer: (s.category || 'SKILL').toUpperCase(),
    icon: <Cpu size={16} />,
  }));

  const fallback: GridCardItem[] = items.length
    ? items
    : [
        {
          id: 's1',
          title: 'React.js',
          subtitle: 'Frontend',
          description: 'Building interactive, high-performance user interfaces.',
          meta: ['Frontend', 'Advanced'],
          footer: 'FRONTEND',
          featured: true,
          icon: <Cpu size={16} />,
        },
        {
          id: 's2',
          title: 'TypeScript',
          subtitle: 'Language',
          description: 'Writing type-safe, maintainable full-stack applications.',
          meta: ['Language', 'Advanced'],
          footer: 'LANGUAGE',
          icon: <Cpu size={16} />,
        },
        {
          id: 's3',
          title: 'Node.js',
          subtitle: 'Backend',
          description: 'Creating scalable APIs, middleware, and server logic.',
          meta: ['Backend', 'Intermediate'],
          footer: 'BACKEND',
          icon: <Cpu size={16} />,
        },
        {
          id: 's4',
          title: 'Python',
          subtitle: 'Backend',
          description: 'Scripting, automation, and algorithmic problem solving.',
          meta: ['Backend', 'Intermediate'],
          footer: 'BACKEND',
          icon: <Cpu size={16} />,
        },
        {
          id: 's5',
          title: 'MongoDB',
          subtitle: 'Database',
          description: 'Designing flexible document schemas and aggregation pipelines.',
          meta: ['Database', 'Intermediate'],
          footer: 'DATABASE',
          icon: <Cpu size={16} />,
        },
      ];

  return (
    <GridShowcase
      items={fallback}
      sectionLabel="MY TECH STACK"
      heading="Technical"
      accent="Skills"
      subheading="Technologies and tools I use to design, build, and ship production applications."
      columns={3}
      enableFilter
      loading={loading && !data}
      loadingText="Loading skills..."
      error={error}
    />
  );
}
