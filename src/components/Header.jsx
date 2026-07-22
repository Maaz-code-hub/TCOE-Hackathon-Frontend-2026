export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-primary-dark rounded-md flex items-center justify-center">
            <span className="text-white text-xs font-bold">S</span>
          </div>
          <span className="font-bold text-lg text-primary-dark">Sentin-AI</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-secondary">
          <a href="#" className="hover:text-primary transition-colors">Platform</a>
          <a href="#" className="hover:text-primary transition-colors">Analysis</a>
          <a href="#" className="hover:text-primary transition-colors">Reports</a>
        </nav>

        {/* CTA Button */}
        <button className="hidden md:block bg-primary-dark text-white px-6 py-2 rounded-sm font-semibold hover:bg-opacity-90 transition-colors">
          Get Started
        </button>
      </div>
    </header>
  )
}
