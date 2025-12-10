import React from 'react'
import "./Main.css"
import me from "../assets/me.png"


const Main = () => {
  return (
    <div className=" relative overflow-hidden">
      <div className="absolute inset-0 bg-black"></div>
      <div className="absolute inset-0 bg-[#D7D7D7] clip-diagonal"></div>

      <h1 className='text-2xl relative top-30 left-12'>Assalomu Alaykum! Ismim</h1>
      <h1 className='text-5xl relative top-35 left-10'>Abdulloh Gafurov</h1>
      <h2 className='text-1xl relative top-38 left-10 text-[#909090]'>Front-End developer / UI designer</h2>
      <img className='w-100 relative left-210 bottom-32' src={me} alt="" />   
    </div>
  )
}

export default Main
