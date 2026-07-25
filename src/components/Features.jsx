const features = [
  {
    icon: '🔗',
    title: 'Multi-Source Integration',
    description: 'Harmonize SAR, Optical, and Hyperspectral data into a single unified intelligence feed.',
  },
  {
    icon: '⚙️',
    title: 'AI Validation Engine',
    description: 'Automated sanity checks for data drift and atmospheric interference in real-time.',
  },
  {
    icon: '📈',
    title: 'Dynamic Trust Scoring',
    description: 'Real-time confidence scoring based on historical accuracy and current environmental factors.',
  },
  {
    icon: '💡',
    title: 'Explainable AI',
    description: 'Visual heatmaps showing exactly which pixels drove the AI\'s final classification or alert.',
  },
  {
    icon: '👥',
    title: 'Human-in-the-Loop',
    description: 'Collaborative workspace for analysts to override or confirm AI signals globally.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Decisions',
    description: 'Webhooks and API triggers that activate responses the moment a high-confidence signal is detected.',
  },
]

export default function Features() {
  return (
    <section className="py-24 px-10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12 mb-16">
          <div className="flex-1 max-w-2xl">
            <h2 className="text-5xl font-extrabold text-primary-dark mb-4 leading-tight">
              Enterprise Infrastructure for<br />High-Precision Intel
            </h2>
            <p className="text-base text-secondary">
              Built to scale across global portfolios with zero-latency updates and massive data throughput.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-primary font-semibold hover:text-opacity-80 transition-colors whitespace-nowrap">
            Browse Platform Architecture
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-md border border-border bg-white/80 backdrop-blur-md hover:shadow-elevation-sm transition-all hover:border-primary/30"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-sm bg-primary-lighter flex items-center justify-center text-2xl mb-4">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-primary-dark mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
