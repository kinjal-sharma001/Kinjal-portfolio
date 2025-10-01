import './App.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
// import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-indigo-400/30">
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      {/* footer intentionally removed */}
    </div>
  )
}

export default App
