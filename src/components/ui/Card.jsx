export default function Card({ icon, title, description, status, statusColor, highlighted }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-200/60 ${
      highlighted
      ? 'border-2 border-primary bg-white/90 backdrop-blur-md'
      : 'border border-slate-200 bg-white/80 backdrop-blur-md hover:border-blue-300'
      }`}
      >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <div className="absolute -top-24 -left-24 h-60 w-60 rounded-full bg-blue-400/15 blur-3xl group-hover:translate-x-20 group-hover:translate-y-20 transition-all duration-700"></div>
      </div>
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-blue-300 transition-all duration-500"></div>
      
      {/* Content */}
      <div className="relative z-10 p-8 flex flex-col gap-4 transition-all duration-500 group-hover:-translate-y-1">
       
      {/* Icon */}
        <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-2xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
          {icon}
        </div>

        {/* Title */}
        <h3 className={`text-2xl font-bold transition-all duration-300 group-hover:text-blue-600 ${
            highlighted ? "text-primary" : "text-primary-dark"
        }`}>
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
          <span className={`text-xs font-semibold uppercase tracking-wider transition-all duration-300 group-hover:tracking-[0.25em] ${statusColor}`}>
            {status}
          </span>
          <div className="w-5 h-5 rounded-full bg-gray-200" />
        </div>
      </div>

    </div>
  )
}
