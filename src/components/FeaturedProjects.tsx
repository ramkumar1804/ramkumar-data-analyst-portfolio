import { projects, filterCategories } from '../data/portfolioData';
import { useState } from 'react';
import type { Project } from '../data/portfolioData';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const flagshipProjects = projects.filter((p) => p.isFlagship && !p.isArchivedStudy);
  const archivedStudies = projects.filter((p) => p.isArchivedStudy);

  const filteredFlagship =
    activeFilter === 'all'
      ? flagshipProjects
      : flagshipProjects.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            In-depth analytics projects demonstrating end-to-end data analysis,
            SQL, dashboarding, and business recommendations.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-200"
              style={{
                background:
                  activeFilter === cat.id
                    ? 'var(--accent)'
                    : 'var(--bg-card)',
                color:
                  activeFilter === cat.id
                    ? '#0a0f1e'
                    : 'var(--text-secondary)',
                border: `1px solid ${
                  activeFilter === cat.id ? 'var(--accent)' : 'var(--border)'
                }`,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Flagship Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredFlagship.map((project) => (
            <div key={project.id} className="card overflow-hidden">
              {/* Screenshot */}
              {project.screenshot && (
                <div
                  className="h-48 sm:h-56 overflow-hidden"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <img
                    src={project.screenshot}
                    alt={`${project.title} dashboard screenshot`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      const placeholder = target.parentElement;
                      if (placeholder) {
                        placeholder.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;background:var(--bg-secondary);color:var(--text-muted);font-size:0.75rem;">${project.title}</div>`;
                      }
                    }}
                  />
                </div>
              )}

              <div className="p-6">
                {/* Flagship badge */}
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded"
                    style={{
                      background: 'rgba(34, 211, 238, 0.15)',
                      color: 'var(--accent)',
                    }}
                  >
                    Flagship Project
                  </span>
                </div>

                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-sm mb-4 leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Pipeline */}
                {project.pipeline && (
                  <div className="mb-4">
                    <div
                      className="flex items-center flex-wrap gap-1 p-2.5 rounded-lg"
                      style={{ background: 'var(--bg-secondary)' }}
                    >
                      {project.pipeline.map((step, i) => (
                        <span key={i} className="flex items-center gap-1">
                          <span
                            className="text-xs font-medium px-2 py-0.5 rounded"
                            style={{
                              background: 'var(--bg-card)',
                              color: 'var(--text-primary)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {step}
                          </span>
                          {i < project.pipeline!.length - 1 && (
                            <span className="text-xs" style={{ color: 'var(--accent)' }}>→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Business areas */}
                {project.businessAreas && (
                  <div className="mb-4">
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Business Focus
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.businessAreas.map((area) => (
                        <span
                          key={area}
                          className="text-xs px-2 py-1 rounded"
                          style={{
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Verified metrics */}
                {project.verifiedMetrics && (
                  <div className="mb-4 flex flex-wrap gap-3">
                    {Object.entries(project.verifiedMetrics).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="text-center px-3 py-2 rounded-lg"
                          style={{ background: 'var(--bg-secondary)' }}
                        >
                          <p
                            className="text-lg font-bold"
                            style={{ color: 'var(--accent)' }}
                          >
                            {value}
                          </p>
                          <p
                            className="text-xs"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {key}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="btn-primary text-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                    View Case Study
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFlagship.length === 0 && (
          <div className="text-center py-12">
            <p style={{ color: 'var(--text-muted)' }}>
              No flagship projects match this filter. Try selecting a different category.
            </p>
          </div>
        )}

        {/* Earlier practice studies */}
        {archivedStudies.length > 0 && (
          <div className="mt-14">
            <div className="text-center mb-6">
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                Earlier practice studies
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Foundational projects kept for reference — the four flagship projects above are the most recent work.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {archivedStudies.map((project) => (
                <div
                  key={project.id}
                  className="card overflow-hidden opacity-80"
                >
                  {project.screenshot && (
                    <div
                      className="h-36 overflow-hidden"
                      style={{ borderBottom: '1px solid var(--border)' }}
                    >
                      <img
                        src={project.screenshot}
                        alt={`${project.title} screenshot`}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          const placeholder = target.parentElement;
                          if (placeholder) {
                            placeholder.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;background:var(--bg-secondary);color:var(--text-muted);font-size:0.75rem;">${project.title}</div>`;
                          }
                        }}
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h4
                      className="text-base font-semibold mb-2"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h4>
                    <p
                      className="text-sm mb-3 leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
