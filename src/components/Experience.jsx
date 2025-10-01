import { motion } from 'framer-motion'

const items = [
  {
    role: 'Frontend Developer',
    company: 'Indew Technologies',
    period: '1 month',
    desc: 'Worked with a team to build "Code Canvas"—a responsive website—contributing UI components, page layouts, and frontend integrations using React and modern CSS.',
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold">
          Experience
        </motion.h2>
        <div className="mt-10 relative">
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-white/10" />
          <div className="space-y-10">
            {items.map((it, idx) => (
              <motion.div key={it.role} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }} className="relative pl-10 sm:pl-14">
                <div className="absolute left-3.5 sm:left-5 mt-1 h-2.5 w-2.5 rounded-full bg-indigo-400" />
                <h3 className="font-semibold">{it.role} · <span className="text-white/70">{it.company}</span></h3>
                <p className="text-sm text-white/60">{it.period}</p>
                <p className="mt-2 text-white/80">{it.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
