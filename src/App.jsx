import React from 'react'
import NavbarCom from './components/NavbarCom'
import Home from './components/Home'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './bootstrap.min.css'
import './App.css'

function App() {
  return (
    <>
      <NavbarCom/>
      <Home/>
      <Skills/>
      <Projects/>
      <Contact/>
    </>
  )
}

export default App
