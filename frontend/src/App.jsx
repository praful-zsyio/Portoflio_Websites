import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { fetchPortfolioOverview } from './api/portfolioApi';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/modals/ProjectModal';
import { ReachOutModal } from './components/modals/ReachOutModal';
import { FALLBACK_PORTFOLIO } from './data/fallbackPortfolio';
import { CreatorPage } from './pages/CreatorPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';
import { WorkPage } from './pages/WorkPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  return null;
}

function AppShell({ skipLoading = false }) {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(!skipLoading);
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);
  const [reachOutOpen, setReachOutOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchPortfolioOverview(controller.signal)
      .then((data) => setPortfolio(data))
      .catch(() => {
        // Keep bundled fallback portfolio when API is unreachable
      });

    return () => controller.abort();
  }, []);

  const handleProjectsChange = (nextProjects) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: nextProjects,
      metrics: {
        ...prev.metrics,
        projects_count: nextProjects.length,
      },
    }));
  };

  const handleCreatorChannelsChange = (nextChannels) => {
    setPortfolio((prev) => ({
      ...prev,
      creator_channels: nextChannels,
    }));
  };

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <div className="min-h-screen bg-bg text-text-primary selection:bg-[#89AACC]/30 selection:text-text-primary">
        <ScrollManager />
        <Navbar onOpenSayHi={() => setReachOutOpen(true)} />

        <main>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <HomePage
                    portfolio={portfolio}
                    onReachOut={() => setReachOutOpen(true)}
                    onSelectProject={setSelectedProject}
                  />
                }
              />
              <Route
                path="/creator"
                element={
                  <CreatorPage
                    portfolio={portfolio}
                    onCreatorChannelsChange={handleCreatorChannelsChange}
                    onReachOut={() => setReachOutOpen(true)}
                  />
                }
              />
              <Route
                path="/projects"
                element={
                  <ProjectsPage
                    portfolio={portfolio}
                    onSelectProject={setSelectedProject}
                    onReachOut={() => setReachOutOpen(true)}
                  />
                }
              />
              <Route
                path="/work"
                element={
                  <WorkPage
                    portfolio={portfolio}
                    onProjectsChange={handleProjectsChange}
                    onSelectProject={setSelectedProject}
                    onReachOut={() => setReachOutOpen(true)}
                  />
                }
              />
              <Route
                path="/experience"
                element={
                  <ExperiencePage
                    portfolio={portfolio}
                    onReachOut={() => setReachOutOpen(true)}
                  />
                }
              />
              <Route
                path="/resume"
                element={
                  <ResumePage
                    portfolio={portfolio}
                    onReachOut={() => setReachOutOpen(true)}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>

        <ReachOutModal
          open={reachOutOpen}
          profile={portfolio.profile}
          onClose={() => setReachOutOpen(false)}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </>
  );
}

export function App({ skipLoading = false }) {
  return (
    <BrowserRouter>
      <AppShell skipLoading={skipLoading} />
    </BrowserRouter>
  );
}

export default App;
