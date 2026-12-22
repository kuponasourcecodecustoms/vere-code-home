import { useCallback, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Intro from './components/Intro/Intro';
import Layout from './components/Layout/Layout';
import LandingPage from './pages/LandingPage/LandingPage';
import PortfolioPage from './pages/PortfolioPage/PortfolioPage';

export default function App() {
  const { pathname } = useLocation();

  // The intro plays once, only when the site is opened on the landing page,
  // and is skipped for people who prefer reduced motion.
  const [introDone, setIntroDone] = useState(
    () => pathname !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const finishIntro = useCallback(() => setIntroDone(true), []);

  return (
    <>
      {!introDone && <Intro onDone={finishIntro} />}
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
