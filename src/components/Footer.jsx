export default function Footer() {
  const footerSections = {
    company: {
      title: 'PLATFORM',
      links: ['Analysis Engine', 'Data Sources', 'Security & Compliance', 'API Documentation'],
    },
    about: {
      title: 'COMPANY',
      links: ['About Us', 'Careers', 'Contact', 'Press Kit'],
    },
    legal: {
      title: 'LEGAL',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
    },
  }

  return (
    <footer className="bg-slate-50/70 backdrop-blur-md border-t border-slate-200">
      {/* Main Footer Content */}
      <div className="px-10 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-2 lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 bg-primary-dark rounded-sm flex items-center justify-center">
                  <span className="text-white text-xs font-bold">S</span>
                </div>
                <span className="font-bold text-lg text-primary-dark">Sentin-AI</span>
              </div>
              <p className="text-sm text-secondary leading-relaxed mb-4">
                The enterprise standard for validated geospatial intelligence and explainable decision support systems.
              </p>
              {/* Social Links */}
              <div className="flex gap-4">
                <a href="#" className="text-secondary hover:text-primary transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </a>
                <a href="#" className="text-secondary hover:text-primary transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Link Groups */}
            {Object.entries(footerSections).map(([key, section]) => (
              <div key={key}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-primary-dark mb-6">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-secondary-light">
              © 2024 SENTIN-AI Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <p className="text-sm text-secondary-light">
                System Status: All Systems Operational
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
