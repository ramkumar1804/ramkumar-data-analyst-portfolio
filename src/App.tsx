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
import { type Project } from './data/portfolioData';

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return (saved === 'light' ? 'light' : 'dark') as 'dark' | 'light';
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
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
        <FeaturedProjects onSelectProject={setSelectedProject} />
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
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

export default App;
