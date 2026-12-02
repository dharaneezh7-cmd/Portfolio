import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './footer';
import { useEffect } from 'react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const MainLayout = () => {
  return (
    <div className="main-layout min-h-screen overflow-x-hidden bg-[#0A0A0C] text-white">
      <ScrollToTop />
      <Navbar />
      <main className="pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;