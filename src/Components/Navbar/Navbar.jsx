import React, { useState, useEffect, useRef } from 'react'

import { IoMenu } from "react-icons/io5";
import { IoLogoYoutube } from "react-icons/io";
import { FaSearch } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { IoClose } from 'react-icons/io5';

function Navbar({sidebar, setSidebar}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showMobileSearch, setShowMobileSearch] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const navigate = useNavigate()
  const searchRef = useRef(null)

  // Fetch suggestions from YouTube API
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.trim().length < 2) {
        setSuggestions([])
        setShowSuggestions(false)
        return
      }

      try {
        // Using Google's autocomplete API with JSONP
        const response = await fetch(
          `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=${encodeURIComponent(searchQuery)}`,
          {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
            }
          }
        )
        const data = await response.json()
        if (data && data[1] && data[1].length > 0) {
          setSuggestions(data[1].slice(0, 5)) // Get first 5 suggestions
          setShowSuggestions(true)
        } else {
          setSuggestions([])
          setShowSuggestions(false)
        }
      } catch (error) {
        console.error('Error fetching suggestions:', error)
        setSuggestions([])
        setShowSuggestions(false)
      }
    }

    const timeoutId = setTimeout(fetchSuggestions, 300) // Debounce
    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = (e, query = searchQuery) => {
    e?.preventDefault()
    const searchTerm = query || searchQuery
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
      setShowMobileSearch(false)
      setShowSuggestions(false)
      setSearchQuery('')
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion)
    handleSearch(null, suggestion)
  }

  return (
    <nav className='flex w-full shadow-2xl px-3 md:px-5 py-4 justify-between sticky top-0 left-0 h-[12vh] z-10 bg-white'>

      <div className='nav-right flex items-center'>
        <IoMenu 
          className='text-3xl cursor-pointer mr-3 md:mr-5' 
          onClick={() => setSidebar(!sidebar)}
        />
        <div className='logo-container'>
          <Link to="/" className='flex items-center justify-center cursor-pointer gap-0.5'>
            <IoLogoYoutube className='youtube text-2xl md:text-3xl text-red-600' />
            <span className='logo-text font-semibold text-lg md:text-2xl hidden sm:inline'>
              Youtube<sup>PK</sup>
            </span>
          </Link>
        </div>
      </div>

      {/* Desktop Search */}
      <div className="nav-middle hidden md:flex relative w-[300px] lg:w-[400px]" ref={searchRef}>
        <form 
          onSubmit={handleSearch}
          className="flex items-center border-[1px] border-gray-400 rounded-xl px-4 w-full"
        >
          <input 
            type="text" 
            placeholder='Search' 
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setShowSuggestions(true)
            }} 
            value={searchQuery} 
            onFocus={() => setShowSuggestions(true)}
            className='outline-none border-none w-full py-2'
          />
          <button type="submit" className='cursor-pointer'>
            <FaSearch className='text-xl'/>
          </button>
        </form>

        {/* Desktop Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className='absolute top-full mt-2 w-full bg-white shadow-2xl rounded-lg border-2 border-gray-300 z-[100] max-h-[400px] overflow-y-auto'>
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className='px-4 py-3 hover:bg-gray-200 cursor-pointer flex items-center gap-3 text-sm transition-colors border-b border-gray-100 last:border-b-0'
              >
                <FaSearch className='text-gray-500 text-xs flex-shrink-0'/>
                <span className='text-gray-800'>{suggestion}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile search icon */}
      <div className="md:hidden flex items-center">
        <FaSearch 
          className='cursor-pointer text-xl mr-3'
          onClick={() => setShowMobileSearch(!showMobileSearch)}
        />
      </div>

      <div className="nav-left rounded-full w-[35px] h-[35px] md:w-[40px] md:h-[40px] bg-blue-500 flex items-center justify-center text-white font-semibold">
        B
      </div>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className='md:hidden absolute top-0 left-0 w-full bg-white flex flex-col shadow-2xl z-20'>
          <div className='flex items-center px-3 h-[12vh]'>
            <form onSubmit={handleSearch} className='flex items-center w-full gap-3'>
              <IoClose 
                className='text-3xl cursor-pointer'
                onClick={() => {
                  setShowMobileSearch(false)
                  setShowSuggestions(false)
                }}
              />
              <input 
                type="text"
                placeholder='Search'
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setShowSuggestions(true)
                }}
                onFocus={() => setShowSuggestions(true)}
                className='outline-none border-[1px] border-gray-400 rounded-xl px-4 py-2 flex-1'
                autoFocus
              />
              <button type="submit" className='cursor-pointer'>
                <FaSearch className='text-2xl'/>
              </button>
            </form>
          </div>

          {/* Mobile Suggestions */}
          {showSuggestions && suggestions.length > 0 && (
            <div className='w-full bg-white border-t-2 border-gray-300 max-h-[50vh] overflow-y-auto shadow-lg'>
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className='px-5 py-4 hover:bg-gray-200 active:bg-gray-300 cursor-pointer flex items-center gap-3 border-b border-gray-100 last:border-b-0 transition-colors'
                >
                  <FaSearch className='text-gray-500 text-sm flex-shrink-0'/>
                  <span className='text-sm text-gray-800'>{suggestion}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar
