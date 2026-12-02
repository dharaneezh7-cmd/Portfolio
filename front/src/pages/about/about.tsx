import { User, Compass, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { GridShowcase, type GridCardItem } from '../../components/layout/GridShowcase';

const ICONS = [
  <User key="user" size={16} />,
  <Compass key="compass" size={16} />,
  <Sparkles key="sparkles" size={16} />,
];

export function About() {
  const { data, loading, error } = usePortfolio();
  const aboutItems = data?.about || [];

  const cards: GridCardItem[] = aboutItems.flatMap((a, idx) => {
    const base: GridCardItem = {
      id: a._id || `about-${idx}`,
      title: a.title || 'About Me',
      subtitle: a.subtitle,
      description: (a.paragraphs && a.paragraphs[0]) || 'Learn more about my background and interests.',
      meta: a.highlights?.map((h) => `${h.value} ${h.label}`) || [],
      footer: 'PROFILE',
      featured: idx === 0,
      icon: ICONS[0],
    };
    const extra: GridCardItem[] = (a.paragraphs || []).slice(1).map((p, i) => ({
      id: `${a._id || idx}-p-${i}`,
      title: i === 0 ? 'Journey' : i === 1 ? 'Interests' : 'Mindset',
      subtitle: a.subtitle,
      description: p,
      meta: a.highlights?.map((h) => `${h.value} ${h.label}`) || [],
      footer: 'ABOUT',
      icon: ICONS[(i + 1) % ICONS.length],
    }));
    return [base, ...extra];
  });

  const fallback: GridCardItem[] = cards.length
    ? cards
    : [
        {
          id: 'fallback-1',
          title: 'About Me',
          subtitle: 'Building ideas into digital experiences.',
          description:
            "I'm a Software Systems student and aspiring full-stack developer who enjoys building meaningful digital products.",
          meta: ['03+ Projects', '10+ Technologies', '100% Learning'],
          footer: 'PROFILE',
          featured: true,
          icon: ICONS[0],
        },
        {
          id: 'fallback-2',
          title: 'Interests',
          subtitle: 'What I enjoy working on',
          description:
            'My interests include frontend development, backend architecture, database management, problem-solving, and exploring modern technologies.',
          meta: ['Frontend', 'Backend', 'Databases'],
          footer: 'FOCUS',
          icon: ICONS[1],
        },
        {
          id: 'fallback-3',
          title: 'Mindset',
          subtitle: 'How I build',
          description:
            'I believe in continuous learning, writing maintainable code, and creating applications that solve real-world problems.',
          meta: ['Clean Code', 'Growth', 'Impact'],
          footer: 'VALUES',
          icon: ICONS[2],
        },
      ];

  return (
    <GridShowcase
      items={fallback}
      sectionLabel="GET TO KNOW ME"
      heading="About"
      accent="Me"
      subheading="My background, engineering interests, and approach to building scalable software."
      columns={3}
      loading={loading && !data}
      loadingText="Loading about information..."
      error={error}
    />
  );
}
