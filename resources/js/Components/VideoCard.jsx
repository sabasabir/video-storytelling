import React, { useEffect, useRef, useState } from "react";
import axios from "../utils/api";
import { showToast, confirmToast } from "../utils/toast";

export default function VideoCard({ video }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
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
    const handleDelete = async () => {
        // 🔒 Confirm before proceeding
        const confirmed = await confirmToast("Are you sure you want to delete this video?");
        if (!confirmed) return;

        setIsDeleting(true);

        try {
            const response = await axios.delete(`/videos/${video.id}`);
            if (response.status === 200 || response.status === 204) {
                showToast("✅ Video deleted successfully");
                onDelete?.(video.id);
            } else {
                showToast("⚠️ Unexpected response while deleting video", "warning");
                console.warn("Unexpected delete response:", response);
            }

        } catch (error) {
            console.error("Delete error:", error);
            if (error.response) {
                showToast(
                    `Failed to delete video: ${error.response.data.message || "Server error"}`,
                    "error"
                );
            } else if (error.request) {
                showToast("Network error — please check your connection", "error");
            } else {
                showToast("Something went wrong while deleting", "error");
            }

        } finally {
            setIsDeleting(false);
        }
    };


    return (
        <div
            className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 hover-shadow"
            style={{
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
        >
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
                <div className="video-wrapper">
                    <video
                        ref={videoRef}
                        className="plyr "
                        playsInline
                        controls
                        preload="metadata" style={{ height: "220px", objectFit: "cover", }}
                    >
                        <source src={videoUrl} type="video/mp4" />
                    </video>
                    <button
                        type="button"
                        className="close-btn"
                        onClick={() => setIsPlaying(false)}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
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
                    <div className="video-meta">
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
            {/* 3-dot Menu */}
            <div className="position-absolute top-0 start-0 m-2 dropdown">
                <button
                    className="btn btn-light btn-sm menue-btn rounded-circle shadow-sm"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    <i className="bi bi-three-dots-vertical"></i>
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                        <button
                            className="dropdown-item text-danger"
                            onClick={handleDelete}
                            disabled={isDeleting}
                        >
                            <i className="bi bi-trash me-2"></i>
                            {isDeleting ? "Deleting..." : "Delete"}
                        </button>
                    </li>
                </ul>
            </div>
            {/* Video or Thumbnail */}
        </div>
    );
}
