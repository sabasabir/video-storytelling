import React from "react";
import VideoCard from "../Components/VideoCard";

export default function VideoList({ videos = [] }) {
    if (!videos.length) {
        return (
            <div className="text-center text-muted py-4">
                No videos uploaded yet.
            </div>
        );
    }

    return (
        <div id="video-list" className="row">
            {videos.map((video) => (
                <div key={video.id} className="col-6 col-md-4 col-lg-3 mb-4">
                    <VideoCard video={video} />
                </div>
            ))}
        </div>
    );
}
