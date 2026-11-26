import { Globe, GraduationCap, MapPin } from 'lucide-react'
import { profile, languages } from '../../data/profile'
import { Reveal } from '../ui/Reveal'

const facts = [
  { icon: MapPin, text: `Based in ${profile.location}` },
  { icon: GraduationCap, text: 'MS in Computer Science, University of Dayton' },
  { icon: GraduationCap, text: 'B.Tech in Computer Engineering, Vellore Institute of Technology' },
  { icon: Globe, text: languages.join(', ') },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad border-t border-line !py-14">
      <Reveal className="container-x grid items-center gap-8 lg:grid-cols-[200px_1fr_320px]">
        <img src="/images/rohith.jpg" width={200} height={200} loading="lazy" alt="Portrait of Rohith Katari"
          className="h-40 w-40 rounded-3xl border-2 border-matrix object-cover object-[center_12%] lg:h-[200px] lg:w-[200px]" />
        <div>
          <h2 id="about-title" className="display text-3xl font-bold">About Me</h2>
          <span className="mb-5 mt-2 block h-[3px] w-11 rounded bg-matrix" aria-hidden="true" />
          {profile.about.slice(0, 2).map((p) => <p key={p} className="mb-3 leading-relaxed text-mute">{p}</p>)}
        </div>
        <ul className="grid gap-4 border-line lg:border-l lg:pl-7">
          {facts.map(({ icon: I, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-panel text-matrix-soft"><I className="h-5 w-5" aria-hidden="true" /></span>{text}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
