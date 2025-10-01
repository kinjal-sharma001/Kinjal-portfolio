import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Mentor Connect',
    description:
      'Contributed as a Frontend Developer, building and enhancing user-friendly web interfaces using HTML, CSS, JavaScript, and modern frameworks.',
    link: 'https://github.com/kinjal-sharma001/Mentor-connect-',
    img: '/images/mentor-connect.svg',
  },
  {
    title: 'Automatic Plant Watering System and Cleaning Solar Panel',
    description:
      'Developed an IoT-based system using sensors and C++ to automate irrigation based on real-time soil moisture data. Reduced water usage by up to 40% in test scenarios.',
    link: null,
    img: '/images/iot-project.svg',
  },
  {
    title: 'Personal Portfolio',
    description:
      'Responsive and animated portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Features smooth scrolling, sections, and optimized performance.',
    link: null,
    img: '/images/portfolio.svg',
  },
  {
    title: 'E‑commerce Website',
    description:
      'A fully responsive store built with React and Tailwind. Includes product listings, cart, and smooth animated UI interactions.',
    link: 'https://github.com/kinjal-sharma001/Ecommerce-website.git',
    img: '/images/ecommerce.svg',
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold">
          Projects
        </motion.h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl overflow-hidden border border-white/10 glass shadow-soft"
            >
              <div className="h-44 sm:h-52 overflow-hidden">
                {p.img ? (
                  <img
                    src={p.img}
                    alt={`${p.title} preview`}
                    className="block h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                    decoding="async"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-full w-full animated-gradient group-hover:scale-105 transition-transform duration-500" />
                )}
              </div>
              <div className="p-5">
                <h3 className="font-semibold">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer" className="hover:text-indigo-400">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h3>
                <p className="mt-2 text-sm text-white/70">{p.description}</p>
                {p.link && (
                  <div className="mt-4">
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white px-4 py-2 text-sm font-medium shadow-soft transition-transform hover:-translate-y-0.5"
                    >
                      View Project
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
