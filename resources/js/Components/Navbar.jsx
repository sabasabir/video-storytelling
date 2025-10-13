import React from "react";
import axios from "axios";

export default function Navbar() {
    const user = { name: "Ahsan Danish", first_name: "Ahsan" };

    const handleLogout = async () => {
        try {
            await axios.post("/logout");
            window.location.href = "/";
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light px-3 shadow-sm">
            {/* Brand */}
            <a className="navbar-brand fw-bold text-dark" href="#">
                ▶ Video Storytelling
            </a>

            {/* Navbar Collapse */}
            <div className="collapse navbar-collapse">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <a
                            className="nav-link text-dark"
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                const uploadTab = document.getElementById("upload");
                                const videosTab = document.getElementById("videos");
                                if (uploadTab && videosTab) {
                                    uploadTab.classList.add("active");
                                    videosTab.classList.remove("active");
                                }
                            }}
                        >
                            Upload
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            className="nav-link text-dark"
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                const videosTab = document.getElementById("videos");
                                const uploadTab = document.getElementById("upload");
                                if (videosTab && uploadTab) {
                                    videosTab.classList.add("active");
                                    uploadTab.classList.remove("active");
                                }
                            }}
                        >
                            My Videos
                        </a>
                    </li>
                </ul>
            </div>

            {/* Profile Dropdown */}
            <div className="dropdown">
                <a
                    href="#"
                    className="d-flex align-items-center text-dark text-decoration-none dropdown-toggle"
                    id="dropdownUser"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    <img
                        src="/assets/img/default.png"
                        alt="profile"
                        width="40"
                        height="40"
                        className="rounded-circle me-2"
                    />
                    <span>{user.name}</span>
                </a>
                <ul
                    className="dropdown-menu dropdown-menu-end shadow"
                    aria-labelledby="dropdownUser"
                >
                    <li>
                        <h6 className="dropdown-header">
                            Welcome, {user.first_name}
                        </h6>
                    </li>
                    <li>
                        <a className="dropdown-item" href="/change-password">
                            Change Password
                        </a>
                    </li>
                    <li>
                        <hr className="dropdown-divider" />
                    </li>
                    <li>
                        <button
                            className="dropdown-item text-danger"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
