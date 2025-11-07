import React from 'react'
import Video from './Video'

function HomeHeroText() {
  return (
    <div  className=' font-[font1] pt-5 text-center sm:mt-0 mt-80'>
        <div className='lg:text-[9.5vw] text-[12vw] justify-center flex items-center  uppercase lg:leading-[8vw] leading-[10vw]'>
            The spark for
            </div>
        <div 
        className='lg:text-[9.5vw] text-[12vw]  justify-center flex items-start uppercase lg:leading-[8vw] leading-[10vw]'> 
        all
         <div className='h-[7vw]  rounded-full 
        mt-3 overflow-hidden'>
        <Video/>
        </div>
    things
    </div>
        <div className='lg:text-[9.5vw] text-[12vw]  justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]'>
             creative
             
        </div>
    </div>
  )
}

export default HomeHeroText