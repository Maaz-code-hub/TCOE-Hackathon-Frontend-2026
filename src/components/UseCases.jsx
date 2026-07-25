const useCases = [
  {
    title: 'Flood Monitoring',
    description: 'Real-time flood depth assessment and infrastructure vulnerability forecasting.',
    icon: '🌊',
  },
  {
    title: 'Wildfire Detection',
    description: 'Early detection using thermal anomalies and multi-temporal vegetation analysis.',
    icon: '🔥',
  },
  {
    title: 'Climate Risk Assessment',
    description: 'Quantifying long-term physical climate risks for institutional asset portfolios.',
    icon: '🌍',
  },
  {
    title: 'Infrastructure Monitoring',
    description: 'Autonomous deformation monitoring for critical energy and transport assets.',
    icon: '🏗️',
  },
]

export default function UseCases() {
  return (
    <section className="py-24 px-10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-primary-dark mb-6">
            Mission-Critical Applications
          </h2>
          <p className="text-base text-secondary max-w-2xl mx-auto">
            Transforming raw geospatial noise into operational intelligence across industries.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <div key={index} className="group rounded-md border border-border overflow-hidden bg-white/80 backdrop-blur-md hover:shadow-elevation-md transition-all">
              {/* Image Placeholder */}
              <div className="h-44 bg-gradient-to-br from-slate-200 to-slate-300 relative overflow-hidden group-hover:opacity-90 transition-opacity flex items-center justify-center">
                <span className="text-4xl">{useCase.icon}</span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-primary-dark mb-2">
                  {useCase.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {useCase.description}
                </p>
              </div>

              {/* Read Case Study Link (hover state) */}
              <div className="px-6 pb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <a href="#" className="text-sm font-semibold text-primary hover:text-opacity-80 transition-colors">
                  Read Case Study →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
