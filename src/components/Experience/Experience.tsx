import { jobs } from '../../data/experience'
import { Reveal } from '../ui/Reveal'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="section-pad border-t border-line !py-14">
      <div className="container-x">
        <Reveal>
          <h2 id="exp-title" className="display text-3xl font-bold">Work Experience</h2>
          <span className="mb-6 mt-2 block h-[3px] w-11 rounded bg-matrix" aria-hidden="true" />
        </Reveal>
        <ol>
          {jobs.map((j, i) => (
            <li key={j.id} className="relative grid gap-x-5 pb-7 sm:grid-cols-[28px_1fr_1.1fr]">
              {i < jobs.length - 1 && <span className="absolute bottom-0 left-[6px] top-5 w-0.5 bg-line" aria-hidden="true" />}
              <span className="relative mt-1.5 hidden h-3.5 w-3.5 rounded-full bg-matrix shadow-[0_0_0_4px_#2a2178] sm:block" aria-hidden="true" />
              <div>
                <h3 className="display text-lg font-bold">{j.role}</h3>
                <p className="text-sm text-mute">{j.company} · {j.period}</p>
              </div>
              <p className="mt-2 text-sm text-mute sm:mt-0 sm:border-l sm:border-line sm:pl-5">{j.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
