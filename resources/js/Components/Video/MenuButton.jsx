import React, { useState }  from "react";
import { showToast, confirmToast } from "../../utils/toast";
import axios from "../../utils/api";
export default function MenueButton({ video, onDelete }) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        const confirmed = await confirmToast("Are you sure you want to delete this video?");
        if (!confirmed) return;

        setIsDeleting(true);
        try {
            await axios.delete(`/videos/${video.id}`);
            showToast("✅ Video deleted successfully");
            onDelete?.(video.id);
        } catch (err) {
            console.error("Delete error:", err);
            showToast("Failed to delete video", "error");
        } finally {
            setIsDeleting(false);
        }
    };
    return (
        < div className="m-2 dropdown" >
            <button
                className="btn btn-light btn-sm rounded-circle shadow-sm"
                type="button"
                data-bs-toggle="dropdown"
            >
                <i className="bi bi-three-dots-vertical"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
                <li>
                    <button
                        className="dropdown-item text-danger"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        <i className="bi bi-trash me-2"></i>
                        {isDeleting ? "Deleting..." : "Delete"}
                    </button>
                </li>
            </ul>
        </div >
    );

};