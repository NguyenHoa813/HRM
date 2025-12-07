import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../layouts/VerifyOTP.css';

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  
  const inputRefs = useRef([]);

  useEffect(() => {
    // if (!email) {
    //   navigate('/register');
    // }
  }, [email, navigate]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const newOtp = [...otp];
    
    for (let i = 0; i < pastedData.length; i++) {
      if (!isNaN(pastedData[i])) {
        newOtp[i] = pastedData[i];
      }
    }
    
    setOtp(newOtp);
    
    // Focus the next empty input or the last input
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex].focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');

    if (otpCode.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('YOUR_API_ENDPOINT/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          otp: otpCode
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Navigate to login page or dashboard
        navigate('/login', { state: { message: 'Account verified successfully! Please login.' } });
      } else {
        setError(data.message || 'Invalid verification code. Please try again.');
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0].focus();
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('YOUR_API_ENDPOINT/resend-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email })
      });

      if (response.ok) {
        setResendTimer(60);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0].focus();
        setError('');
        // Show success message
        alert('Verification code has been resent to your email!');
      } else {
        setError('Failed to resend code. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verify-otp-container">
      <div className="verify-otp-left">
        <div className="verify-otp-left-content">
          <h1 className="platform-title">HR Management Platform</h1>
          <div className="title-underline"></div>
          <p className="platform-description">
            Manage all employees, payrolls, and other human resource operations.
          </p>
          <div className="button-group">
            <button className="btn-primary">Learn More</button>
            <button className="btn-secondary">Our Features</button>
          </div>
        </div>
      </div>

      <div className="verify-otp-right">
        <div className="verify-otp-form-wrapper">
          <div className="back-button" onClick={() => navigate('/register')}>
            ← Back to Register
          </div>

          <h1 className="verify-otp-title">Verify Your Email</h1>
          <p className="verify-otp-subtitle">
            We've sent a 6-digit verification code to<br />
            <strong>{email}</strong>
          </p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="otp-input-group">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="otp-input"
                  disabled={loading}
                  autoFocus={index === 0}
                />
              ))}
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading || otp.join('').length !== 6}
            >
              {loading ? 'Verifying...' : 'Verify Account'}
            </button>
          </form>

          <div className="resend-section">
            {canResend ? (
              <p className="resend-text">
                Didn't receive the code?{' '}
                <button 
                  onClick={handleResend} 
                  className="resend-btn"
                  disabled={loading}
                >
                  Resend Code
                </button>
              </p>
            ) : (
              <p className="resend-timer">
                Resend code in <strong>{resendTimer}s</strong>
              </p>
            )}
          </div>

          <p className="login-link">
            Already verified? <a href="/login">Log In</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;