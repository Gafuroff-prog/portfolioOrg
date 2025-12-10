import React from 'react'
import "./About.css"
import seperator from "../assets/separatorBlack.png"

const About = () => {
  return (
    <div className='h-200 bg-[#d7d7d7]'>
      <h1 className='mainAbout relative top-120'>O'zim haqimda</h1>
      <p className='relative top-40 right-10 text-center'>Abdulloh G'ofurov - Mars IT school bitiruvchisi, <br/> Najot ta'lim o'quv markazi o'quvchisi <br/> hamda Front-End, UI-design bo'yicha 2 yillik tajribaga ega dasturchi</p>
      <img src={seperator} alt="" className='relative left-138 top-50'/>
        <div className="services">
          <div className="basic">
            <h1 className='text-[19px] font-bold ml-40 mt-70'>Html & Css</h1>
            <p className='w-100 ml-40 mt-2'>Biznesingiz haqida yoki o'zingiz haqingizda bo'ladigan veb sahifalarga mos tushadigan servisimiz</p>
          </div>
          <div className="react ml-160 relative bottom-90">
            <h1 className='text-[19px] font-bold ml-40 mt-70'>JavaScript & React</h1>
            <p className='w-100 ml-40 mt-2'>Biznesingiz yoki katta korporativ loyihalar uchun <br/> veb sayt</p>
          </div>
        </div>
      <img src={seperator} alt="" className='relative left-138 bottom-60'/>
    </div>
  )
}

export default About
