export default function FinalCTA() {
  return (
    <section className="py-24 px-10 bg-transparent">
      <div className="max-w-4xl mx-auto text-center bg-slate-900/90 text-white rounded-3xl p-12 lg:p-16 backdrop-blur-md shadow-2xl border border-slate-800/60">
        {/* Heading */}
        <h2 className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
          Make Decisions You Can Trust
        </h2>

        {/* Description */}
        <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
          Join the world's leading analysts who rely on Trusted Intelligence for validated, explainable, and actionable geospatial insights.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-primary text-white px-8 py-3 rounded-sm font-semibold hover:bg-opacity-90 transition-colors shadow-elevation-lg">
            Get Started Now
          </button>
          <a href="#" className="px-8 py-3 border border-slate-600 rounded-sm font-semibold hover:bg-white/10 transition-colors">
            Contact Sales
          </a>
        </div>
      </div>
    </section>
  )
}
