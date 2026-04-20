import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import SEO from '../../SEO';

export default function OwnerLogin() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setError('❌ All fields are required');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('https://attendence-backend-production-06a7.up.railway.app/api/owner/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || '❌ Login failed');
        setLoading(false);
        return;
      }

      setSuccess(data.message);
      setError('');
      localStorage.setItem('owner-token', data.token);

      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } catch (err) {
      setError('❌ Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#033a45] px-4">
      <SEO
        title="Owner Login | BroshTech Attendance System"
        description="Login as an owner to manage HR, analytics, and system settings in BroshTech attendance system. Secure access for BroshTech owners."
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-md text-white p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition-all duration-300"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-white relative pb-2">
          🔐 Owner Login
          <span className="absolute bottom-0 left-1/2 w-20 h-[3px] bg-gradient-to-r from-transparent via-[#c0e640] to-transparent rounded-full -translate-x-1/2" />
        </h2>

        {error && <p className="text-red-400 text-center mb-2 text-sm">{error}</p>}
        {success && <p className="text-green-400 text-center mb-2 text-sm">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col items-center">
          {/* Email Field */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-4/5 px-4 py-2 rounded-full bg-white/10 border border-white/20 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-[#c0e640] transition"
          />

          {/* Password Field with Toggle Icon */}
          <div className="w-4/5 relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-full bg-white/10 border border-white/20 placeholder-white/70 text-white pr-10 focus:outline-none focus:ring-2 focus:ring-[#c0e640] transition"
            />
            <span
              className="absolute top-2.5 right-4 text-white/80 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Hide Password' : 'Show Password'}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Login Button with Loading Spinner */}
          <motion.button
            whileHover={{ scale: loading ? 1 : 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-3/5 py-2 rounded-full bg-gradient-to-r from-[#c0e640] to-lime-400 text-[#033a45] font-semibold shadow-md hover:shadow-lg transition flex items-center justify-center"
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-[#033a45]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                />
              </svg>
            ) : (
              'Login'
            )}
          </motion.button>
        </form>

        <p className="text-center mt-6 text-sm text-white/60">
          © 2025 BroshTech Pvt Ltd. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
