import React from "react";
import VideoTitle from "./VideoTitle";
import MenueButton from "./MenuButton";

export default function VideoHeader({video, title, uploader }) {
    return (
        <div className="d-flex align-items-center">
            <img
                src={uploader?.avatar || "/assets/img/default.png"}
                alt={uploader?.first_name}
                className="rounded-circle me-2"
                width="36"
                height="36"
            />
            <div className="w-100">
                <VideoTitle title={title} className="text-dark" />
            </div>
            <MenueButton video={video} />
        </div>
    );
}
