import React from "react";
import LikeButton from "../Helper/LikeButton";
import ViewBadge from "../Helper/ViewBadge"

export default function VideoMeta({ video }) {
    return (
        <div className="d-flex justify-content-between text-muted small align-items-center">
            <div className="video-meta d-flex flex-wrap gap-3">
                <ViewBadge
                    count={video.views_count || 0}
                    label="views"
                />
                <LikeButton
                    likeableType="video"
                    likeableId={video.id}
                    initialCount={video.likes_count || 0}
                />
                {/* <span>
                    <i className="bi bi-eye me-1"></i>0 views
                </span>
                <span>
                    <i className="bi bi-calendar3 me-1"></i>
                    {new Date(video.created_at).toLocaleDateString()}
                </span>
                <span>
                    <i className="bi bi-hdd me-1"></i>
                    {(video.size / 1048576).toFixed(2)} MB
                </span> */}
            </div>

        </div>
    );
}
