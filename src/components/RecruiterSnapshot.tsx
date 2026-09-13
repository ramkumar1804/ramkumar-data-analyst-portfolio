import { education } from '../data/portfolioData';

const snapshotItems = [
  { label: 'Degree', value: 'B.Tech Information Technology' },
  { label: 'Specialization', value: 'Data Science Honours' },
  { label: 'Overall CGPA', value: education.overallCGPA },
  { label: 'Recent Semester CGPA', value: education.recentCGPA },
  { label: 'Honours CGPA', value: education.honoursCGPA },
  { label: 'Core Stack', value: 'Python • SQL • Power BI • Excel' },
];

const projectMetrics = [
  { value: '3,900+', label: 'Customer Transactions Analyzed' },
  { value: '9,000+', label: 'Emergency Room Records Analyzed' },
  { value: '47', label: 'SQL Business Analyses' },
  { value: '14+', label: 'Analytics Projects' },
];

export default function RecruiterSnapshot() {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          className="rounded-2xl p-6 sm:p-8"
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
          }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {snapshotItems.map((item) => (
              <div key={item.label} className="text-center">
                <p
                  className="text-xs font-medium uppercase tracking-wider mb-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.label}
                </p>
                <p
                  className="text-sm font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div
            className="pt-6"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {projectMetrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <p
                    className="text-2xl sm:text-3xl font-bold mb-1"
                    style={{ color: 'var(--accent)' }}
                  >
                    {metric.value}
                  </p>
                  <p
                    className="text-xs sm:text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Seeking status */}
          <div
            className="mt-6 pt-4 text-center"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <p
              className="text-sm font-medium"
              style={{ color: 'var(--accent)' }}
            >
              Currently seeking Data Analyst and Business Analyst opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
