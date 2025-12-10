import React from 'react'
import html from '../assets/html.svg'
import css from '../assets/css.svg'
import js from '../assets/js.svg'
import react from '../assets/react.svg'
import tailwind from '../assets/tailwind.png'
import mysql from '../assets/mysql.svg'
import eng from '../assets/eng.svg'
import uzb from '../assets/uzb.png'
import node from '../assets/node.png'
import sass from '../assets/sass.svg'
import figma from '../assets/figma.svg'


const Skills = () => {
  return (
    <div className='min-h-0'>
      <h1 className='border-6 p-5 text-2xl font-bold w-60 bg-[#d7d7d7] text-center ml-130'>Skill</h1>
      <h1 className='text-2xl uppercase font-bold p-20 ml-45'>Bilganlarim:</h1>
      <div className="flex gap-30 ml-50 relative bottom-20 p-20">
        <img src={html} alt="" />
        <img src={css} alt="" />
        <img src={sass} alt="" />
        <img src={js} alt="" />
      </div>
      <div className="names">
        <h1 className='text-center relative bottom-34 left-70 font-bold text-2xl w-20'>HTML</h1>
        <h1 className='text-center relative bottom-41 left-122 font-bold text-2xl w-20'>CSS</h1>
        <h1 className='text-center relative bottom-49 left-177 font-bold text-2xl w-20'>SASS</h1>
        <h1 className='text-center relative bottom-57 left-232 font-bold text-2xl w-20'>JavaScript</h1>
      </div>
      <div className="flex gap-30 ml-75 relative bottom-60 p-20 w-70">
        <img src={react} alt="" />
        <img src={tailwind} alt="" className='rounded-full'/>
        <img src={figma} alt="" />
      </div>
      <div className="names">
        <h1 className='text-center relative bottom-76 left-97 font-bold text-2xl w-20'>React</h1>
        <h1 className='text-center relative bottom-84 left-155 font-bold text-2xl w-20'>Tailwind</h1>
        <h1 className='text-center relative bottom-92    left-211 font-bold text-2xl w-20'>Figma</h1>
      </div>

      <h1 className='font-bold text-bold text-2xl ml-60 relative bottom-50 uppercase'>O'qish Jarayoni:</h1>
      <div className="flex gap-30 ml-100 relative bottom-50 p-20">
        <img src={mysql} alt="" />
        <img src={node} alt="" />
      </div>
      <div className="names">
        <h1 className='text-center relative bottom-64 left-125 font-bold text-2xl w-20'>MySql</h1>
        <h1 className='text-center relative bottom-71 left-175 font-bold text-2xl w-25'>Node JS</h1>
      </div>
      <h1 className='font-bold text-bold text-2xl ml-60 relative bottom-50 uppercase'>biladigan tillar</h1>
      <div className="flex gap-30 ml-100 relative bottom-50 p-20">
        <img src={eng} alt="" />
        <img src={uzb} alt="" className='w-30'/>
      </div>
      <div className="names">
        <h1 className='text-center relative bottom-64 left-123 font-bold text-2xl w-20'>English</h1>
        <p className='ml-125 relative bottom-60'>C1 daraja</p>
        <h1 className='text-center relative bottom-79 left-178 font-bold text-2xl w-25'>Uzbek</h1>
        <p className='ml-185 relative bottom-74'>Native</p>
      </div>

    </div>
   
    

  )
}

export default Skills
