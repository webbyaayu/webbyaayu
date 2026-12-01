import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import SaffronDemo from './pages/demos/SaffronDemo';
import FormaDemo from './pages/demos/FormaDemo';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/demos/saffron-table" element={<SaffronDemo />} />
        <Route path="/demos/forma-goods" element={<FormaDemo />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
