import React, { useState } from "react";

const AuthForms = () => {
  const [isSignup, setIsSignup] = useState(true);
  const [isDisabled, setIsDisabled] = useState(false); // control disabled state

  const toggleForm = () => {
    setIsSignup((prev) => !prev);
  };

  return (
    <div
      style={{
        padding: "2rem",
        minHeight: "100vh",
        backgroundImage:
          "url(https://media.architecturaldigest.com/photos/66a914f1a958d12e0cc94a8e/16:9/w_1280,c_limit/DSC_5903.jpg)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Title */}
      <h1
        id="form-title"
        style={{
          textAlign: "center",
          fontWeight: 700,
          marginBottom: 20,
          fontSize: 40,
          color: "white",
          textShadow: "2px 2px 6px rgba(0,0,0,0.7)",
        }}
      >
        {isSignup ? "Create Your Account" : "Welcome Back"}
      </h1>

      {/* Description */}
      <p
        id="form-desc"
        style={{
          textAlign: "center",
          fontWeight: 500,
          marginBottom: 30,
          color: "white",
          fontSize: 18,
          textShadow: "1px 1px 4px rgba(0,0,0,0.7)",
        }}
      >
        {isSignup
          ? "Join the platform to connect with Vehicles that you need!"
          : "Log in to your account"}
      </p>

      {/* Form Container */}
      <div
        className="form-container"
        style={{
          maxWidth: 500,
          margin: "auto",
          background: "rgba(255, 255, 255, 0.95)", // semi-transparent white background
          padding: "2rem",
          borderRadius: 12,
          boxShadow: "0 6px 25px rgba(0,0,0,0.3)",
        }}
      >
        {isSignup ? (
          <form id="signup-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="name" style={labelStyle}>Full Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              style={inputStyle}
              disabled={isDisabled}
            />

            <label htmlFor="email-signup" style={labelStyle}>Email:</label>
            <input
              type="email"
              id="email-signup"
              name="email"
              required
              style={inputStyle}
              disabled={isDisabled}
            />

            <label htmlFor="role" style={labelStyle}>Role:</label>
            <select
              id="role"
              name="role"
              required
              style={inputStyle}
              disabled={isDisabled}
            >
              <option value="owner">Owner</option>
              <option value="customer">Customer</option>
            </select>

            <label htmlFor="password-signup" style={labelStyle}>Password:</label>
            <input
              type="password"
              id="password-signup"
              name="password"
              required
              style={inputStyle}
              disabled={isDisabled}
            />

            <button
              className="btn"
              type="submit"
              style={btnStyle}
              disabled={isDisabled}
            >
              Sign Up
            </button>
          </form>
        ) : (
          <form id="login-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="email-login" style={labelStyle}>Email:</label>
            <input
              type="email"
              id="email-login"
              name="email"
              required
              style={inputStyle}
              disabled={isDisabled}
            />

            <label htmlFor="password-login" style={labelStyle}>Password:</label>
            <input
              type="password"
              id="password-login"
              name="password"
              required
              style={inputStyle}
              disabled={isDisabled}
            />

            <button
              className="btn"
              type="submit"
              style={btnStyle}
              disabled={isDisabled}
            >
              Log In
            </button>
          </form>
        )}

        {/* Toggle Link */}
        <div
          className="toggle-link"
          onClick={toggleForm}
          style={{
            textAlign: "center",
            marginTop: "1rem",
            cursor: "pointer",
            color: "#2a6f37",
            fontWeight: "bold",
            textDecoration: "underline",
            userSelect: "none",
          }}
        >
          {isSignup
            ? "Already have an account? Log In"
            : "Don't have an account? Sign Up"}
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: 10,
          marginTop: "auto",
          backgroundColor: "rgba(0,0,0,0.6)",
          color: "white",
          fontFamily: "Arial, sans-serif",
          fontSize: 14,
        }}
      >
        <p>&copy; 2025 Vehicle Rental. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

/* Styles */
const inputStyle = {
  width: "100%",
  padding: "0.6rem",
  marginTop: "0.3rem",
  marginBottom: "1rem",
  border: "1px solid #bbb",
  borderRadius: 6,
  boxSizing: "border-box",
  fontSize: "1rem",
};

const labelStyle = {
  display: "block",
  marginBottom: "0.3rem",
  fontWeight: "600",
  color: "#333",
};

const btnStyle = {
  width: "100%",
  padding: "0.8rem",
  backgroundColor: "#2a6f37",
  color: "white",
  border: "none",
  borderRadius: 6,
  fontSize: "1rem",
  cursor: "pointer",
  transition: "background 0.3s ease",
};

export default AuthForms;