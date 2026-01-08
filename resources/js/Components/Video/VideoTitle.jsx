import React from "react";

export default function VideoTitle({
  title = "Untitled Video",
  className = "w-100",
}) {
  return (
    <h6
      className={`fw-semibold mb-0 ${className}`}
      title={title}
      style={{
        display: "-webkit-box",
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: 2, // ✅ show only 2 lines
        overflow: "hidden",
        textOverflow: "ellipsis",
        lineHeight: "1.4",
        fontSize: "0.95rem",
        wordBreak: "break-word",
      }}
    >
      {title}
    </h6>
  );
}
