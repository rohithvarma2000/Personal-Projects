import { GraduationCap } from 'lucide-react'
import { education } from '../../data/profile'
import { Reveal } from '../ui/Reveal'

export function Education() {
  return (
    <section id="education" aria-labelledby="edu-title" className="section-pad border-t border-line !py-14">
      <div className="container-x">
        <Reveal>
          <h2 id="edu-title" className="display text-3xl font-bold">Education</h2>
          <span className="mb-6 mt-2 block h-[3px] w-11 rounded bg-matrix" aria-hidden="true" />
        </Reveal>
        <ul className="grid gap-5 md:grid-cols-2">
          {education.map((e, i) => (
            <li key={e.id} className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-5">
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border ${i === 0 ? 'border-matrix/60 bg-matrix/15 text-matrix-soft' : 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'}`}><GraduationCap className="h-7 w-7" aria-hidden="true" /></span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-mute">{e.school}</p>
                <h3 className="display text-lg font-bold leading-snug">{e.degree}</h3>
                <p className="text-sm text-matrix-soft">{e.period}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
