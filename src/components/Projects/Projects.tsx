import { featuredProjects } from '../../data/featured'
import { Reveal } from '../ui/Reveal'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad border-t border-line !py-14">
      <div className="container-x">
        <Reveal>
          <h2 id="projects-title" className="display text-3xl font-bold">Featured Projects</h2>
          <span className="mb-6 mt-2 block h-[3px] w-11 rounded bg-matrix" aria-hidden="true" />
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p) => (
            <li key={p.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-matrix">
                <img src={p.image} alt={p.alt} width={1280} height={720} loading="lazy" className="aspect-video w-full bg-void object-contain" />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h3 className="display text-lg font-bold">{p.title}</h3>
                  <p className="text-sm text-mute">{p.desc}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label={`Tools used in ${p.title}`}>
                    {p.tools.map((t) => <li key={t} className="chip">{t}</li>)}
                  </ul>
                  <p className="text-xs text-mute">{p.credit} · <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-matrix-soft hover:underline">Source Code ↗<span className="sr-only"> for {p.title} (opens in a new tab)</span></a></p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
