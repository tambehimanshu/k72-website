import React from 'react'
import {Link }from 'react-router-dom'

function HomeBottomText() {
  return (

    
    <div className='font-[font2] flex items-center justify-center gap-2'>

       <p className='absolute lg:w-[17vw] w-64 lg:right-20 right-0 bottom-28  lg:bottom-72 font-[font1] lg:text-lg text-xs lg:leading-relaxed leading-tight'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>

        <Link 
        to='/projects'
        className='text-[6.5vw]  leading-[6vw]   border-2 border-white hover:border-yellow-400 hover:text-yellow-400 rounded-full px-2 lg:px-10 pt-5 pb-5 lg:mt-6 uppercase '>Projects</Link>
        <Link 
        to='/agence'
        className='text-[6.5vw]  leading-[6vw]   border-2 border-white  hover:border-yellow-400 hover:text-yellow-400 rounded-full lg:px-10 px-2 pt-5 lg:mt-6  pb-5 uppercase '>agence</Link>
        
    </div>
  )
}

export default HomeBottomText