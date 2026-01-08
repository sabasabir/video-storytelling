import React from "react";
import ViewBadge from "../Helper/ViewBadge"
import { timeAgo } from "../../utils/timeAgo";

export default function VideoMeta({ video }) {
    return (
        <div className="d-flex text-muted small align-items-center">
            <div className="video-meta d-flex">
                <ViewBadge
                    count={video.views_count || "45k"}
                    label="views"
                />
                {/* <LikeButton
                    likeableType="video"
                    likeableId={video.id}
                    initialCount={video.likes_count || 0}
                /> */}
                 <div className="text-muted"> • {timeAgo(video.created_at)}</div>

                
            </div>

        </div>
    );
}
