import { h } from 'preact'

const projects = [
  {
    title: 'Project One',
    description: 'A short description of what this project does and what you learned. Built with React and a simple API.',
    tech: ['React', 'CSS', 'API', 'AWS'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'animeVEB',
    description: 'AnimeVEB is a website that allows you to search for anime and view the details of the anime.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Git', 'Azure'],
    liveUrl: 'https://nicolaewebapp.z33.web.core.windows.net/',
    codeUrl: 'https://github.com/Nicolaegisca/animeVEB.git',
  },
  {
    title: 'WordPress Website',
    description: 'WordPress Website is a website that allows you to create a website using WordPress.',
    tech: ['WordPress'],
    liveUrl: '#',
    codeUrl: '#',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-[var(--color-fg)] md:text-3xl">
          <span className="text-[var(--color-accent)]">/</span> Projects
        </h2>
        <p className="mt-3 max-w-xl text-[var(--color-denary)]">
          Things I've built so far. Replace with your real projects and links.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ title, description, tech, liveUrl, codeUrl }) => (
            <article
              key={title}
              className="rounded-2xl border border-[var(--color-quaternary)] bg-[var(--color-secondary)] p-6 transition hover:border-[var(--color-quinary)]"
            >
              <h3 className="text-lg font-semibold text-[var(--color-fg)]">{title}</h3>
              <p className="mt-3 text-sm text-[var(--color-denary)] leading-relaxed">
                {description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-[var(--color-tertiary)] px-2.5 py-1 text-xs text-[var(--color-denary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-4">
                <a
                  href={liveUrl}
                  className="text-sm font-medium text-[var(--color-accent)] transition hover:text-[var(--color-accent-hover)]"
                >
                  Live demo →
                </a>
                <a
                  href={codeUrl}
                  className="text-sm font-medium text-[var(--color-denary)] transition hover:text-[var(--color-fg)]"
                >
                  Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
