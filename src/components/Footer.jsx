import React from 'react'
import insta from "../assets/insta.png"
import telegram from "../assets/telegram.png"
import github from "../assets/github.png"
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    
    <div className='bg-black relative p-10'>
      <div className="social flex gap-10 ml-20 relative top-5">
        <a href="https://www.instagram.com/adweb.uz/ "><img src={insta} alt="" className=' h-15 w-15 '/></a>
        <a href="https://t.me/adWebuz
"><img src={telegram} alt="" className=' w-15 h-15'/></a>
        <a href="https://github.com/Gafuroff-prog"><img src={github} alt="" className='h-15 w-20 -ml-3' /></a>

        <img src={logo} alt="" className='logo relative left-180 -top-5 '/>
        <h2 className='logoName relative left-148 mt-5'>adWeb</h2>
      </div>
    </div>

  )
}

export default Footer
