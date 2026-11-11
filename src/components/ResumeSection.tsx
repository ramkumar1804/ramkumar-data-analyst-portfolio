import { personalInfo } from '../data/portfolioData';

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="py-14 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="section-title">Resume</h2>
        <p
          className="text-base sm:text-lg mb-8 leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          View my resume for a concise overview of my education, technical
          skills, projects, and certifications.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={personalInfo.resumePath}
            download
            className="btn-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Resume
          </a>
          <a
            href={personalInfo.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
}
