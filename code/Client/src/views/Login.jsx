import React from 'react';
import '../layouts/Login.css';

const Login = () => {
  const handleLogin = (e) => {
    e.preventDefault();
    // Add login logic here

  };
  
  return (
    <div className="login-container">
      <div className="login-form-area">
        <h2 className="login-title">Login</h2>
        <p className="login-subtitle">Login to your account.</p>

        <form className="login-form">
          <div className="form-group">
            <label htmlFor="email">E-mail Address</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>

          <div className="form-actions">
            <div className="remember-me">
              <input type="checkbox" id="remember" name="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#" className="reset-password-link">
              Reset Password?
            </a>
          </div>

          <button type="submit" className="sign-in-button" onClick={handleLogin}>
            Sign In
          </button>
        </form>

        <p className="signup-text">
          Don't have an account yet?{' '}
          {/* Remember to add the sign up link */}
          <a href="/register">
            Register now.
          </a>
        </p>
      </div>

      <div className="login-visual-area">
        <div className="overlay-content">
          <p className="overlay-text">
            Manage all <span className="highlight">HR Operations</span> from the comfort of your home.
          </p>
          <div className="dots-container">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;