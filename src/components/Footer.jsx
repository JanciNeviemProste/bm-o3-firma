export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <a href="#domov" className="flex items-center gap-2 text-white font-bold text-lg mb-4 transition-all duration-300 hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
              <span className="text-blue-500 text-2xl" aria-hidden="true">⚡</span>
              <span style={{ fontFamily: "'Playfair Display', serif" }}>Peter Elektro</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Profesionálne elektrikárske služby v Bratislave a okolí.
              Certifikovaný elektrikár s viac ako 15-ročnou praxou.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Rýchle odkazy</h3>
            <nav aria-label="Odkazy v pätičke">
              <ul className="flex flex-col gap-2">
                {[
                  { label: 'Domov', href: '#domov' },
                  { label: 'Služby', href: '#sluzby' },
                  { label: 'Kontakt', href: '#kontakt' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact summary */}
          <div>
            <h3 className="text-white font-semibold mb-4">Kontakt</h3>
            <address className="not-italic text-gray-400 text-sm flex flex-col gap-2">
              <p>Bajkalská 21, 821 01 Bratislava</p>
              <a
                href="tel:+421907123456"
                className="hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              >
                +421 907 123 456
              </a>
              <a
                href="mailto:peter@elektro-bratislava.sk"
                className="hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              >
                peter@elektro-bratislava.sk
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Peter Elektro. Všetky práva vyhradené.</p>
        </div>
      </div>
    </footer>
  )
}
