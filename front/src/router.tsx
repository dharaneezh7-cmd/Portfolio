import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './components/layout/layout';
import { Home } from './pages/home/Hero';
import { About } from './pages/about/about';
import { SkillsPage } from './pages/skills/skills';
import { ExperiencePage } from './pages/experience/experience';
import { ProjectsPage } from './pages/projects/projects';
import { EducationPage } from './pages/education/education';
import { AchievementsPage } from './pages/achievements/achievements';
import { ContactPage } from './pages/contact/contact';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProtectedRoute } from './pages/admin/ProtectedRoute';
import { CustomPageView } from './pages/custom/CustomPageView';
import { FeatureSamplePage } from './pages/features/FeatureSamplePage';
import { StocksPage } from './pages/stocks/stocks';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'skills', element: <SkillsPage /> },
      { path: 'experience', element: <ExperiencePage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'education', element: <EducationPage /> },
      { path: 'achievements', element: <AchievementsPage /> },
      { path: 'stocks', element: <StocksPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'features/:slug', element: <FeatureSamplePage /> },
      { path: 'admin/login', element: <AdminLogin /> },
      {
        path: 'admin',
        element: (
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      { path: '*', element: <CustomPageView /> },
    ],
  },
]);
