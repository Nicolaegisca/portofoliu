import { h } from 'preact'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = ({ theme, onToggleTheme }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-quaternary)] bg-[var(--color-primary)]/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4" aria-label="Main navigation">
        <a href="#" className="text-lg font-semibold text-[var(--color-fg)] transition hover:text-[var(--color-accent)]">
          Nicolae Gisca
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="text-sm text-[var(--color-denary)] transition hover:text-[var(--color-fg)]">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-quinary)] text-[var(--color-fg)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <i className="fas fa-sun text-lg" aria-hidden="true" />
            ) : (
              <i className="fas fa-moon text-lg" aria-hidden="true" />
            )}
          </button>
          <a
            href='#contact'
            className="rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-hover)]"
          >
            Hire me
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
