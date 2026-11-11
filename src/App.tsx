import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecruiterSnapshot from './components/RecruiterSnapshot';
import About from './components/About';
import Skills from './components/Skills';
import WhatIBring from './components/WhatIBring';
import AnalyticsWorkflow from './components/AnalyticsWorkflow';
import BusinessQuestions from './components/BusinessQuestions';
import FeaturedProjects from './components/FeaturedProjects';
import AdditionalProjects from './components/AdditionalProjects';
import DashboardShowcase from './components/DashboardShowcase';
import Certifications from './components/Certifications';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProjectModal from './components/ProjectModal';
import { projects, type Project } from './data/portfolioData';

// Initialise from URL param during render (not in useEffect — avoids oxlint warning)
function getInitialProject(): Project | null {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('project');
  if (!id) return null;
  return projects.find((p) => p.id === id) ?? null;
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return (saved === 'light' ? 'light' : 'dark') as 'dark' | 'light';
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(getInitialProject);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.id);
    window.history.replaceState(null, '', url.toString());
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState(null, '', url.toString());
  };

  return (
    <div className="min-h-screen">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <RecruiterSnapshot />
        <About />
        <Skills />
        <WhatIBring />
        <AnalyticsWorkflow />
        <BusinessQuestions />
        <FeaturedProjects onSelectProject={handleSelectProject} />
        <AdditionalProjects />
        <DashboardShowcase />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
        />
      )}
    </div>
  );
}

export default App;
