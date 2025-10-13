import React, { useEffect, useRef, useState } from "react";

export default function VideoCard({ video }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const playerRef = useRef(null);
    const videoRef = useRef(null);
    const videoUrl = `/videos/${video.id}/stream`;

    useEffect(() => {
        if (isPlaying && videoRef.current) {
            const Plyr = window.Plyr;
            if (Plyr && !playerRef.current) {
                playerRef.current = new Plyr(videoRef.current, {
                    controls: [
                        "play",
                        "progress",
                        "current-time",
                        "mute",
                        "volume",
                        "fullscreen",
                    ],
                });

                // Pause other videos when one starts playing
                playerRef.current.on("play", () => {
                    document
                        .querySelectorAll(".plyr__video-embed video, video.plyr")
                        .forEach((v) => {
                            if (v !== videoRef.current && !v.paused) v.pause();
                        });
                });

                playerRef.current.play();
            }
        }

        return () => {
            if (playerRef.current) {
                playerRef.current.destroy();
                playerRef.current = null;
            }
        };
    }, [isPlaying]);

    return (
        <div
            className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 hover-shadow"
            style={{
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
        >
            {/* Video or Thumbnail */}
            {!isPlaying ? (
                <div
                    className="position-relative"
                    style={{ cursor: "pointer" }}
                    onClick={() => setIsPlaying(true)}
                >
                    <img
                        src={`/storage/${video.thumbnail}`}
                        alt={video.title}
                        className="card-img-top"
                        style={{
                            height: "220px",
                            objectFit: "cover",
                            transition: "transform 0.3s ease",
                        }}
                    />
                    <div className="position-absolute top-50 start-50 translate-middle">
                        <button
                            className="btn btn-light rounded-circle shadow px-3 py-2 opacity-90"
                            title="Play video"
                        >
                            <i className="bi bi-play-fill fs-4 text-primary"></i>
                        </button>
                    </div>
                </div>
            ) : (
                <div className="ratio ratio-16x9 position-relative bg-black">
                    <video
                        ref={videoRef}
                        className="plyr "
                        playsInline
                        controls
                        preload="metadata" style={{   height: "220px", objectFit: "cover", }}
                    >
                        <source src={videoUrl} type="video/mp4" />
                    </video>
                    {/* <button
                        type="button"
                        className="btn btn-danger position-absolute top-0 end-0 m-2 rounded-circle shadow"
                        onClick={() => setIsPlaying(false)}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button> */}
                </div>
            )}

            {/* Video Info */}
            <div className="card-body bg-white">
                <h5
                    className="card-title text-truncate fw-semibold mb-2"
                    title={video.title}
                >
                    {video.title || "Untitled Video"}
                </h5>

                <div className="d-flex justify-content-between text-muted small">
                    <span>
                        <i className="bi bi-eye me-1"></i>0 views
                    </span>
                    <span>
                        <i className="bi bi-calendar3 me-1"></i>
                        {new Date(video.created_at).toLocaleDateString()}
                    </span>
                    <span>
                        <i className="bi bi-hdd me-1"></i>
                        {(video.size / 1048576).toFixed(2)} MB
                    </span>
                </div>
            </div>
        </div>
    );
}
