import { motion } from 'framer-motion'

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold">
          About Me
        </motion.h2>
        <div className="mt-10 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <p className="text-white/80 leading-relaxed">
              I’m Kinjal Sharma, a frontend developer who loves turning ideas into interactive web experiences. I specialize in React, Tailwind CSS, and crafting animations that enhance usability without getting in the way.
            </p>
            <p className="mt-4 text-white/70">
              Outside of coding, I enjoy learning about design systems, accessibility, and performance optimization to deliver clean, maintainable interfaces.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex justify-center">
            <div className="h-56 w-56 rounded-2xl overflow-hidden border border-white/10 shadow-soft">
              <div className="h-full w-full animated-gradient" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
