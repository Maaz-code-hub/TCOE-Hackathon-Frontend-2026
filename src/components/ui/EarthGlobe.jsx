export default function EarthGlobe() {
  return (
    <div className="relative w-80 h-80 rounded-full overflow-hidden shadow-earth">
      {/* White overlay base */}
      <div className="absolute inset-0 bg-white rounded-full" />

      {/* Earth image placeholder - in production, replace with actual image */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-600 rounded-full flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-3xl font-bold mb-2">🌍</div>
          <p className="text-sm font-semibold">Earth Globe</p>
          <p className="text-xs opacity-75">Replace with actual image</p>
        </div>
      </div>

      {/* Inner shadow for depth */}
      <div className="absolute inset-0 rounded-full shadow-inner" style={{
        boxShadow: 'inset 0px 0px 6px 11px rgba(0, 0, 0, 0.25)'
      }} />
    </div>
  )
}
