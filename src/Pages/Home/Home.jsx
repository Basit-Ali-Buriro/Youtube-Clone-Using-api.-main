import React,{useState, useEffect} from 'react'

import Sidebar from '../../Components/Sidebar/Sidebar'
import Feed from '../../Components/Feed/Feed'
function Home({sidebar, setSidebar}) {
  const [category, setCategory] = useState(0)
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  
  useEffect(() => {
    const handleCloseSidebar = () => {
      if (window.innerWidth < 768) {
        setSidebar(false)
      }
    }
    
    document.addEventListener('closeSidebar', handleCloseSidebar)
    return () => document.removeEventListener('closeSidebar', handleCloseSidebar)
  }, [setSidebar])
  
  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory)
    // Close sidebar on mobile after selecting category
    if (window.innerWidth < 768) {
      setSidebar(false)
    }
  }
  
  return (
    <div className='w-full h-full flex relative'>
      <Sidebar category={category} setCategory={handleCategoryChange} sidebar={sidebar}/>
      <Feed category={category} setCategory={setCategory} sidebar={sidebar}/>
    </div>
  )
}

export default Home
