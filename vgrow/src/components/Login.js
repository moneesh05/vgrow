import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Navigate to CreateAccount page
  const goToCreateAccount = () => {
    navigate("/createaccount");
  };

  // Navigate to HomePage
  const goToHomePage = () => {
    navigate("/homepage");
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Enter your email";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!password.trim()) {
      newErrors.password = "Enter your password";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // On submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      
      goToHomePage(); // Navigate only after validation passes
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-lg rounded-4" style={{ width: "380px" }}>
        {/* Logo + Title */}
        <div className="text-center mb-4">
          <div className="logo-icon mb-2">🎓</div>
          <h1>VGroww Learning</h1>
          <p className="fw-normal">Community Learning Platform</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className={`floating-group ${errors.email ? "error" : ""}`}>
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              id="email"
              className="custom-input"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="email" className="floating-label">
              Email
            </label>
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className={`floating-group ${errors.password ? "error" : ""}`}>
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="custom-input"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label htmlFor="password" className="floating-label">
              Password
            </label>
            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.password && (
              <p className="error-text">{errors.password}</p>
            )}
          </div>

          {/* Login Button */}
          <button type="submit" className="btn btn-color w-100">
            Login
          </button>

          {/* Forgot Password */}
          <div className="text-center">
            <button className="btn btn-light w-100 my-4" type="button">
              Forgot Password?
            </button>
          </div>

          {/* Divider */}
          <div className="d-flex align-items-center my-3">
            <hr className="flex-grow-1" />
            <span className="mx-2 text-muted small">OR</span>
            <hr className="flex-grow-1" />
          </div>

          {/* Create Account */}
          <button
            type="button"
            className="btn btn-outline w-100"
            onClick={goToCreateAccount}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
