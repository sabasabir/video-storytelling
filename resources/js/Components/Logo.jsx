import React from "react";

export default function Logo({ className = "" }) {
    console.log(className)
    return (
        <div className={`d-flex align-items-center ${className}`}>
            
            <img
                src="/assets/img/logo-2.png" // replace with your logo path
                alt="Video Storytelling"
                className="me-2"
                style={{  objectFit: "contain", width: "100%" }}
            />
        </div>
    );
}
