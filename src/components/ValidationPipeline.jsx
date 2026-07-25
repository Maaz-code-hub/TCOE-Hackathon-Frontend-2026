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
    <section className="py-24 px-10 bg-transparent">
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
              <div className="
group
w-44
px-6
py-6
rounded-2xl
bg-white/80
backdrop-blur-md
border
border-slate-200
transition-all
duration-500
hover:-translate-y-3
hover:bg-slate-900
hover:border-cyan-400
hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]
cursor-pointer
">
                <p className="text-xs font-semibold mb-3 text-slate-400 group-hover:text-cyan-400 transition-colors">
                  {step.number}
                </p>
               <h3 className="text-lg font-semibold mb-3 text-slate-900 group-hover:text-cyan-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm whitespace-pre-line leading-relaxed text-slate-500 group-hover:text-white transition-colors">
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
