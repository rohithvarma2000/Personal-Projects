import { skillTiles } from '../../data/featured'
import { Reveal } from '../ui/Reveal'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad border-t border-line !py-14">
      <div className="container-x">
        <Reveal>
          <h2 id="skills-title" className="display text-3xl font-bold">My Skills</h2>
          <span className="mb-6 mt-2 block h-[3px] w-11 rounded bg-matrix" aria-hidden="true" />
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {skillTiles.map((s) => (
            <li key={s.name} className="grid justify-items-center gap-2 rounded-2xl border border-line bg-panel px-2 pb-3 pt-4 text-center text-xs">
              <span aria-hidden="true" className="display grid h-10 w-10 place-items-center rounded-xl text-sm font-extrabold text-white" style={{ background: s.color }}>{s.short}</span>
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
