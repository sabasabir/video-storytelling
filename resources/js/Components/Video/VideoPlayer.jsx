import React, { useEffect, useRef } from "react";

export default function VideoPlayer({ src, onClose }) {
    const playerRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const Plyr = window.Plyr;
        if (Plyr && !playerRef.current) {
            playerRef.current = new Plyr(videoRef.current, {
                controls: ["play", "progress", "current-time", "mute", "volume", "fullscreen"],
            });

            // Pause others when one starts playing
            playerRef.current.on("play", () => {
                document.querySelectorAll(".plyr video").forEach(v => {
                    if (v !== videoRef.current && !v.paused) v.pause();
                });
            });
        }

        return () => {
            if (playerRef.current) {
                playerRef.current.destroy();
                playerRef.current = null;
            }
        };
    }, []);

    return (
        <div className="video-wrapper position-relative">
            <video
                ref={videoRef}
                className="plyr"
                playsInline
                controls
                preload="metadata"
                style={{ height: "220px", objectFit: "cover" }}
            >
                <source src={src} type="video/mp4" />
            </video>
            <button
                type="button"
                className="btn btn-light btn-sm position-absolute top-0 end-0 m-2"
                onClick={onClose}
            >
                <i className="bi bi-x-lg"></i>
            </button>
        </div>
    );
}
