import React from 'react'
import { IoMdHome } from 'react-icons/io'
import { IoGameController } from 'react-icons/io5'
import { FaCarSide, FaCode } from 'react-icons/fa'
import { MdLiveTv, MdSportsBaseball } from 'react-icons/md'
function Sidebar({setCategory, category, sidebar}) {
  return (
    <>
      {/* Mobile Overlay */}
      {sidebar && (
        <div 
          className='md:hidden fixed inset-0 bg-black bg-opacity-50 z-40'
          onClick={() => document.dispatchEvent(new CustomEvent('closeSidebar'))}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        ${sidebar ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${sidebar ? 'md:w-[250px] lg:w-[15%]' : 'md:w-0 lg:w-0'}
        fixed md:sticky top-[12vh] left-0 h-[calc(100vh-12vh)] bg-white
        w-[250px]
        transition-all duration-300 ease-in-out
        overflow-y-auto overflow-x-hidden
        flex items-start gap-3 flex-col
        z-50 md:z-auto
        shadow-lg md:shadow-none
      `}>
        <div className="shortcut-links flex flex-col gap-6 ml-3 mt-6 w-full pr-3">
          <div 
            className={`flex space-x-5 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors ${category === 0 ? 'bg-gray-200' : ''}`} 
            onClick={()=>setCategory(0)}
          >
            <IoMdHome className='text-2xl flex-shrink-0'/>
            <p className='text-[.8rem] font-semibold whitespace-nowrap'>Home</p>
          </div>
          <div 
            className={`flex space-x-5 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors ${category === 20 ? 'bg-gray-200' : ''}`} 
            onClick={()=>setCategory(20)}
          >
            <IoGameController className='text-2xl flex-shrink-0'/>
            <p className='text-[.8rem] font-semibold whitespace-nowrap'>Game</p>
          </div>
          <div 
            className={`flex space-x-5 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors ${category === 2 ? 'bg-gray-200' : ''}`}
            onClick={()=>setCategory(2)}
          >
            <FaCarSide className='text-2xl flex-shrink-0'/>
            <p className='text-[.8rem] font-semibold whitespace-nowrap'>Automobiles</p>
          </div>
          <div 
            className={`flex space-x-5 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors ${category === 17 ? 'bg-gray-200' : ''}`} 
            onClick={()=>setCategory(17)}
          >
            <MdSportsBaseball className='text-2xl flex-shrink-0'/>
            <p className='text-[.8rem] font-semibold whitespace-nowrap'>Sports</p>
          </div>
          <div 
            className={`flex space-x-5 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors ${category === 24 ? 'bg-gray-200' : ''}`} 
            onClick={()=>setCategory(24)}
          >
            <MdLiveTv className='text-2xl flex-shrink-0'/>
            <p className='text-[.8rem] font-semibold whitespace-nowrap'>Entertainment</p>
          </div>
          <div 
            className={`flex space-x-5 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors ${category === 28 ? 'bg-gray-200' : ''}`}
            onClick={()=>setCategory(28)}
          >
            <FaCode className='text-2xl flex-shrink-0'/>
            <p className='text-[.8rem] font-semibold whitespace-nowrap'>Code</p>
          </div>
        </div>
        <hr className='w-[90%] ml-3 h-[1px] bg-gray-300'/>
        <div className='profile-links flex flex-col gap-6 w-full px-3 pb-5'>
          <p className='font-bold text-xl md:text-2xl text-center'>Subscribed</p>
          <div className='flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors'>
            <div className='bg-blue-500 rounded-full w-[35px] h-[35px] md:w-[40px] md:h-[40px] flex items-center justify-center text-white font-semibold flex-shrink-0'>B</div>
            <p className='font-normal text-sm md:text-base'>Basit</p>
          </div>
          <div className='flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors'>
            <div className='bg-green-500 rounded-full w-[35px] h-[35px] md:w-[40px] md:h-[40px] flex items-center justify-center text-white font-semibold flex-shrink-0'>O</div>
            <p className='font-normal text-sm md:text-base'>Osama</p>
          </div>
          <div className='flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors'>
            <div className='bg-red-500 rounded-full w-[35px] h-[35px] md:w-[40px] md:h-[40px] flex items-center justify-center text-white font-semibold flex-shrink-0'>M</div>
            <p className='font-normal text-sm md:text-base'>Musadiq</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar
