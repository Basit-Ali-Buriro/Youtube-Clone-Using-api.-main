import React, { useState, useEffect } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home/Home'
import Videos from './Pages/Videos/Videos'
import SearchResults from './Pages/SearchResults/SearchResults'
import Channel from './Pages/Channel/Channel'
import { Routes , Route} from 'react-router-dom'
export default function App() {
  // Set sidebar default based on screen size
  const [sidebar, setSidebar] = useState(window.innerWidth >= 768)
  
  useEffect(() => {
    const handleResize = () => {
      // Auto-close sidebar on mobile when resizing
      if (window.innerWidth < 768) {
        setSidebar(false)
      } else {
        setSidebar(true)
      }
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  return (
    <div className='w-full h-full'>
      <Navbar sidebar={sidebar} setSidebar={setSidebar}/>
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar} setSidebar={setSidebar}/>}/>
        <Route path='/video/:categoryId/:videoId' element={<Videos/>}/>
        <Route path='/search' element={<SearchResults/>}/>
        <Route path='/channel/:channelId' element={<Channel/>}/>
      </Routes>
    </div>
  )
}
