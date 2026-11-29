import React from 'react'
import Nav from './Component/Nav'
import Hero from './Pages/Hero'
import About from './Pages/About'
import Projects from './Pages/Projects'
import Skills from './Pages/Skills'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <div>
      <Nav />
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
    </div>
  )
}

export default App