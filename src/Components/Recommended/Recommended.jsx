import React, {useState, useEffect} from 'react'
import { API_KEY, value_converter } from '../../data'
import moment from 'moment'
import { IoMdMusicalNote } from 'react-icons/io'
import { Link } from 'react-router-dom'
function Recommended({categoryId, videoId}) {
  const [apiData, setApiData] = useState(null)
  const fetchData = async () => {
    const fetchUrl =`https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=20&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`
    await fetch(fetchUrl).then(res=>res.json()).then(data=>setApiData(data.items))
  }

  useEffect(() => {
    fetchData()
  }, [categoryId, videoId]) // optional if categoryId can change
  
  // console.log(apiData?.[0]); // safer logging
  // console.log(categoryId);
  
  
  
  return (
    <div className='w-full lg:w-[30%] h-full px-0 lg:px-5 flex flex-col gap-3 md:gap-5 text-black'>
      {apiData ? (
        apiData.map((item, index) => (
          <Link
            className='w-full h-auto flex items-start gap-2 hover:bg-gray-100 p-2 rounded-lg transition-colors'
            key={index}
            to={`/video/${item.snippet.categoryId}/${item.id}`}
          >
            <img
              src={item.snippet.thumbnails.medium.url}
              alt=""
              className='w-[40%] sm:w-[35%] lg:w-[40%] object-cover rounded-xl h-auto aspect-video'
            />
            <div className='flex flex-col gap-1 flex-1'>
              <div className='text-ellipsis text-xs sm:text-sm font-semibold line-clamp-2'>{item.snippet.title}</div>
              <div className='flex gap-2 items-center text-xs sm:text-sm text-gray-600'>
                {item.snippet.channelTitle} <IoMdMusicalNote className='hidden sm:inline'/>
              </div>
              <div className='text-[10px] sm:text-xs flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-5 text-gray-500'>
                <span>{value_converter(item.statistics.viewCount)} Views</span>
                <span>{moment(item.snippet.publishedAt).fromNow()}</span>
              </div>
            </div>
          </Link>
        ))
      ) : (
        <div>Loading...</div> // or a skeleton loader
      )}
    </div>
  )
}  

export default Recommended
