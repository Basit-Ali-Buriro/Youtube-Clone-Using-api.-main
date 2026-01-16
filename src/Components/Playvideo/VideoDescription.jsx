import React, { useState } from 'react';
import { FaCircleCheck } from 'react-icons/fa6';
import { AiFillDislike, AiFillLike } from 'react-icons/ai';
import { value_converter } from '../../data';
import { PiShareFatLight } from 'react-icons/pi';
import { MdFileDownload } from 'react-icons/md';
import { BiMenuAltLeft } from 'react-icons/bi';
import { Link, useParams } from 'react-router-dom';

function VideoDescription({ videoData, channelData }) {
  const { videoId } = useParams()
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!videoData?.snippet || !channelData?.snippet) return <div className="text-sm md:text-base">Loading...</div>;

  const handleShare = () => {
    setShowShareMenu(!showShareMenu)
  }

  const handleCopyLink = () => {
    const videoUrl = `${window.location.origin}/video/${videoData.snippet.categoryId}/${videoId}`
    navigator.clipboard.writeText(videoUrl)
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
      setShowShareMenu(false)
    }, 2000)
  }

  const handleShareSocial = (platform) => {
    const videoUrl = `${window.location.origin}/video/${videoData.snippet.categoryId}/${videoId}`
    const text = encodeURIComponent(videoData.snippet.title)
    const encodedUrl = encodeURIComponent(videoUrl)
    
    let shareUrl = ''
    switch(platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${encodedUrl}`
        break
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
        break
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${text}%20${encodedUrl}`
        break
      default:
        return
    }
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }

  const handleDownload = () => {
    // Open the YouTube video in a new tab (YouTube doesn't allow direct downloads)
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`
    window.open(youtubeUrl, '_blank')
  }

  return (
    <div className="px-2 md:px-5 py-2.5 space-x-2">
      <h3 className="text-lg md:text-2xl font-bold mt-3">
        {videoData.snippet.title}
      </h3>

      <div className="flex flex-col lg:flex-row justify-between mt-2 gap-4">
        {/* Channel Info Section */}
        <div className="side1 flex items-center gap-3 md:gap-5">
          <Link to={`/channel/${channelData.id}`} className='flex-shrink-0'>
            <img
              src={channelData.snippet.thumbnails.default.url}
              alt={channelData.snippet.title}
              className="rounded-full w-8 h-8 md:w-10 md:h-10 object-cover cursor-pointer hover:opacity-80 transition-opacity"
            />
          </Link>
          <div className="flex flex-col">
            <Link 
              to={`/channel/${channelData.id}`}
              className="flex items-center gap-2 font-medium text-sm md:text-base hover:text-gray-700 transition-colors"
            >
              {videoData.snippet.channelTitle}
              <FaCircleCheck className="text-blue-600 text-xs md:text-base" />
            </Link>
            <div className="text-xs md:text-sm text-gray-600">
              {value_converter(channelData.statistics.subscriberCount)} Subscribers
            </div>
          </div>
          <button className="px-3 md:px-5 py-1.5 md:py-2 rounded-3xl bg-red-600 text-white hover:bg-red-700 transition-all text-sm md:text-base">
            Subscribe
          </button>
        </div>

        {/* Action Buttons */}
        <div className="side2 flex items-center gap-2 md:gap-3 flex-wrap relative">
          <div className="flex items-center gap-2 cursor-pointer px-3 md:px-5 py-1.5 md:py-2 rounded-2xl bg-slate-200 hover:bg-slate-300 text-sm md:text-base">
            <AiFillLike className="text-base md:text-lg" />
            {value_converter(videoData.statistics.likeCount)}
            <span className="w-[1px] h-4 md:h-5 bg-gray-400 mx-1 md:mx-2" />
            <AiFillDislike className="text-base md:text-lg" />
          </div>

          <div className="relative">
            <div 
              onClick={handleShare}
              className="flex items-center gap-2 px-3 md:px-5 py-1.5 md:py-2 rounded-2xl bg-slate-200 hover:bg-slate-300 cursor-pointer text-sm md:text-base"
            >
              <PiShareFatLight className="text-lg md:text-xl" />
              Share
            </div>

            {/* Share Menu Dropdown */}
            {showShareMenu && (
              <div className="absolute top-full mt-2 right-0 bg-white shadow-2xl rounded-lg border-2 border-gray-300 z-50 w-48 overflow-hidden">
                <button
                  onClick={handleCopyLink}
                  className="w-full px-4 py-3 hover:bg-gray-100 text-left text-sm flex items-center gap-3 transition-colors"
                >
                  {copied ? '✓ Copied!' : '🔗 Copy Link'}
                </button>
                <button
                  onClick={() => handleShareSocial('twitter')}
                  className="w-full px-4 py-3 hover:bg-gray-100 text-left text-sm flex items-center gap-3 transition-colors border-t border-gray-200"
                >
                  🐦 Twitter
                </button>
                <button
                  onClick={() => handleShareSocial('facebook')}
                  className="w-full px-4 py-3 hover:bg-gray-100 text-left text-sm flex items-center gap-3 transition-colors border-t border-gray-200"
                >
                  📘 Facebook
                </button>
                <button
                  onClick={() => handleShareSocial('whatsapp')}
                  className="w-full px-4 py-3 hover:bg-gray-100 text-left text-sm flex items-center gap-3 transition-colors border-t border-gray-200"
                >
                  💬 WhatsApp
                </button>
              </div>
            )}
          </div>

          <div 
            onClick={handleDownload}
            className="hidden sm:flex items-center gap-2 px-3 md:px-5 py-1.5 md:py-2 rounded-2xl bg-slate-200 hover:bg-slate-300 cursor-pointer text-sm md:text-base"
          >
            <MdFileDownload className="text-lg md:text-xl" />
            Download
          </div>
        </div>
      </div>

      {/* Comment Section Header */}
      <div className="flex items-center text-base md:text-xl gap-4 md:gap-6 font-semibold my-4 md:my-5">
        {value_converter(videoData.statistics.commentCount)} Comments
        <div className="flex items-center gap-1 text-xs md:text-base cursor-pointer text-gray-600 hover:text-black">
          <BiMenuAltLeft className="text-xl md:text-2xl" />
          Sort By
        </div>
      </div>

      <hr className="w-full h-[1px] bg-gray-300" />
    </div>
  );
}

export default VideoDescription;
