import React from 'react'

function Video() {
  return (
    <div 
    className='h-full w-full '>
        <video
         autoPlay
        loop
        muted        // MUST be here for autoplay
        playsInline
        className='h-full w-full object-cover'
        src="/video.mp4"></video>
    </div>
  )
}

export default Video