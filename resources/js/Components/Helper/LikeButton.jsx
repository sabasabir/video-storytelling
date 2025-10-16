import React, { useEffect, useState } from "react";
import axios from "../../utils/api";
import { showToast } from "../../utils/toast";

export default function LikeButton({ likeableType, likeableId, initialCount = 0 }) {
    const [count, setCount] = useState(initialCount);
    const [liked, setLiked] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchStatus();
    }, []);

    const fetchStatus = async () => {
        try {
            const { data } = await axios.get(`/videos/${likeableId}/like-status`);
            setLiked(data.liked);
            setCount(data.likes_count);
        } catch (err) {
            console.error("Like status error:", err);
        }
    };

    const toggleLike = async () => {
        if (loading) return;
        setLoading(true);

        try {
            const { data } = await axios.post(`/videos/${likeableId}/like`);
            setLiked(data.action === "liked");
            setCount(data.likes_count);
        } catch (err) {
            console.error("Like toggle error:", err);
            showToast("Failed to toggle like", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            className={`btn btn-sm d-flex align-items-center gap-1 ${
                liked ? "text-danger" : "text-muted"
            }`}
            onClick={toggleLike}
            disabled={loading}
        >
            <i className={`bi ${liked ? "bi-heart-fill" : "bi-heart"}`}></i>
            <span>{count}</span>
        </button>
    );
}
