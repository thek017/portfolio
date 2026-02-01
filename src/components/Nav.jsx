export default function Nav({ mobileMenuOpen, setMobileMenuOpen }) {
  const links = [
    { href: '#About', label: 'About' },
    { href: '#Skills', label: 'Skills' },
    { href: '#Projects', label: 'Projects' },
    { href: '#Contact', label: 'Contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-white/10 via-white/5 to-white/10 backdrop-blur-xl border-b border-white/30 shadow-lg">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Main navigation">
        <a href="#" className="text-xl font-bold text-white hover:text-yellow-300 transition-all duration-300 hover:scale-110">
          Portfolio
        </a>

        {/* Desktop links */}
        <ul className="hidden sm:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="text-white font-bold relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-yellow-400 after:via-pink-500 after:to-purple-600 after:transition-all hover:after:w-full transition-all hover:scale-110"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="sm:hidden p-2 rounded-lg text-white hover:bg-white/20 transition-all"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`sm:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
        aria-hidden={!mobileMenuOpen}
      >
        <ul className="px-4 py-4 space-y-2 border-t border-white/30 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="block py-2 text-white font-bold hover:text-yellow-300 hover:translate-x-2 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
