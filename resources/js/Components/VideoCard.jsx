import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import VideoHeader from "../Components/Video/VideoHeader";
import VideoMeta from "../Components/Video/VideoMeta";

export default function VideoCard({ video }) {
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // reset
    }
  };

  return (
    <div
      className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 hover-shadow"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => navigate(`/watch/${video.id}`)} // open big player page
      style={{ cursor: "pointer" }}
    >
      <div className="ratio ratio-16x9 bg-black position-relative">
        <video
          ref={videoRef}
          src={`/videos/${video.id}/stream`}
          className="w-100 h-100"
          muted
          preload="metadata"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="card-body bg-white">
        <VideoHeader video={video} title={video.title} uploader={video.user} />
        <VideoMeta video={video} />
      </div>
    </div>
  );
}
