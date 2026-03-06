import { h } from 'preact'

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-28 md:pt-28 md:pb-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--color-quaternary),transparent)]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
          Hello, I'm
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-[var(--color-fg)] md:text-5xl lg:text-6xl">
          Nicolae Gisca
        </h1>
        <p className="mt-4 text-xl text-[var(--color-accent)] md:text-2xl">
          Junior Frontend Developer
        </p>
        <p className="mt-6 max-w-xl mx-auto text-[var(--color-denary)]">
          I build clean, responsive interfaces and love turning ideas into code. 
          Currently focusing on React, JavaScript, and modern web tools.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-[var(--color-accent)] px-6 py-3 font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent-hover)]"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-[var(--color-quinary)] px-6 py-3 font-semibold text-[var(--color-fg)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
