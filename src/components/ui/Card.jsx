export default function Card({ icon, title, description, status, statusColor, highlighted }) {
  return (
    <div className={`relative rounded-md overflow-hidden transition-all ${
      highlighted 
        ? 'border-2 border-primary bg-white shadow-elevation-lg' 
        : 'border border-border bg-bg-light'
    }`}>
      {/* Content */}
      <div className="p-8 flex flex-col gap-4">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-sm flex items-center justify-center text-2xl ${
          highlighted ? 'bg-primary-lighter' : 'bg-primary-lighter'
        }`}>
          {icon}
        </div>

        {/* Title */}
        <h3 className={`text-2xl font-bold ${highlighted ? 'text-primary' : 'text-primary-dark'}`}>
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-secondary leading-relaxed">
          {description}
        </p>

        {/* Divider */}
        <div className="border-t border-border opacity-50 pt-6" />

        {/* Status Footer */}
        <div className="flex items-center justify-between">
          <span className={`text-xs font-semibold uppercase tracking-wider ${statusColor}`}>
            {status}
          </span>
          <div className="w-5 h-5 rounded-full bg-gray-200" />
        </div>
      </div>

      {/* Highlighted Badge */}
      {highlighted && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs font-semibold uppercase tracking-wider px-4 py-1 rounded-full">
          The Trusted Choice
        </div>
      )}
    </div>
  )
}
