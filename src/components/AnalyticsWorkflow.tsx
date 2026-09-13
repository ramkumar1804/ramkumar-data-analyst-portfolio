import { workflowSteps } from '../data/portfolioData';

export default function AnalyticsWorkflow() {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="section-title">How I Work With Data</h2>
          <p className="section-subtitle">
            My structured approach to solving business problems through data analytics.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workflowSteps.map((step, index) => (
            <div
              key={step.step}
              className="card p-5 relative"
              style={{
                borderTop: index < 4 ? '3px solid var(--accent)' : undefined,
              }}
            >
              <span
                className="text-3xl font-bold mb-3 block"
                style={{ color: 'var(--accent)', opacity: 0.3 }}
              >
                {step.step}
              </span>
              <h3
                className="text-base font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
