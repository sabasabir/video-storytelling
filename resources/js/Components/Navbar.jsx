import React from "react";
import axios from "axios";
import Logo from "../Components/Logo";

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

    const switchTab = (tabId) => {
        const uploadTab = document.getElementById("upload");
        const videosTab = document.getElementById("videos");
        if (!uploadTab || !videosTab) return;

        uploadTab.classList.toggle("active", tabId === "upload");
        videosTab.classList.toggle("active", tabId === "videos");
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm py-2 px-3 sticky-top">
            <div className="container-fluid d-flex align-items-center justify-content-between">
                {/* Brand / Logo */}
                <a href="#" className="navbar-brand d-flex align-items-center text-decoration-none">
                    <Logo className="logo" />
                </a>

                {/* Menu Links */}
                <ul className="navbar-nav d-flex flex-row gap-3 mb-0">
                    <li className="nav-item">
                        <a
                            href="#"
                            className="nav-link fw-semibold text-dark"
                            onClick={(e) => {
                                e.preventDefault();
                                switchTab("upload");
                            }}
                        >
                            <i className="bi bi-cloud-arrow-up me-1"></i> Upload
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            className="nav-link fw-semibold text-dark"
                            onClick={(e) => {
                                e.preventDefault();
                                switchTab("videos");
                            }}
                        >
                            <i className="bi bi-collection-play me-1"></i> My Videos
                        </a>
                    </li>
                </ul>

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
                            className="rounded-circle me-2 border border-1 border-secondary-subtle"
                        />
                        <span className="fw-semibold">{user.first_name}</span>
                    </a>

                    <ul className="dropdown-menu dropdown-menu-end shadow-sm mt-2">
                        <li>
                            <h6 className="dropdown-header text-muted small mb-0">
                                Welcome, {user.first_name}
                            </h6>
                        </li>
                        <li>
                            <a className="dropdown-item d-flex align-items-center" href="/change-password">
                                <i className="bi bi-key me-2 text-primary"></i>
                                Change Password
                            </a>
                        </li>
                        <li><hr className="dropdown-divider" /></li>
                        <li>
                            <button
                                className="dropdown-item text-danger d-flex align-items-center"
                                onClick={handleLogout}
                            >
                                <i className="bi bi-box-arrow-right me-2"></i>
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
