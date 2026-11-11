import { useState } from 'react';
import { projects } from '../data/portfolioData';

const showcaseIds = [
  'telecom-churn',
  'banking-analytics',
  'zepto-inventory',
  'customer-behaviour',
  'hospital-er',
  'sales-performance',
  'mobile-sales',
  'madhav-ecommerce',
  'vrinda-store',
  'fnp-sales',
  'weather',
  'survey',
];

export default function DashboardShowcase() {
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null);

  const showcaseProjects = showcaseIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is (typeof projects)[number] => p != null && p.screenshot != null);

  return (
    <>
      <section className="py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title">Dashboard Showcase</h2>
            <p className="section-subtitle">
              Actual dashboards built using Power BI, Excel, and Python across real analytics projects.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {showcaseProjects.map((project) => (
              <div key={project.id} className="card overflow-hidden group">
                <button
                  type="button"
                  className="w-full block cursor-pointer"
                  onClick={() =>
                    setPreviewImage({
                      src: project.screenshot!,
                      title: project.title,
                    })
                  }
                  aria-label={`Preview ${project.title} dashboard`}
                >
                  <div
                    className="h-40 sm:h-44 overflow-hidden"
                    style={{ borderBottom: '1px solid var(--border)' }}
                  >
                    <img
                      src={project.screenshot}
                      alt={`${project.title} dashboard`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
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
                </button>
                <div className="p-4">
                  <h3
                    className="text-sm font-semibold mb-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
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
                    className="text-xs font-medium flex items-center gap-1.5 transition-colors"
                    style={{ color: 'var(--accent)' }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View Project
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Preview Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.85)' }}
          onClick={() => setPreviewImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${previewImage.title} preview`}
        >
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-10 right-0 p-2 rounded-lg transition-colors"
              style={{ color: 'white' }}
              aria-label="Close preview"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <img
              src={previewImage.src}
              alt={previewImage.title}
              className="w-full rounded-lg shadow-2xl"
            />
            <p className="text-center mt-3 text-sm font-medium" style={{ color: 'white' }}>
              {previewImage.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
