import { personalInfo, education } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Getting to know who I am and what drives my work in data analytics.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-3 space-y-4">
            <p
              className="text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {personalInfo.aboutText}
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Building practical analytics solutions through data cleaning, exploratory
              analysis, SQL, KPI development, dashboarding, customer analytics, and
              business recommendations.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              I'm actively seeking <strong style={{ color: 'var(--text-primary)' }}>Data Analyst</strong> and{' '}
              <strong style={{ color: 'var(--text-primary)' }}>Business Analyst</strong> opportunities
              where I can apply my analytical skills to solve real business problems.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="card p-6 text-center">
              <div
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold"
                style={{
                  background: 'linear-gradient(135deg, var(--accent), #818cf8)',
                  color: '#0a0f1e',
                }}
              >
                RS
              </div>
              <h3 className="text-xl font-bold mb-1">{personalInfo.name}</h3>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: 'var(--accent)' }}
              >
                {personalInfo.title}
              </p>
              <p
                className="text-sm mb-4"
                style={{ color: 'var(--text-secondary)' }}
              >
                {personalInfo.location}
              </p>

              <div
                className="space-y-2 text-sm text-left pt-4"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Degree</span>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>B.Tech IT</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Status</span>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{education.status}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Honours</span>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{education.honours}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Graduation</span>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{education.expectedGraduation}</span>
                </div>
              </div>

              <div
                className="mt-4 pt-4 text-sm font-medium"
                style={{
                  borderTop: '1px solid var(--border)',
                  color: 'var(--accent)',
                }}
              >
                Open to Data Analyst and Business Analyst opportunities.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
