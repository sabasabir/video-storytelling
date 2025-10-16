import React from "react";

export default function CountBadge({
    count = 0,
    label = "views", // default text
    className = "", // optional styling
}) {
    return (
        <div className={`btn btn-sm d-flex align-items-center text-muted ${className}`}>
            <span>
                {count} {label}
            </span>
        </div>
    );
}