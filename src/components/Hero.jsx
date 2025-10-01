import { motion } from 'framer-motion'
import { Link } from 'react-scroll'

export function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 animated-gradient opacity-30" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 w-full">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-sm tracking-widest text-white/60">
          FRONTEND DEVELOPER
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
        >
          Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-amber-300">Kinjal Sharma</span>
          <br className="hidden sm:block" />
          a passionate <span className="text-indigo-300">Frontend Developer</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-6 max-w-2xl text-white/70">
          I craft responsive, accessible, and delightful user interfaces using React and Tailwind CSS, with a focus on performance and smooth interactions.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link to="projects" smooth duration={500} offset={-80} className="inline-flex items-center justify-center rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white px-6 py-3 font-medium shadow-soft transition-transform hover:-translate-y-0.5 cursor-pointer">
            View Projects
          </Link>
          <Link to="contact" smooth duration={500} offset={-80} className="inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/15 text-white px-6 py-3 font-medium border border-white/10 backdrop-blur-sm transition-transform hover:-translate-y-0.5 cursor-pointer">
            Contact Me
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
