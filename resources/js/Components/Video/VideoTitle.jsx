import React, { useRef, useState, useEffect } from "react";

export default function VideoTitle({
  title = "Untitled Video",
  className = "w-100",
  maxLength = 200, 
}) {
  const containerRef = useRef(null);
  const [displayTitle, setDisplayTitle] = useState(title);

  useEffect(() => {
    if (!containerRef.current) return;

    const el = containerRef.current;
    const resizeObserver = new ResizeObserver(() => {
      truncateText();
    });

    resizeObserver.observe(el);
    truncateText(); 

    return () => resizeObserver.disconnect();
  }, [title]);

  const truncateText = () => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const maxWidth = el.offsetWidth;

    const context = document.createElement("canvas").getContext("2d");
    const style = window.getComputedStyle(el);
    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  
    let truncated = title;
    if (maxLength && title.length > maxLength) {
      truncated = title.substring(0, maxLength) + "...";
    } else {
        console.log(truncated.length)
      while (context.measureText(truncated).width > maxWidth - 20 && truncated.length > 0) {
        truncated = truncated.substring(0, truncated.length - 1);
      }
      if (truncated !== title) truncated += "...";
    }

    setDisplayTitle(truncated);
  };

  return (
    <h6
      ref={containerRef}
      className={`fw-semibold mb-0 text-truncate ${className}`}
      title={title}
      style={{
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {displayTitle}
    </h6>
  );
}
