// client/src/pages/AccountVerification.jsx
import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, ArrowLeft, CheckCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function AccountVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isVerified, setIsVerified] = useState(false);   // New state for success screen
  const inputs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "your email";
  const userId = location.state?.userId;

  // Countdown timer for resend
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== '' && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    if (pastedData.length === 6) {
      setOtp(pastedData);
      inputs.current[5].focus();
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

      // Show modern success screen
      setIsVerified(true);

      // Auto redirect to login after 2.5 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2500);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setTimer(60);
    setCanResend(false);
    setError('');
    alert("✅ New verification code has been sent to your email");
  };

  // Success Screen
  if (isVerified) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <div className="mx-auto w-24 h-24 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mb-8">
            <CheckCircle className="w-16 h-16" />
          </div>
          <h1 className="text-4xl font-bold text-dark">Account Verified!</h1>
          <p className="mt-4 text-dark/70 text-lg">
            Your account has been successfully verified.<br />
            You can now log in securely.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="btn-primary mt-10 px-10 py-4 text-lg"
          >
            Continue to Login
          </button>
        </div>
      </div>
    );
  }

  // Normal Verification Screen
  return (
    <div className="min-h-screen bg-light flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <button
          onClick={() => navigate('/signup')}
          className="flex items-center gap-2 text-dark/70 hover:text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-3xl flex items-center justify-center">
              <ShieldCheck className="w-9 h-9" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center text-dark">Verify your account</h1>
          <p className="text-center text-dark/70 mt-3">
            We sent a 6-digit code to<br />
            <span className="font-medium text-primary">{email}</span>
          </p>

          {error && <p className="text-red-500 text-center mt-4">{error}</p>}

          {/* OTP Inputs */}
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
                onPaste={handlePaste}
                className="w-12 h-14 text-center text-3xl font-semibold border border-gray-300 rounded-2xl focus:border-primary focus:outline-none transition-all"
              />
            ))}
          </div>

          {/* Verify Button */}
          <button
            onClick={handleVerify}
            disabled={loading}
            className="btn-primary w-full mt-10 py-4 text-lg font-semibold flex items-center justify-center gap-2"
          >
            {loading ? "Verifying..." : "Verify Account"}
          </button>

          {/* Resend Code */}
          <div className="text-center mt-8 text-sm">
            <p className="text-dark/60">
              Didn’t receive the code?{' '}
              {canResend ? (
                <button onClick={handleResend} className="text-primary font-medium hover:underline">
                  Resend code
                </button>
              ) : (
                <span className="text-dark/40">Resend in {timer}s</span>
              )}
            </p>
          </div>

          <p className="text-center text-xs text-dark/50 mt-10">
            By verifying your account, you agree to our{' '}
            <a href="/terms" className="text-primary underline">Terms & Conditions</a>
          </p>
        </div>
      </div>
    </div>
  );
}