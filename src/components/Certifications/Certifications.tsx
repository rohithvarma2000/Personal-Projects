import { Award } from 'lucide-react'
import { certifications } from '../../data/profile'
import { Reveal } from '../ui/Reveal'

const issuer = (name: string) => (name.startsWith('AWS') ? 'Amazon Web Services' : name.startsWith('Oracle') ? 'Oracle' : '')
const tone = ['border-orange-400/60 bg-orange-400/10 text-orange-300', 'border-rose-400/60 bg-rose-400/10 text-rose-300']

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="cert-title" className="section-pad border-t border-line !py-14">
      <div className="container-x">
        <Reveal>
          <h2 id="cert-title" className="display text-3xl font-bold">Certifications</h2>
          <span className="mb-6 mt-2 block h-[3px] w-11 rounded bg-matrix" aria-hidden="true" />
        </Reveal>
        <ul className="grid gap-5 md:grid-cols-2">
          {certifications.map((c, i) => (
            <li key={c.name} className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-5">
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border ${tone[i % tone.length]}`}><Award className="h-7 w-7" aria-hidden="true" /></span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-mute">{issuer(c.name)}</p>
                <h3 className="display text-lg font-bold leading-snug">{c.name}</h3>
                <p className="text-sm text-matrix-soft">Earned {c.date}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
