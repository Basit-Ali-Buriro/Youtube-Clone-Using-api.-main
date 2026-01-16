import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { API_KEY, value_converter } from '../../data'
import { FaCircleCheck } from 'react-icons/fa6'
import moment from 'moment'

function Channel() {
  const { channelId } = useParams()
  const [channelData, setChannelData] = useState(null)
  const [channelVideos, setChannelVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [channelId])

  const fetchChannelData = async () => {
    setLoading(true)
    try {
      // Fetch channel details
      const channelUrl = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,contentDetails,statistics,brandingSettings&id=${channelId}&key=${API_KEY}`
      const channelRes = await fetch(channelUrl)
      const channelJson = await channelRes.json()
      setChannelData(channelJson.items[0])

      // Fetch channel videos
      const videosUrl = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=30&order=date&type=video&key=${API_KEY}`
      const videosRes = await fetch(videosUrl)
      const videosJson = await videosRes.json()

      // Get video statistics
      if (videosJson.items && videosJson.items.length > 0) {
        const videoIds = videosJson.items.map(item => item.id.videoId).join(',')
        const statsUrl = `https://youtube.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${videoIds}&key=${API_KEY}`
        const statsRes = await fetch(statsUrl)
        const statsJson = await statsRes.json()

        const mergedVideos = videosJson.items.map((item, index) => ({
          ...item,
          statistics: statsJson.items[index]?.statistics || {},
          contentDetails: statsJson.items[index]?.contentDetails || {}
        }))
        setChannelVideos(mergedVideos)
      }
    } catch (error) {
      console.error('Error fetching channel data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (channelId) {
      fetchChannelData()
    }
  }, [channelId])

  if (loading) {
    return (
      <div className='w-full h-screen flex items-center justify-center'>
        <div className='text-xl'>Loading channel...</div>
      </div>
    )
  }

  if (!channelData) {
    return (
      <div className='w-full h-screen flex items-center justify-center'>
        <div className='text-xl'>Channel not found</div>
      </div>
    )
  }

  const { snippet, statistics, brandingSettings } = channelData
  const bannerImage = brandingSettings?.image?.bannerExternalUrl

  return (
    <div className='w-full min-h-screen bg-white'>
      {/* Channel Banner */}
      {bannerImage && (
        <div className='w-full h-[150px] md:h-[200px] lg:h-[250px] overflow-hidden bg-gradient-to-r from-red-500 to-red-600'>
          <img
            src={bannerImage}
            alt="Channel Banner"
            className='w-full h-full object-cover'
          />
        </div>
      )}

      {/* Channel Info */}
      <div className='max-w-7xl mx-auto px-4 md:px-8 py-6'>
        <div className='flex flex-col md:flex-row items-start md:items-center gap-6'>
          {/* Channel Avatar */}
          <img
            src={snippet.thumbnails.high?.url || snippet.thumbnails.default.url}
            alt={snippet.title}
            className='w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-lg'
          />

          {/* Channel Details */}
          <div className='flex-1'>
            <div className='flex items-center gap-2 mb-2'>
              <h1 className='text-2xl md:text-4xl font-bold'>{snippet.title}</h1>
              <FaCircleCheck className='text-blue-600 text-lg md:text-xl' />
            </div>
            
            <div className='flex flex-wrap gap-4 text-sm md:text-base text-gray-600 mb-4'>
              <span className='font-semibold'>{value_converter(statistics.subscriberCount)} subscribers</span>
              <span>•</span>
              <span>{statistics.videoCount} videos</span>
              <span>•</span>
              <span>{value_converter(statistics.viewCount)} views</span>
            </div>

            {snippet.description && (
              <p className='text-sm md:text-base text-gray-700 line-clamp-2 mb-4'>
                {snippet.description}
              </p>
            )}

            <button className='px-6 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors'>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Videos Section */}
      <div className='max-w-7xl mx-auto px-4 md:px-8 py-8'>
        <div className='flex items-center gap-4 mb-6 border-b-2 border-gray-200 pb-4'>
          <h2 className='text-xl md:text-2xl font-bold'>Videos</h2>
        </div>

        {channelVideos.length === 0 ? (
          <div className='text-center text-gray-500 py-10'>No videos found</div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6'>
            {channelVideos.map((video, index) => {
              const videoId = video.id.videoId
              const categoryId = video.snippet.categoryId || 0

              return (
                <Link
                  to={`/video/${categoryId}/${videoId}`}
                  key={index}
                  className='flex flex-col hover:scale-105 transition-transform duration-200'
                >
                  {/* Thumbnail */}
                  <div className='relative w-full aspect-video mb-2'>
                    <img
                      src={video.snippet.thumbnails.medium.url}
                      alt={video.snippet.title}
                      className='w-full h-full object-cover rounded-lg'
                    />
                  </div>

                  {/* Video Info */}
                  <h3 className='text-sm md:text-base font-semibold line-clamp-2 mb-1'>
                    {video.snippet.title}
                  </h3>
                  
                  <div className='text-xs md:text-sm text-gray-600'>
                    {video.statistics?.viewCount && (
                      <span>{value_converter(video.statistics.viewCount)} views</span>
                    )}
                    {video.statistics?.viewCount && <span> • </span>}
                    <span>{moment(video.snippet.publishedAt).fromNow()}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Channel
