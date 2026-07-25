export default function Dashboard() {
  return (
    <section className="py-24 px-10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-primary-dark mb-4">
            Intelligence Command Center
          </h2>
          <p className="text-base text-secondary max-w-2xl mx-auto">
            Access the global truth layer through a dashboard designed for analysts who demand precision and speed.
          </p>
        </div>

        {/* Dashboard Container */}
        <div className="rounded-md border border-border bg-white overflow-hidden shadow-elevation-lg">
          {/* Browser Header */}
          <div className="bg-primary-lighter border-b border-border h-10 px-4 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-400 opacity-40" />
            <div className="w-3 h-3 rounded-full bg-gray-400" />
            <div className="w-3 h-3 rounded-full bg-blue-400 opacity-40" />
            <div className="flex-1 ml-6">
              <input
                type="text"
                value="https://app.trustedintel.com/dashboard/global-monitoring"
                readOnly
                className="w-full bg-bg-light px-3 py-1 text-xs text-secondary-light rounded-sm border border-border"
              />
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="flex h-96 bg-white">
            {/* Sidebar */}
            <div className="w-60 bg-bg-lighter border-r border-border p-4 flex flex-col gap-3">
              <div className="h-8 bg-primary-lighter rounded-sm" />
              <div className="h-8 bg-primary rounded-sm" />
              <div className="h-8 bg-primary-lighter rounded-sm" />
              <div className="flex-1" />
              <div className="p-3 bg-primary-lighter rounded-sm">
                <p className="text-xs font-semibold text-secondary-light">SYSTEM HEALTH: 99.8%</p>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col p-4">
              {/* Stats Row */}
              <div className="flex gap-4 mb-4">
                <div className="flex-1 p-3 bg-bg-light border border-border rounded-sm">
                  <p className="text-xs text-secondary-light font-semibold mb-2">TRUST SCORE</p>
                  <p className="text-2xl font-bold text-primary">98.4%</p>
                </div>
                <div className="flex-1 p-3 bg-bg-light border border-border rounded-sm">
                  <p className="text-xs text-secondary-light font-semibold mb-2">ACTIVE MONITORS</p>
                  <p className="text-2xl font-bold text-primary-dark">1,240</p>
                </div>
                <div className="flex-1 p-3 bg-bg-light border border-border rounded-sm">
                  <p className="text-xs text-secondary-light font-semibold mb-2">ALERTS (24H)</p>
                  <p className="text-2xl font-bold text-accent-red">12</p>
                </div>
              </div>

              {/* Map Preview */}
              <div className="flex-1 bg-gradient-to-br from-blue-400 to-blue-600 rounded-md relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white/50">
                  <div className="text-center">
                    <p className="text-2xl font-bold">🌐</p>
                    <p className="text-xs font-semibold mt-2">Global Intelligence Map</p>
                  </div>
                </div>

                {/* Floating Overlay */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-border rounded-sm px-4 py-3 shadow-elevation-md">
                  <div className="flex items-center justify-between mb-2 gap-4">
                    <p className="text-xs font-bold text-primary-dark">Signal Consistency</p>
                    <p className="text-xs font-semibold text-primary">HIGH</p>
                  </div>
                  <div className="w-48 h-1 bg-primary-lighter rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-primary rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
