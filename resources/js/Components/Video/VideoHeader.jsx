import React from "react";
import VideoTitle from "./VideoTitle";
import MenueButton from "./MenuButton";

export default function VideoHeader({video, title, uploader }) {
    return (
        <div className="d-flex align-items-center mb-2">
            <img
                src={uploader?.avatar || "/assets/img/default.png"}
                alt={uploader?.first_name}
                className="rounded-circle me-2"
                width="36"
                height="36"
            />
            <div className="w-100">
                <VideoTitle title={title} maxLength={1000} className="text-dark" />
                <small className="text-muted">{uploader?.first_name+' '+uploader?.last_name  || "Unknown"}</small>
            </div>
            <MenueButton video={video} />
        </div>
    );
}
