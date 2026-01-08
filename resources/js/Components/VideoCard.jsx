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
    <div className="video-card">
      <div className="position-relative ratio ratio-16x9"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => navigate(`/watch/${video.id}`)}
        style={{ cursor: "pointer" }}>
        <video
          ref={videoRef}
          src={`/videos/${video.id}/stream`}
          className="w-100 h-100 rounded-4"
          muted
          preload="metadata"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="card-body">
        <VideoHeader video={video} title={video.title} uploader={video.user} />
        <div className="ml-2">
          <small className="text-muted">{video.user?.first_name + ' ' + video.user?.last_name || "Unknown"}</small>
        </div>
        <VideoMeta video={video} />
      </div>
    </div>
  );
}
