import React, { useEffect } from 'react'

import Playvideo from '../../Components/Playvideo/Playvideo'
import Recommended from '../../Components/Recommended/Recommended'
import { useParams } from 'react-router-dom'
function Videos() {
  const {videoId, categoryId} = useParams()
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [videoId])
  
  return (
    <div className='text-black mt-3 md:mt-5 flex flex-col lg:flex-row px-3 md:px-5 w-full h-full gap-5'>
      <Playvideo videoId={videoId} categoryId={categoryId}/>
      <Recommended categoryId={categoryId} videoId={videoId}/>
      
    </div>
  )
}

export default Videos
