import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./loginForm.css";
import { FaUser, FaLock } from "react-icons/fa";
import axios from "axios";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("http://localhost:5000/login", { username, password });
      navigate('/home');
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to connect to the server");
    }
  };

  return (
    <div className="login-page">
      <div className="wrapper">
        <form onSubmit={handleSubmit}>
        <h1>Login</h1>

        <div className="input box">
          <input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <FaUser className="icon" />
        </div>

        <div className="input box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <FaLock className="icon" />
        </div>

        <div className="remember-forgot">
          <label className="robot-check">
            <input type="checkbox" /> If you are not a robot, check this box
          </label>
          <label className="robot-check">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            /> Show password
          </label>
        </div>
        <div className="forgot-center">
          <a href="#"> ? Forgot Password </a>
        </div>

        <button type="submit">Login</button>
        {error && <p className="login-error">{error}</p>}

        <div className="register-link">
          <p>
            Don't have an account? <a href="#">Register</a>
          </p>
        </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;