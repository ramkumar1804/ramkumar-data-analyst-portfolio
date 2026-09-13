import { useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]"
          width="800"
          height="800"
          viewBox="0 0 800 800"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          {/* Grid lines */}
          {Array.from({ length: 20 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="800" y2={i * 40} />
          ))}
          {Array.from({ length: 20 }, (_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="800" />
          ))}
          {/* Data points */}
          <circle cx="200" cy="300" r="3" fill="currentColor" />
          <circle cx="400" cy="200" r="3" fill="currentColor" />
          <circle cx="600" cy="350" r="3" fill="currentColor" />
          <circle cx="300" cy="500" r="3" fill="currentColor" />
          <circle cx="500" cy="450" r="3" fill="currentColor" />
          <polyline points="200,300 400,200 600,350 500,450 300,500" strokeWidth="1.5" opacity="0.5" />
        </svg>
      </div>

      <div
        className={`max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <p
          className="text-sm font-semibold tracking-[0.2em] uppercase mb-4"
          style={{ color: 'var(--accent)' }}
        >
          Hello, I'm
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight">
          {personalInfo.name}
        </h1>

        <p
          className="text-lg sm:text-xl md:text-2xl font-medium mb-6"
          style={{ color: 'var(--accent)' }}
        >
          {personalInfo.title}
        </p>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 gradient-text">
          {personalInfo.heroTagline}
        </h2>

        <p
          className="text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {personalInfo.heroDescription}
        </p>

        {/* Core Stack strip */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {['Python', 'SQL', 'Power BI', 'Excel'].map((tech) => (
            <span
              key={tech}
              className="text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full"
              style={{
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <a href="#projects" className="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            View My Projects
          </a>
          <a
            href="/assets/resume/RESUME_RAMKUMAR_SHARMA.pdf"
            download
            className="btn-secondary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Resume
          </a>
        </div>

        <div className="flex items-center justify-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg transition-all duration-200 hover:scale-110"
            style={{ color: 'var(--text-secondary)', background: 'var(--bg-card)' }}
            aria-label="GitHub Profile"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg transition-all duration-200 hover:scale-110"
            style={{ color: 'var(--text-secondary)', background: 'var(--bg-card)' }}
            aria-label="LinkedIn Profile"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
