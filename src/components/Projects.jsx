import React from 'react'
import separation from '../assets/separatorBlack.png'
import page1 from '../assets/page1.png'
import page2 from '../assets/page2.png'
import page3 from '../assets/page3.png'
import page4 from '../assets/page4.png'
import page5 from '../assets/page5.png'
import page6 from '../assets/page6.png'
import page7 from '../assets/page7.png'
import page8 from '../assets/page8.png'
import page9 from '../assets/page9.png'
import page10 from '../assets/page10.png'

const Projects = () => {
  return (
    <div className='min-h-0'>

      <img src={separation} alt="" className='ml-135 relative bottom-50'/>
      <h1 className='font-bold text-2xl border-5 w-70 text-center p-3 ml-124 relative bottom-25'>
        Tayyor proyektlarim
      </h1>

     
      <div className="crc">
        <h1 className='font-bold text-3xl ml-60 relative bottom-10'>CRC Rent Car</h1>

        <h1 className='font-bold text-3xl ml-220 relative bottom-20 border-5 rounded-[10px] w-80 text-center'>
          <a href="https://crc-one.vercel.app/">Veb-saytga o'tish</a>
        </h1>

        <img src={page1} alt="" className='w-150 ml-10 relative bottom-10 rounded-[10px]'/>
        <img src={page2} alt="" className='w-150 ml-180 relative bottom-40 rounded-[10px] h-70'/>
        <img src={page3} alt="" className='w-150 ml-10 relative bottom-30 rounded-[10px]'/>
        <img src={page4} alt="" className='w-150 ml-180 relative bottom-75 rounded-[10px]'/>
      </div>

      <img src={separation} alt="" className='ml-145 relative bottom-40'/>

      
      <div className="florist">
        <h1 className='font-bold text-3xl relative bottom-10 ml-60'>Florist</h1>

        <h1 className='font-bold text-3xl ml-220 relative bottom-20 border-5 rounded-[10px] w-80 text-center'>
          <a href="https://flowers-pyf59veje-gafuroff-progs-projects.vercel.app/">
            Veb-saytga o'tish
          </a>
        </h1>

        <img src={page5} alt="" className='w-150 ml-10 relative bottom-10 rounded-[10px]'/>
        <img src={page6} alt="" className='w-150 h-77 ml-180 relative bottom-40 rounded-[10px]'/>
        <img src={page7} alt="" className='w-150 h-77 ml-10 relative bottom-30 rounded-[10px]'/>
        <img src={page8} alt="" className='w-150 h-77 ml-180 relative bottom-70 rounded-[10px]'/>
        <img src={page9} alt="" className='w-150 h-77 ml-10 relative bottom-60 rounded-[10px]'/>
        <img src={page10} alt="" className='w-150 h-77 ml-180 relative bottom-90 rounded-[10px]'/>
      </div>

      <img src={separation} alt="" className='ml-145 relative bottom-40'/>
    </div>
  )
}

export default Projects
