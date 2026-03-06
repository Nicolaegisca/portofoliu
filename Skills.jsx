import { h } from 'preact'

const skillGroups = [
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Preact', 'Responsive design'],
  },
  {
    label: 'Tools & other',
    items: ['Git', 'Vite', 'Tailwind CSS', 'Figma', 'VS Code'],
  },
]

const Skills = () => {
  return (
    <section id="skills" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-[var(--color-fg)] md:text-3xl">
          <span className="text-[var(--color-accent)]">/</span> Skills
        </h2>
        <p className="mt-3 max-w-xl text-[var(--color-denary)]">
          Technologies and tools I work with. Add or remove to match your experience.
        </p>
        <div className="mt-12 flex flex-col gap-10 md:flex-row md:gap-16">
          {skillGroups.map(({ label, items }) => (
            <div key={label}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                {label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[var(--color-quinary)] bg-[var(--color-secondary)] px-4 py-2.5 text-sm text-[var(--color-denary)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-fg)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
