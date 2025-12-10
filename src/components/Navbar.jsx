import React from 'react'
import logo from '../assets/logo.png'
import './Navbar.css'
import { Link } from "react-router-dom";




const Navbar = () => {
  return (
    <div>
      <nav>
        <Link to="/"><img src={logo} alt="" className='logo'/></Link>
        <h2 className='logoName'>adWeb</h2>
        <ul>
          <li><Link to="/About">Men haqimda</Link></li>
          <li><Link to="/Skills">
Skill</Link></li>
          <li><Link to="/Projects">
Loyihalar</Link></li>
          <li className='contact'><a href="tel: +998998214878">Aloqa uchun</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
