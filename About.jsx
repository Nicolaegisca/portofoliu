import { h } from 'preact'

const About = () => {
  return (
    <section id="about" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-[var(--color-fg)] md:text-3xl">
          <span className="text-[var(--color-accent)]">/</span> About me
        </h2>
        <div className="mt-12 flex flex-col gap-12 md:flex-row md:items-start md:gap-16">
          <div className="flex-shrink-0">
            <div className="h-48 w-48 rounded-2xl bg-[var(--color-quaternary)] flex items-center justify-center text-5xl font-bold text-[var(--color-quinary)] border border-[var(--color-quinary)]">
                NG
            </div>
          </div>
          <div>
            <p className="text-[var(--color-denary)] leading-relaxed">
              I'm a junior developer with a focus on frontend. I enjoy building 
              user-friendly websites and small apps, and I'm always learning new 
              tools and best practices.
            </p>
            <p className="mt-4 text-[var(--color-denary)] leading-relaxed">
              When I'm not coding, I like to read docs, try out new libraries, 
              and contribute to open source when I can. I'm open to internships 
              and junior roles where I can grow with a team.
            </p>
            <ul className="mt-8 flex flex-wrap gap-4 text-sm text-[var(--color-denary)]">
              <li className="flex items-center gap-2">
                <i className="fas fa-map-marker-alt text-[var(--color-accent)]" />
                UK / Remote
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-briefcase text-[var(--color-accent)]" />
                Open to internships and junior roles
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
