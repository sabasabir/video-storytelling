import React, { useState, useEffect } from "react";
import axios from "../utils/api";
import Navbar from "../components/Navbar";
import VideoList from "../components/VideoList";
import UploadForm from "../components/UploadForm";

import "../../css/dashboard.css";

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("videos");
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        try {
            const response = await axios.get("/get/videos");
            setVideos(response.data.data.videos || []);
        } catch (error) {
            console.error("Failed to load videos:", error);
        }
    };

    return (
        <div className="min-vh-100 bg-light">
            <Navbar />

            <div className="container py-5">
                {/* Header */}
                <div className="text-center mb-4">
                    <h1 className="fw-bold mb-1">Dashboard</h1>
                    <p className="text-muted">
                        Manage your videos and track performance
                    </p>
                </div>

                {/* Tabs */}
                <div className="d-flex justify-content-center mb-4">
                    <div className="btn-group dashboard-tab">
                        <button
                            className={`btn ${
                                activeTab === "videos"
                                    ? "btn-primary"
                                    : "btn-outline-primary"
                            }`}
                            onClick={() => setActiveTab("videos")}
                        >
                            Videos
                        </button>
                        <button
                            className={`btn ${
                                activeTab === "upload"
                                    ? "btn-primary"
                                    : "btn-outline-primary"
                            }`}
                            onClick={() => setActiveTab("upload")}
                        >
                            Upload
                        </button>
                    </div>
                </div>

                {/* Videos Section */}
                {activeTab === "videos" && (
                    <section>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h2 className="h5 mb-0">My Videos</h2>
                            <span className="badge bg-secondary">
                                {videos.length}{" "}
                                {videos.length === 1 ? "Video" : "Videos"}
                            </span>
                        </div>

                        <VideoList videos={videos} />
                    </section>
                )}

                {/* Upload Section */}
                {activeTab === "upload" && (
                    <section>
                        <h2 className="h5 mb-3">Upload Video</h2>
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <UploadForm maxMb={100} />
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
