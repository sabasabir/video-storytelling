import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "../utils/api";

export default function ProtectedRoute({ children }) {
    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                // Make sure to call sanctum/csrf-cookie first (important for session-based auth)
                await axios.get("/sanctum/csrf-cookie");

                // Then check if user is authenticated
                const res = await axios.get("/get/user");

                if (res.status === 200) {
                    setAuthenticated(true);
                } else {
                    setAuthenticated(false);
                }
            } catch (error) {
                console.error("Auth check failed:", error.response?.status);
                setAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    if (loading) return <div className="text-center mt-5">Loading...</div>;
    if (!authenticated) return <Navigate to="/" replace />;

    return children;
}
