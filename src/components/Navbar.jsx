import { useEffect, useState } from 'react'
import { Link } from 'react-scroll'
import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observers = sections.map((s) => {
      const el = document.getElementById(s.id)
      if (!el) return null
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(s.id)
          })
        },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      io.observe(el)
      return io
    })
    return () => observers.forEach((io) => io && io.disconnect())
  }, [])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? 'glass border-b border-white/10' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <a href="#home" className="font-semibold tracking-tight text-white">
          <span className="text-indigo-400">Kinjal</span> Sharma
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {sections.map((s) => (
            <Link
              key={s.id}
              to={s.id}
              spy={true}
              smooth={true}
              duration={500}
              offset={-80}
              className={`cursor-pointer text-sm hover:text-indigo-400 transition-colors ${active === s.id ? 'text-indigo-400' : 'text-white/80'}`}
            >
              {s.label}
            </Link>
          ))}
        </nav>
        <button className="md:hidden" aria-label="Toggle Menu" onClick={() => setOpen((v) => !v)}>
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
      <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} className="md:hidden overflow-hidden border-t border-white/10 glass">
        <div className="px-4 py-3 flex flex-col gap-3">
          {sections.map((s) => (
            <Link
              key={s.id}
              to={s.id}
              spy={true}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
              className={`py-2 ${active === s.id ? 'text-indigo-400' : 'text-white/80'}`}
            >
              {s.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.header>
  )
}
