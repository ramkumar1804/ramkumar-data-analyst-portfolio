import { certificates } from '../data/portfolioData';

export default function Certifications() {
  const featured = certificates.filter((c) => c.isFeatured);
  const additional = certificates.filter((c) => !c.isFeatured);

  return (
    <section id="certifications" className="py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Professional certifications and credentials in data analytics,
            SQL, Python, and business intelligence.
          </p>
        </div>

        {/* Featured Certifications */}
        <div className="mb-12">
          <h3
            className="text-lg font-semibold mb-6 flex items-center gap-2"
            style={{ color: 'var(--text-primary)' }}
          >
            <span style={{ color: 'var(--accent)' }}>★</span> Featured
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((cert) => (
              <div key={cert.id} className="card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                    style={{
                      background: 'rgba(34, 211, 238, 0.1)',
                      color: 'var(--accent)',
                    }}
                  >
                    🏆
                  </div>
                  {cert.date && (
                    <span
                      className="text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {cert.date}
                    </span>
                  )}
                </div>
                <h4
                  className="text-base font-semibold mb-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {cert.title}
                </h4>
                <p
                  className="text-sm mb-4"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {cert.issuer}
                </p>
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm w-full justify-center"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  View Certificate
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Certifications */}
        <div>
          <h3
            className="text-lg font-semibold mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            Additional Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {additional.map((cert) => (
              <div
                key={cert.id}
                className="card p-4 flex items-center justify-between"
              >
                <div>
                  <h4
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.title}
                  </h4>
                  <p
                    className="text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {cert.issuer}
                  </p>
                </div>
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium flex-shrink-0 ml-3"
                  style={{ color: 'var(--accent)' }}
                  aria-label={`View ${cert.title} certificate`}
                >
                  View →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
