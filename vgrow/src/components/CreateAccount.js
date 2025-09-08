import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./CreateAccount.css";

function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // ✅ Handle Input Change
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  // ✅ Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullname.trim()) {
      newErrors.fullname = "Enter your full name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Enter your email";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Enter a password";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.terms) {
      newErrors.terms = "You must agree to the Terms and Conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  // Navigate to HomePage
  const goToHomePage = () => {
    navigate("/homepage");
  };

  // ✅ On Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      
     goToHomePage(); // Navigate only after validation passes 
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light-purple">
      <div className="card p-4 shadow-lg rounded-4" style={{ width: "400px" }}>
        {/* Logo + Title */}
        <div className="text-center mb-4">
          <div className="logo-icon mb-2">🎓</div>
          <h2 className="text-purple">Join VGroww</h2>
          <p className="text-muted">Start your learning journey</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className={`floating-group ${errors.fullname ? "error" : ""}`}>
            <span className="input-icon"><FaUser /></span>
            <input
              type="text"
              id="fullname"
              className="custom-input"
              placeholder=" "
              value={formData.fullname}
              onChange={handleChange}
            />
            <label htmlFor="fullname" className="floating-label">Full Name</label>
            {errors.fullname && <p className="error-text">{errors.fullname}</p>}
          </div>

          {/* Email */}
          <div className={`floating-group ${errors.email ? "error" : ""}`}>
            <span className="input-icon"><FaEnvelope /></span>
            <input
              type="email"
              id="email"
              className="custom-input"
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
            />
            <label htmlFor="email" className="floating-label">Email</label>
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className={`floating-group ${errors.password ? "error" : ""}`}>
            <span className="input-icon"><FaLock /></span>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="custom-input"
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
            />
            <label htmlFor="password" className="floating-label">Password</label>
            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className={`floating-group ${errors.confirmPassword ? "error" : ""}`}>
            <span className="input-icon"><FaLock /></span>
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              className="custom-input"
              placeholder=" "
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <label htmlFor="confirmPassword" className="floating-label">Confirm Password</label>
            <span
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
          </div>

          {/* Terms */}
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="terms">
              I agree to the <a href="#">Terms and Conditions</a>
            </label>
            {errors.terms && <p className="error-text">{errors.terms}</p>}
          </div>

          {/* Create Account Button */}
          <button type="submit" className="btn btn-purple w-100">Create Account</button>

          {/* Divider */}
          <div className="d-flex align-items-center my-3">
            <hr className="flex-grow-1" />
            <span className="mx-2 text-muted small">OR</span>
            <hr className="flex-grow-1" />
          </div>

          {/* Already have account */}
          <button
            type="button"
            className="btn btn-outline-purple w-100"
            onClick={() => navigate("/login")}
          >
            Already have an account? Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateAccount;
