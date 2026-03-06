import { h } from 'preact'

const Footer = () => {
  return (
    <footer className="border-t border-[var(--color-quaternary)] px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 md:flex-row">
        <span className="text-sm text-[var(--color-septenary)]">
          © {new Date().getFullYear()} Nicolae Gisca. Built with Preact + Vite.
        </span>
        <a
          href="#"
          className="text-sm text-[var(--color-denary)] transition hover:text-[var(--color-accent)]"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        >
          Back to top
        </a>
      </div>
    </footer>
  )
}

export default Footer
