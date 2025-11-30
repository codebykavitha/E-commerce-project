import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ add useNavigate

function Signup() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // ✅ navigation hook

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    if (!/^\d{10}$/.test(phone)) {
      setError("Phone number must be 10 digits.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/auth/send-otp", { phone });
      alert(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(otp)) {
      setError("OTP must be 6 digits.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/verify-otp", { phone, otp });
      const response = await axios.post("http://localhost:5000/api/auth/signup", {
        name: fullName,
        phone,
        email,
        password,
      });

      alert(response.data.message);

      // ✅ Redirect to Landing Page
      navigate("/");

    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left"></div>
      <div className="login-right">
        <div className="auth-card">
          <h2 className="auth-title">Welcome to V Cart</h2>
          <h3 className="auth-subtitle">Create your account</h3>

          <form onSubmit={handleSignup} className="auth-form">
            <input type="text" placeholder="Full Name"
              value={fullName} onChange={(e) => setFullName(e.target.value)} required />

            <input type="tel" placeholder="Phone Number"
              value={phone} onChange={(e) => setPhone(e.target.value)}
              maxLength={10} required />

            <button type="button" onClick={handleSendOtp}>Send OTP</button>

            <input type="email" placeholder="Email"
              value={email} onChange={(e) => setEmail(e.target.value)} required />

            <input type="password" placeholder="Password"
              value={password} onChange={(e) => setPassword(e.target.value)} required />

            <input type="text" placeholder="Enter OTP"
              value={otp} onChange={(e) => setOtp(e.target.value)}
              maxLength={6} required />

            {error && <div style={{ color: "red" }}>{error}</div>}

            <button type="submit" className="primary-btn">Verify & Signup</button>
          </form>

          <p className="auth-toggle">
            Already have an account?{" "}
            <Link to="/login" className="link">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
