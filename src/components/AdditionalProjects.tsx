import { projects, filterCategories } from '../data/portfolioData';
import { useState } from 'react';
export default function AdditionalProjects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const additionalProjects = projects.filter((p) => !p.isFlagship);
  const filtered =
    activeFilter === 'all'
      ? additionalProjects
      : additionalProjects.filter((p) => p.categories.includes(activeFilter));

  return (
    <section
      className="py-14 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">Additional Analytics Projects</h2>
          <p className="section-subtitle">
            A broader library of analytics projects across SQL, Power BI, Excel,
            and Python.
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

        {/* Project count + Reset */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Showing {filtered.length} of {additionalProjects.length} projects
          </p>
          {activeFilter !== 'all' && (
            <button
              onClick={() => setActiveFilter('all')}
              className="text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
              style={{
                background: 'var(--bg-card)',
                color: 'var(--accent)',
                border: '1px solid var(--accent)',
              }}
            >
              Reset filter
            </button>
          )}
        </div>

        {/* Project Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <div key={project.id} className="card overflow-hidden">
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
                <h3
                  className="text-base font-semibold mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-sm mb-3 leading-relaxed line-clamp-2"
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
                  className="btn-secondary text-sm w-full justify-center"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p style={{ color: 'var(--text-muted)' }}>
              No additional projects match this filter.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
