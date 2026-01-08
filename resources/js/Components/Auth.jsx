import React, { useState } from "react";
import axios, { csrf } from "../utils/api";
import { showToast } from "../utils/toast";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("login");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirmation: "",
    dob: "",
    gender: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Handle tab switch
  const switchTab = (tab) => setActiveTab(tab);

  // Handle input changes
  const handleChange = (e, formType) => {
    const { name, value } = e.target;
    formType === "login"
      ? setLoginForm({ ...loginForm, [name]: value })
      : setRegisterForm({ ...registerForm, [name]: value });
  };

  // Submit login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await csrf();
      const { data } = await axios.post("/login", loginForm);
      if (data.success) {
        console.log(data.success)
        showToast("Login successful!", "success");
        setTimeout(() => navigate("/dashboard"), 500);
      } else {
        setErrors({ general: "Invalid credentials." });
      }
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      else setErrors({ general: "Invalid credentials." });
    } finally {
      setLoading(false);
    }
  };

  // Submit registration
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      const res = await axios.post("/register", registerForm);
      showToast("Registration successful. Please login!", "success");
      setActiveTab("login");
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      else setErrors({ general: "Something went wrong." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-outer-container">
      <div className="auth-container">
        {/* Tabs */}
        <div className="auth-tabs">
          <div
            className={`auth-tab ${activeTab === "login" ? "active" : ""}`}
            onClick={() => switchTab("login")}
          >
            Login
          </div>
          <div
            className={`auth-tab ${activeTab === "signup" ? "active" : ""}`}
            onClick={() => switchTab("signup")}
          >
            Signup
          </div>
        </div>

        {/* Error Message */}
        {errors.general && (
          <div className="alert alert-danger mt-3">{errors.general}</div>
        )}

        {/* Login Form */}
        {activeTab === "login" && (
          <div className="auth-form-container active mt-3" id="login-form">
            <h2>Welcome Back App</h2>

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control required"
                  value={loginForm.email}
                  onChange={(e) => handleChange(e, "login")}
                />
                {errors.email && (
                  <small className="text-danger">{errors.email[0]}</small>
                )}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control required"
                  value={loginForm.password}
                  onChange={(e) => handleChange(e, "login")}
                />
                {errors.password && (
                  <small className="text-danger">{errors.password[0]}</small>
                )}
              </div>

              <div className="text-end mb-2">
                <a href="/forgot-password">Forgot Password?</a>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                {loading ? "Please wait..." : "Login"}
              </button>

              <p className="extra-text mt-3 text-center">
                Don’t have an account?{" "}
                <a href="#" onClick={() => switchTab("signup")}>
                  Sign up
                </a>
              </p>
            </form>
          </div>
        )}

        {/* Signup Form */}
        {activeTab === "signup" && (
          <div className="auth-form-container mt-3" id="signup-form">
            <h2>Create Account</h2>
            <form onSubmit={handleRegister}>
              <div className="form-row d-flex">
                <div className="form-group flex-fill me-2">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="first_name"
                    className="form-control"
                    value={registerForm.first_name}
                    onChange={(e) => handleChange(e, "register")}
                  />
                  {errors.first_name && (
                    <small className="text-danger">{errors.first_name[0]}</small>
                  )}
                </div>
                <div className="form-group flex-fill">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="last_name"
                    className="form-control"
                    value={registerForm.last_name}
                    onChange={(e) => handleChange(e, "register")}
                  />
                  {errors.last_name && (
                    <small className="text-danger">{errors.last_name[0]}</small>
                  )}
                </div>
              </div>

              <div className="form-group mt-2">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={registerForm.email}
                  onChange={(e) => handleChange(e, "register")}
                />
                {errors.email && (
                  <small className="text-danger">{errors.email[0]}</small>
                )}
              </div>

              <div className="form-row d-flex mt-2">
                <div className="form-group flex-fill me-2">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    value={registerForm.password}
                    onChange={(e) => handleChange(e, "register")}
                  />
                  {errors.password && (
                    <small className="text-danger">{errors.password[0]}</small>
                  )}
                </div>
                <div className="form-group flex-fill">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    name="password_confirmation"
                    className="form-control"
                    value={registerForm.password_confirmation}
                    onChange={(e) => handleChange(e, "register")}
                  />
                  {errors.password_confirmation && (
                    <small className="text-danger">{errors.password_confirmation[0]}</small>
                  )}
                </div>
              </div>

              <div className="form-group mt-2">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  className="form-control"
                  value={registerForm.dob}
                  onChange={(e) => handleChange(e, "register")}
                />
                {errors.dob && (
                  <small className="text-danger">{errors.dob[0]}</small>
                )}
              </div>

              <div className="form-group mt-2">
                <label>Gender</label>
                <select
                  name="gender"
                  className="form-select"
                  value={registerForm.gender}
                  onChange={(e) => handleChange(e, "register")}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && (
                  <small className="text-danger">{errors.gender[0]}</small>
                )}
              </div>

              <button type="submit" className="btn btn-primary w-100 mt-3">
                {loading ? "Please wait..." : "Sign Up"}
              </button>

              <p className="extra-text mt-3 text-center">
                Already have an account?{" "}
                <a href="#" onClick={() => switchTab("login")}>
                  Login
                </a>
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
