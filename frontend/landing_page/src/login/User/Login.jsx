import axios from "axios";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [identifier, setIdentifier] = useState(""); 
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isEmail = /\S+@\S+\.\S+/.test(identifier);
    const isPhone = /^\d{10}$/.test(identifier);

    if (!isEmail && !isPhone) {
      setError("Please enter a valid email or 10-digit phone number.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/auth/signin", {
        identifier,
        password,
      });

      // ✅ Save token and login status
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("auth", "true");

      alert("Login successful 🎉");
      navigate("/"); // ✅ go to homepage
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="left-content"></div>
      </div>

      <div className="login-right">
        <div className="auth-card">
          <h2 className="auth-title">Welcome to V Cart</h2>
          <h1 className="auth-subtitle">Sign in to continue</h1>
          <form onSubmit={handleSubmit} className="auth-form">
            <input
              type="text"
              placeholder="Email or Phone"
              value={identifier}
              onChange={(e) => { setIdentifier(e.target.value); setError(""); }}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <div style={{ color: "red", fontSize: "0.9em" }}>{error}</div>}
            
            <button type="submit">Sign In</button>
          </form>

          <p className="auth-toggle">
            Don’t have an account?{" "}
            <Link to="/signup" className="link">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
