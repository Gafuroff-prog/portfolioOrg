import React from 'react'
import { Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar.jsx'
import Main from './components/Main.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>

        {/* SCROLL SAYT */}
        <Route path="/" element={
          <>
            <Main />
            <About />
            <Skills />
            <Projects />
          </>
        } />

        {/* ALOHIDA PAGE-LAR */}
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />

      </Routes>

      <Footer />
    </div>
  )
}

export default App;
