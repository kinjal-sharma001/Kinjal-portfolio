import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'

export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold">
          Contact
        </motion.h2>
        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <motion.form initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass border border-white/10 rounded-2xl p-6 space-y-4">
            <div>
              <label className="text-sm text-white/70">Name</label>
              <input className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 outline-none focus:border-indigo-400 transition-colors" placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm text-white/70">Email</label>
              <input className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 outline-none focus:border-indigo-400 transition-colors" placeholder="you@example.com" />
            </div>
            <div>
              <label className="text-sm text-white/70">Message</label>
              <textarea rows={5} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 outline-none focus:border-indigo-400 transition-colors" placeholder="Say hello..." />
            </div>
            <button type="button" className="inline-flex items-center justify-center rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white px-6 py-3 font-medium shadow-soft transition-transform hover:-translate-y-0.5">
              Send Message
            </button>
          </motion.form>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-4">
            <p className="text-white/80">
              I’m available for freelance work and collaboration. Feel free to reach out and I’ll get back to you soon.
            </p>
            <div className="flex items-center gap-4 text-xl">
              <a
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
                href="https://github.com/kinjal-sharma001"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
                href="https://www.linkedin.com/in/kinjal-sharma-9ab442278?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
                href="#"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
