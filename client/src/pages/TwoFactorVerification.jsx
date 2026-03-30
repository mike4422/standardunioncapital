// client/src/pages/TwoFactorVerification.jsx
import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, ArrowLeft, CheckCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function TwoFactorVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const inputs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "your email";
  const userId = location.state?.userId;

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== '' && index < 5) inputs.current[index + 1].focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      setError("Please enter all 6 digits");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Verification failed');
      }

      console.log("✅ Token received from backend:", data.token); // Debug log

      // Save token to localStorage
      if (data.token) {
        localStorage.setItem('token', data.token);
        console.log("✅ Token saved to localStorage");
      } else {
        console.error("❌ No token received from backend");
      }

      // Show success screen
      setIsSuccess(true);

      // Small delay to ensure token is saved
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 1800);

    } catch (err) {
      console.error("Verification error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Success Screen
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <div className="mx-auto w-24 h-24 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mb-8">
            <CheckCircle className="w-16 h-16" />
          </div>
          <h1 className="text-4xl font-bold text-dark">Login Successful!</h1>
          <p className="mt-4 text-dark/70 text-lg">
            Welcome back to Standard Union Capital.
          </p>
          <button
            onClick={() => navigate('/dashboard', { replace: true })}
            className="btn-primary mt-10 px-10 py-4 text-lg"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <button
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 text-dark/70 hover:text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-3xl flex items-center justify-center">
              <ShieldCheck className="w-9 h-9" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center text-dark">Two-Factor Authentication</h1>
          <p className="text-center text-dark/70 mt-3">
            Enter the 6-digit code sent to<br />
            <span className="font-medium text-primary">{email}</span>
          </p>

          {error && <p className="text-red-500 text-center mt-4">{error}</p>}

          <div className="mt-10 flex gap-3 justify-center">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputs.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-3xl font-semibold border border-gray-300 rounded-2xl focus:border-primary focus:outline-none transition-all"
              />
            ))}
          </div>

          <button
            onClick={handleVerify}
            disabled={loading}
            className="btn-primary w-full mt-10 py-4 text-lg font-semibold flex items-center justify-center gap-2"
          >
            {loading ? "Verifying..." : "Verify & Login"}
          </button>
        </div>
      </div>
    </div>
  );
}