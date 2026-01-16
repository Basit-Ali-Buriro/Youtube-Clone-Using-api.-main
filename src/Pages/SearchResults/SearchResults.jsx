import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { API_KEY, value_converter } from '../../data'
import moment from 'moment'

function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')
  const [searchData, setSearchData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [query])

  const fetchSearchResults = async () => {
    if (!query) return
    
    setLoading(true)
    try {
      const searchUrl = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&q=${encodeURIComponent(query)}&type=video&key=${API_KEY}`
      const response = await fetch(searchUrl)
      const data = await response.json()
      
      // Get video statistics for each result
      if (data.items && data.items.length > 0) {
        const videoIds = data.items.map(item => item.id.videoId).join(',')
        const statsUrl = `https://youtube.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${videoIds}&key=${API_KEY}`
        const statsResponse = await fetch(statsUrl)
        const statsData = await statsResponse.json()
        
        // Merge search results with statistics
        const mergedData = data.items.map((item, index) => ({
          ...item,
          statistics: statsData.items[index]?.statistics || {},
          contentDetails: statsData.items[index]?.contentDetails || {}
        }))
        
        setSearchData(mergedData)
      }
    } catch (error) {
      console.error('Error fetching search results:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSearchResults()
  }, [query])

  if (loading) {
    return (
      <div className='w-full h-screen flex items-center justify-center'>
        <div className='text-xl'>Loading search results...</div>
      </div>
    )
  }

  if (!query) {
    return (
      <div className='w-full h-screen flex items-center justify-center'>
        <div className='text-xl'>Please enter a search query</div>
      </div>
    )
  }

  return (
    <div className='w-full min-h-screen p-5 md:p-10'>
      <h1 className='text-2xl md:text-3xl font-bold mb-6'>
        Search results for: "{query}"
      </h1>
      
      {searchData.length === 0 ? (
        <div className='text-lg text-gray-600'>No results found</div>
      ) : (
        <div className='flex flex-col gap-4 max-w-5xl'>
          {searchData.map((item, index) => {
            const videoId = item.id.videoId
            const snippet = item.snippet
            const categoryId = snippet.categoryId || 0
            
            return (
              <Link
                to={`/video/${categoryId}/${videoId}`}
                key={index}
                className='flex flex-col sm:flex-row gap-4 hover:bg-gray-100 p-3 rounded-lg transition-colors'
              >
                {/* Thumbnail */}
                <div className='w-full sm:w-[360px] flex-shrink-0'>
                  <img
                    src={snippet.thumbnails.medium.url}
                    alt={snippet.title}
                    className='w-full h-auto aspect-video object-cover rounded-lg'
                  />
                </div>

                {/* Video Info */}
                <div className='flex flex-col gap-2 flex-1'>
                  <h2 className='text-lg md:text-xl font-semibold line-clamp-2'>
                    {snippet.title}
                  </h2>
                  
                  <div className='flex items-center gap-2 text-sm text-gray-600'>
                    {item.statistics?.viewCount && (
                      <>
                        <span>{value_converter(item.statistics.viewCount)} views</span>
                        <span>•</span>
                      </>
                    )}
                    <span>{moment(snippet.publishedAt).fromNow()}</span>
                  </div>

                  <Link 
                    to={`/channel/${snippet.channelId}`}
                    className='flex items-center gap-3 mt-2 hover:bg-gray-50 p-2 rounded-lg -ml-2 transition-colors'
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className='w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center text-sm font-semibold flex-shrink-0'>
                      {snippet.channelTitle.charAt(0).toUpperCase()}
                    </div>
                    <span className='text-sm font-medium text-gray-700 hover:text-black'>
                      {snippet.channelTitle}
                    </span>
                  </Link>

                  <p className='text-sm text-gray-600 line-clamp-2 mt-2 hidden sm:block'>
                    {snippet.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default SearchResults
