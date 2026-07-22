import Card from './ui/Card'

const reasons = [
  {
    icon: '📊',
    title: 'Raw Data',
    description: 'Standard AI often relies on black-box predictions without context. In high-stakes environments, simple probability isn\'t enough to justify billion-dollar risks.',
    status: 'UNVERIFIED',
    statusColor: 'text-primary-dark',
  },
  {
    icon: '✓',
    title: 'Trusted AI',
    description: 'Cross-validated geospatial intelligence that checks multiple sensor types against ground truth to eliminate hallucinations and sensor noise.',
    status: 'VALIDATED',
    statusColor: 'text-primary',
    highlighted: true,
  },
  {
    icon: '🔍',
    title: 'Explainable Decisions',
    description: 'Every prediction is backed by a lineage of evidence. We show the \'why\' behind every signal so you can defend your decisions to stakeholders.',
    status: 'AUDIT READY',
    statusColor: 'text-primary-dark',
  },
]

export default function WhyTrustedAI() {
  return (
    <section className="py-24 px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-primary-dark mb-6">
            Why Traditional AI Isn't Enough
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full mx-auto" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <Card
              key={index}
              icon={reason.icon}
              title={reason.title}
              description={reason.description}
              status={reason.status}
              statusColor={reason.statusColor}
              highlighted={reason.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
