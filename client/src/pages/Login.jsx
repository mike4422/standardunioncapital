// client/src/pages/Login.jsx
import React, { useState } from 'react';
import { Eye, EyeOff, ArrowLeft, ShieldCheck, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [loginMethod, setLoginMethod] = useState('email');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    emailOrAccount: '',
    password: '',
    remember: false,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailOrAccount: formData.emailOrAccount,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid credentials');
      }

      // Success → redirect to 2FA page
      navigate('/two-factor-verification', {
        state: {
          userId: data.userId,
          email: data.email,
        },
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light py-12 flex items-center">
      <div className="max-w-4xl mx-auto px-4 w-full">
        <a href="/" className="inline-flex items-center gap-2 text-dark/70 hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to homepage
        </a>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side */}
          <div className="hidden md:flex flex-col justify-center">
            <div className="max-w-sm">
              <div className="text-primary text-6xl font-bold mb-4">Standard Union Capital</div>
              <h1 className="text-4xl font-semibold text-dark leading-tight">
                Welcome back to secure banking
              </h1>
              <p className="mt-4 text-dark/70 text-lg">
                Sign in to manage your accounts, send money instantly, and grow your wealth.
              </p>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-dark">Sign in</h2>
              <p className="text-dark/70 mt-2">Access your Standard Union Capital account</p>
            </div>

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}

            {/* Email / Account Toggle */}
            <div className="flex bg-gray-100 rounded-3xl p-1 mb-8">
              <button
                onClick={() => setLoginMethod('email')}
                className={`flex-1 py-3 rounded-3xl font-medium transition-all ${
                  loginMethod === 'email' ? 'bg-white shadow text-primary' : 'text-dark/70'
                }`}
              >
                Email
              </button>
              <button
                onClick={() => setLoginMethod('account')}
                className={`flex-1 py-3 rounded-3xl font-medium transition-all ${
                  loginMethod === 'account' ? 'bg-white shadow text-primary' : 'text-dark/70'
                }`}
              >
                Account Number
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="label">
                  {loginMethod === 'email' ? 'Email Address' : 'Account Number'}
                </label>
                <input
                  type={loginMethod === 'email' ? 'email' : 'text'}
                  name="emailOrAccount"
                  value={formData.emailOrAccount}
                  onChange={handleChange}
                  required
                  className="input"
                  placeholder={loginMethod === 'email' ? 'you@email.com' : '1234567890'}
                />
              </div>

              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="input pr-12"
                    placeholder="••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark/40 hover:text-dark transition"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="w-4 h-4 accent-primary"
                  />
                  <span className="text-dark/70">Remember me</span>
                </label>
                <a href="#" className="text-primary font-medium hover:underline">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-lg font-semibold flex items-center justify-center gap-2"
              >
                {loading ? "Signing in..." : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    Sign In Securely
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-dark/70">
                Don’t have an account?{' '}
                <a href="/signup" className="text-primary font-medium hover:underline">
                  Open an account now
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}