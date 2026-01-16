import React,{useState, useEffect} from 'react'
import {obj, value_converter, API_KEY} from '../../data'
import { Link } from 'react-router-dom';
function Feed({category, setCategory, sidebar}) {
    const [data, setdata] = useState([])
   
    
    const fetchData = async () => {
      const videoUrl = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=PK&videoCategoryId=${category}&key=${API_KEY}`
      const response = await fetch(videoUrl)
      const DATA = await response.json()
      setdata(DATA.items)
    }
    useEffect(() => {
      fetchData()
    }, [category])
    console.log(data);
    
    const cards = data.map((items, index) => (
        <Link to={`video/${items.snippet.categoryId}/${items.id}`} className="card w-full flex flex-col hover:scale-105 transition-transform duration-200" key={index}>
      <img src={items.snippet.thumbnails.medium.url} alt="" className='w-full bg-cover rounded-xl' />
      <h2 className='text-sm md:text-[1rem] font-bold ml-2 md:ml-5 mt-2 line-clamp-2'>{items.snippet.title}</h2>
      <h3 className='text-xs md:text-sm text-ellipsis ml-2 md:ml-5'>{items.snippet.channelTitle}</h3>
      <p className='text-xs md:text-sm text-ellipsis ml-2 md:ml-5'>{value_converter(items.statistics.likeCount)} Views &bull; {items.snippet.publishedAt}</p>
    </Link>
      ))
  return (
    <div className={`${sidebar ? 'w-full md:w-[calc(100%-250px)] lg:w-[85%]' : 'w-full'} h-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5 p-3 md:p-5 overflow-y-auto`}>
    {cards}
      
    </div>
  )
}

export default Feed
