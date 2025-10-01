import { motion } from 'framer-motion'

const skills = [
  { name: 'HTML', level: 90 },
  { name: 'CSS', level: 85 },
  { name: 'JavaScript', level: 80 },
  { name: 'React', level: 82 },
  { name: 'Tailwind CSS', level: 88 },
  { name: 'Python', level: 78 },
  { name: 'Django', level: 72 },
]

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold">
          Skills
        </motion.h2>
        <div className="mt-10 grid md:grid-cols-2 gap-8">
          {skills.map((s, idx) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }} className="p-5 rounded-xl glass border border-white/10 hover:border-white/20 transition-colors">
              <div className="flex items-center justify-between">
                <p className="font-medium">{s.name}</p>
                <span className="text-white/60">{s.level}%</span>
              </div>
              <div className="mt-3 h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 0.8, ease: 'easeOut' }} className="h-full rounded-full bg-indigo-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
