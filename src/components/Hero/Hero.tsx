import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { site } from '../../config/site'
import { heroStats } from '../../data/featured'
import { ease } from '../ui/Reveal'

export function Hero({ ready }: { ready: boolean }) {
  const show = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.7, ease, delay } })
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-14">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p {...show(0)} className="text-xl font-medium sm:text-2xl">Hello, I&rsquo;m</motion.p>
          <motion.h1 {...show(0.1)} id="hero-title" className="display text-[clamp(2.8rem,8vw,5rem)] leading-[1.02] tracking-tight">Rohith Katari</motion.h1>
          <motion.h2 {...show(0.2)} className="display mt-3 text-[clamp(1.3rem,3vw,1.9rem)] font-bold text-matrix-soft">Java Full Stack Developer</motion.h2>
          <motion.p {...show(0.3)} className="mt-4 max-w-[54ch] text-base leading-relaxed text-mute sm:text-lg">
            I&rsquo;m a software developer passionate about designing, developing and delivering scalable applications. From backend architecture and microservices to modern user interfaces, I enjoy turning complex problems into practical software solutions.
          </motion.p>
          <motion.div {...show(0.4)} className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href={site.resumeUrl} download className="btn-ghost"><Download className="h-4 w-4" aria-hidden="true" />Download CV</a>
          </motion.div>
          <motion.dl {...show(0.5)} className="mt-9 grid grid-cols-3 gap-4 sm:flex">
            {heroStats.map((s, i) => (
              <div key={s.label} className={`pb-2 sm:pr-6 ${i > 0 ? 'sm:border-l sm:border-line sm:pl-6' : ''}`}>
                <dd className="display order-1 text-3xl font-bold">{s.value}</dd>
                <dt className="text-xs text-mute">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.div {...show(0.3)} className="relative mx-auto grid w-full max-w-md place-items-center lg:max-w-none">
          <div className="absolute inset-[6%_2%_0_12%] rounded-[48%_52%_40%_60%/50%_40%_60%_50%] bg-gradient-to-br from-matrix-dim to-[#3b1fa3]" aria-hidden="true" />
          <img src="/images/rohith.jpg" width={1199} height={1312} alt="Rohith Katari in a navy blazer, smiling with arms crossed" fetchPriority="high"
            className="relative aspect-[4/5] w-[min(340px,82%)] rounded-3xl border border-matrix object-cover object-top shadow-[0_30px_70px_-20px_#000,0_0_0_6px_#2a2178]" />
        </motion.div>
      </div>
    </section>
  )
}
