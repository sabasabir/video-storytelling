import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios, { csrf } from "../utils/api";
import { showToast } from "../utils/toast";

export default function ChangePassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    if (form.password !== form.password_confirmation) {
      showToast("❌ Passwords do not match", "error");
      setLoading(false);
      return;
    }

    try {
      await csrf(); // get CSRF cookie
      const response = await axios.post("/password/change", form);

      if (response.data.success) {
        showToast(response.data.message || "✅ Password updated successfully!");
        setForm({
          current_password: "",
          password: "",
          password_confirmation: "",
        });
        setTimeout(() => navigate("/dashboard"), 1500);
      } else {
        showToast(response.data.message || "⚠️ Failed to update password", "warning");
      }
    } catch (err) {
      console.error("Password change error:", err);

      // Laravel validation errors
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
      // Trait-based errorResponse message
      else if (err.response?.data?.message) {
        showToast(err.response.data.message, "error");
      } else {
        showToast("Something went wrong. Try again later.", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-outer-container">
      <div className="auth-container">
        <div className="tabs">
          <div className="tab active">Change Password</div>
        </div>

        <div className="auth-form-container active">
          <h2>Update Your Password</h2>

          <form onSubmit={handleSubmit}>
            {/* Current Password */}
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                name="current_password"
                value={form.current_password}
                onChange={handleChange}
                className={`form-control ${errors.current_password ? "is-invalid" : ""}`}
                placeholder="Enter current password"
              />
              {errors.current_password && (
                <small className="text-danger">{errors.current_password[0]}</small>
              )}
            </div>

            {/* New Password */}
            <div className="form-group mt-2">
              <label>New Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                placeholder="Enter new password"
              />
              {errors.password && (
                <small className="text-danger">{errors.password[0]}</small>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group mt-2">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="password_confirmation"
                value={form.password_confirmation}
                onChange={handleChange}
                className={`form-control ${
                  errors.password_confirmation ? "is-invalid" : ""
                }`}
                placeholder="Confirm new password"
              />
              {errors.password_confirmation && (
                <small className="text-danger">
                  {errors.password_confirmation[0]}
                </small>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary w-100 mt-3"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>

            <p className="extra-text mt-3 text-center">
              <a href="/dashboard">← Back to Dashboard</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
