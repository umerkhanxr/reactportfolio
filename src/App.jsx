import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/header'
import Home from './component/home'
import About from './component/about'
import Blogs from './component/blogs'
import Client from './component/clients'
import Contact from './component/contact'
import Footer from './component/footer'
import Skill from './component/skill'
import Project from './component/project'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Home/>
    <About/>
    <Skill/>
    <Project/>
    <Blogs/>
    <Client/>
    <Contact/>
    <Footer/>
    </>
  );
}

export default App
