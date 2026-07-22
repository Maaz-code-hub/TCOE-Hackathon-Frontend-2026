const workflowSteps = [
  {
    number: '01',
    title: 'Data Ingestion',
    description: 'Multi-modal\nsatellite and IoT\nstreams.',
  },
  {
    number: '02',
    title: 'Validation',
    description: 'Spectral\nconsistency &\ntemporal logic\nchecks.',
  },
  {
    number: '03',
    title: 'Trust Scoring',
    description: 'Calculating\nconfidence\nintervals per pixel.',
    highlighted: true,
  },
  {
    number: '04',
    title: 'Reasoning',
    description: 'Explainable AI\nlogic generation.',
  },
  {
    number: '05',
    title: 'Human Review',
    description: 'Expert-in-the-loop\nfinal verification.',
  },
]

export default function ValidationPipeline() {
  return (
    <section className="py-24 px-10 bg-bg-lighter">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            The Process
          </p>
          <h2 className="text-5xl font-extrabold text-primary-dark">
            Autonomous Validation Pipeline
          </h2>
        </div>

        {/* Workflow Steps */}
        <div className="flex flex-wrap items-center justify-between gap-6 lg:gap-2">
          {workflowSteps.map((step, index) => (
            <div key={index} className="flex items-center gap-6 lg:gap-2 flex-1 min-w-max">
              {/* Step Card */}
              <div className={`w-44 px-6 py-6 rounded-md border transition-all ${
                step.highlighted
                  ? 'bg-primary text-white border-primary shadow-elevation-lg scale-110'
                  : 'bg-bg-light border-border'
              }`}>
                <p className={`text-xs font-semibold mb-3 opacity-70 ${step.highlighted ? 'text-white' : 'text-secondary-light'}`}>
                  {step.number}
                </p>
                <h3 className={`text-lg font-semibold mb-3 ${step.highlighted ? 'text-white' : 'text-primary-dark'}`}>
                  {step.title}
                </h3>
                <p className={`text-sm whitespace-pre-line leading-relaxed ${
                  step.highlighted ? 'text-white opacity-90' : 'text-secondary'
                }`}>
                  {step.description}
                </p>
              </div>

              {/* Divider */}
              {index < workflowSteps.length - 1 && (
                <div className="hidden lg:block w-8 h-px bg-border flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
