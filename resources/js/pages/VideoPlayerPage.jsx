import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../utils/api";
import Navbar from "../Components/Navbar";
import VideoTitle from "../Components/Video/VideoTitle"
import LikeButton from "../Components/Helper/LikeButton";
import { timeAgo } from "../utils/timeAgo";

export default function VideoPlayerPage() {
    const { id } = useParams();
    const [video, setVideo] = useState(null);
    const [relatedVideos, setRelatedVideos] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchVideo();
    }, [id]);

    const fetchVideo = async () => {
        try {
            const { data } = await axios.get(`/videos/${id}`);
            setVideo(data.video);

            // Load other videos except this one
            const res = await axios.get("/get/videos");
            const others = (res.data.data?.videos || []).filter((v) => v.id !== parseInt(id));
            setRelatedVideos(others);
        } catch (error) {
            console.error("Error fetching video:", error);
        }
    };

    if (!video)
        return <div className="text-center py-5">Loading video...</div>;

    return (
        <div className="min-vh-100 bg-light">
            <Navbar />
            <div className="container py-4">
                <div className="row">
                    {/* LEFT SIDE - Main Player */}
                    <div className="col-lg-8 mb-4">
                        <div className="ratio ratio-16x9 bg-black rounded-3 overflow-hidden mb-3 shadow-sm">
                            <video
                                src={`/videos/${video.id}/stream`}
                                className="w-100 h-100"
                                controls
                                autoPlay
                                style={{ objectFit: "contain" }}
                            />
                        </div>

                        {/* Title & Meta */}
                        <h4 className="fw-semibold mb-2">{video.title}</h4>

                        {/* Channel Info Row */}
                        <div className="d-flex align-items-center justify-content-between mb-3">
                            <div className="d-flex align-items-center">
                                <img
                                    src={video.user?.avatar || "/assets/img/default.png"}
                                    alt={video.user?.full_name || "User"}
                                    className="rounded-circle me-2"
                                    width="44"
                                    height="44"
                                />
                                <div>
                                    <div className="fw-semibold">
                                        {video.user?.full_name || "Unknown User"}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <LikeButton
                                    likeableType="video"
                                    likeableId={video.id}
                                    initialCount={video.likes_count || 0}
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-white rounded-3 p-3 shadow-sm">
                            <small className="text-muted">
                                {timeAgo(video.created_at)} •{" "}
                                {video.views || 0} views
                            </small>
                            <p className="mt-2 mb-0">
                                {video.description || "No description provided."}
                            </p>
                        </div>
                    </div>

                    {/* RIGHT SIDE - Related Videos */}
                    <div className="col-lg-4">
                        <h6 className="fw-bold mb-3">Related Videos</h6>
                        <div className="d-flex flex-column gap-3">
                            {relatedVideos.length > 0 ? (
                                relatedVideos.map((v) => (
                                    <div
                                        key={v.id}
                                        className="d-flex align-items-start hover-bg-light p-2 rounded-3"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => navigate(`/watch/${v.id}`)}
                                    >
                                        <div
                                            className="ratio ratio-16x9 rounded-3 overflow-hidden bg-black me-2"
                                            style={{ width: "40%" }}
                                        >
                                            <video
                                                src={`/videos/${v.id}/stream`}
                                                muted
                                                preload="metadata"
                                                style={{ objectFit: "cover" }}
                                            />
                                        </div>
                                        <div style={{ width: "60%" }}>
                                            <VideoTitle title={v.title} maxLength={1000} className="text-dark" />
                                            <small className="text-muted d-block">
                                                {v.user?.full_name || "Unknown"}
                                            </small>
                                            <small className="text-muted">
                                                {v.views || "45K"} views
                                            </small>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-muted">No related videos found.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
