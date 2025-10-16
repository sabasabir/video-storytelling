import React from "react";

export default function VideoThumbnail({ thumbnail, title, onPlay }) {
    return (
        <div
            className="position-relative"
            style={{ cursor: "pointer" }}
            onClick={onPlay}
        >
            <img
                src={`/storage/${thumbnail}`}
                alt={title}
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
    );
}
