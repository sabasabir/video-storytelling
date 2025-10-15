import React, { useState, useRef } from "react";
import axios from "../utils/api";
import { showToast } from "../utils/toast";

export default function UploadForm({ maxMb = 100 }) {
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState("");
    const [uploading, setUploading] = useState(false);
    const [videoId, setVideoId] = useState(null);
    const inputRef = useRef(null);

    const CHUNK_SIZE = 5 * 1024 * 1024; // 5 MB per chunk
    const ALLOWED_TYPES = ["video/mp4", "video/quicktime", "video/x-msvideo", "video/x-ms-wmv"];

    const handleFileSelect = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!ALLOWED_TYPES.includes(file.type)) {
            setError("❌ Invalid file type");
            return;
        }

        if (file.size > maxMb * 1024 * 1024) {
            setError(`❌ File must be under ${maxMb} MB`);
            return;
        }

        setError("");
        await uploadFileInChunks(file);
    };

    const uploadFileInChunks = async (file) => {
        setUploading(true);
        setProgress(0);

        let uploadedBytes = 0;
        let currentVideoId = null;

        try {
            for (let start = 0; start < file.size; start += CHUNK_SIZE) {
                const chunk = file.slice(start, start + CHUNK_SIZE);
                const formData = new FormData();
                formData.append("chunk", chunk);
                formData.append("fileName", file.name);
                formData.append("start", start);
                formData.append("totalSize", file.size);
                if (currentVideoId) formData.append("videoId", currentVideoId);

                const response = await axios.post("/videos/chunks", formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                });

                currentVideoId = response.data.videoId;
                setVideoId(currentVideoId);

                uploadedBytes += chunk.size;
                setProgress(Math.round((uploadedBytes / file.size) * 100));
            }

            // ✅ Thumbnail upload after chunks finish
            await uploadThumbnail(file, currentVideoId);
            
            showToast("Video Upload successfully!");
        } catch (err) {
            console.error(err);
            setError("❌ Upload failed. Please try again.");
            showToast("Upload failed. Please try again.", "error");
        } finally {
            setUploading(false);
            setProgress(0);
            if (inputRef.current) inputRef.current.value = "";
        }
    };

    const uploadThumbnail = async (file, videoId) => {
        try {
            const thumbBlob = await generateThumbnailBlob(file);
            const formData = new FormData();
            formData.append("thumbnail", thumbBlob, "thumb.jpg");

            await axios.post(`/videos/${videoId}/thumbnail`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
        } catch (err) {
            console.warn("⚠️ Thumbnail generation skipped:", err.message);
        }
    };

    const generateThumbnailBlob = (file) => {
        return new Promise((resolve, reject) => {
            const video = document.createElement("video");
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            video.preload = "metadata";
            video.src = URL.createObjectURL(file);
            video.muted = true;
            video.playsInline = true;
            video.currentTime = 1;

            video.onloadeddata = () => {
                canvas.width = video.videoWidth / 2;
                canvas.height = video.videoHeight / 2;
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                canvas.toBlob(
                    (blob) => (blob ? resolve(blob) : reject(new Error("Failed to create thumbnail"))),
                    "image/jpeg",
                    0.8
                );
            };

            video.onerror = () => reject(new Error("Cannot load video for thumbnail"));
        });
    };

    return (
        <div className="upload-component text-center p-4 border rounded bg-white">
            <p className="mb-3 fw-semibold">Drag & drop your video here or</p>
            <label className="btn btn-primary">
                Browse Files
                <input
                    ref={inputRef}
                    type="file"
                    accept="video/*"
                    hidden
                    onChange={handleFileSelect}
                />
            </label>
            {error && <div className="text-danger mt-3 fw-semibold">{error}</div>}
            {uploading && (
                <div className="mt-4">
                    <div className="progress" style={{ height: "20px" }}>
                        <div
                            className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                            role="progressbar"
                            style={{ width: `${progress}%` }}
                            aria-valuenow={progress}
                            aria-valuemin="0"
                            aria-valuemax="100"
                        >
                            {progress}%
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
