import EarthGlobe from './ui/EarthGlobe'

export default function Hero() {

  return (
    <section className="relative pt-32 pb-24 px-10 overflow-hidden bg-gradient-to-br from-slate-50 to-white">

      {/* Decorative Background Blur */}

      <div className="absolute -top-12 -right-12 w-96 h-96 bg-primary-lighter rounded-full blur-3xl opacity-50" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

          {/* Left Content */}

          <div className="flex flex-col gap-6">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-lighter border border-primary-light px-3 py-2 rounded-full w-fit">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Verified Intelligence Engine V4.2
              </span>
            </div>

            {/* Headline */}

            <div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-primary-dark leading-tight mb-3">
                Trusted Intelligence from
                <span className="text-primary"> Space & Geospatial Data</span>
              </h1>
            </div>

            {/* Description */}

            <p className="text-base text-secondary leading-relaxed max-w-lg">
              Moving beyond standard AI predictions. We provide enterprise-grade geospatial analysis with built-in validation, explainable reasoning, and source-backed reliability for high-stakes decision makers.
            </p>

            {/* CTA Buttons */}

            <div className="flex gap-4 pt-4">
              <button className="flex items-center gap-3 bg-primary-dark text-white px-8 py-3 rounded-sm font-semibold hover:bg-opacity-90 transition-colors shadow-elevation-sm">
                <span>Start Analysis</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <a href="#" className="flex items-center justify-center px-8 py-3 bg-bg-light border border-border rounded-sm font-semibold text-primary-dark hover:bg-opacity-80 transition-colors">
                View Demo
              </a>
            </div>
          </div>

          {/* Right Content - Earth Globe */}

          <div className="flex justify-center lg:justify-end">
            <EarthGlobe />
          </div>
        </div>
      </div>
    </section>
  )} 