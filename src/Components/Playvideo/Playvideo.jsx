import React, { useEffect, useState } from "react";

import { API_KEY } from "../../data";
import Comments from "../Comments";
import VideoDescription from "./VideoDescription";

function Playvideo({ videoId }) {
  const [channelData, setChannelData] = useState(null);
  const [videoData, setVideoData] = useState(null);
  const [commentData, setCommentData] = useState([]);

  const fetchData = async () => {
    const videoUrl = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`;
    const res = await fetch(videoUrl);
    const data = await res.json();
    setVideoData(data.items[0]);
  };

  const fetchCommentData = async () => {
    const commentUrl = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&maxResults=50&videoId=${videoId}&key=${API_KEY}`;
    const res = await fetch(commentUrl);
    const data = await res.json();
    setCommentData(data.items);
  };

  const fetchChannelData = async () => {
    const channelUrl = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,contentDetails,statistics&id=${videoData.snippet.channelId}&key=${API_KEY}`;
    const res = await fetch(channelUrl);
    const data = await res.json();
    setChannelData(data.items[0]);
  };

  useEffect(() => {
    fetchData();
    fetchCommentData();
  }, [videoId]);

  useEffect(() => {
    if (videoData?.snippet?.channelId) {
      fetchChannelData();
    }
  }, [videoData]);

  if (!videoData) return <div className="w-full lg:w-[70%] p-5">Loading video...</div>;

  return (
    <div className="w-full lg:w-[70%]">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={videoData.snippet.title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] rounded-xl"
      ></iframe>

      <VideoDescription videoData={videoData} channelData={channelData} />
      <Comments commentData={commentData} />
    </div>
  );
}

export default Playvideo;
