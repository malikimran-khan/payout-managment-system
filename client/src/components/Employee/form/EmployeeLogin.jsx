import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import SEO from '../../SEO';

export default function EmployeeLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(
        'https://attendence-backend-production-06a7.up.railway.app/api/employee/login',
        formData
      );

      if (res.status === 200) {
        const { token, id } = res.data;
        localStorage.setItem('employee-token', token);
        localStorage.setItem('employee-id', id);
        setMessage('✅ Login successful!');
        setTimeout(() => navigate('/home'), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || '❌ Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] px-4">
      <SEO
        title="Employee Login | BroshTech Attendance System"
        description="Login to your BroshTech employee account to mark attendance, view announcements, and access your portal. BroshTech attendance system for modern workplaces."
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-lg text-white hover:-translate-y-1 transition-all duration-300"
      >
        <h2 className="text-2xl font-bold text-center mb-6 relative pb-2">
          👨‍💼 Employee Login
          <span className="absolute bottom-0 left-1/2 w-20 h-[3px] bg-gradient-to-r from-transparent via-[#c0e640] to-transparent rounded-full -translate-x-1/2" />
        </h2>

        {message && <p className="text-green-400 text-center mb-2 text-sm">{message}</p>}
        {error && <p className="text-red-400 text-center mb-2 text-sm">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4 flex flex-col items-center">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-4/5 px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#c0e640] transition"
          />

          {/* Password Field with Eye Toggle */}
          <div className="relative w-4/5">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 placeholder-white/70 pr-10 focus:outline-none focus:ring-2 focus:ring-[#c0e640] transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white text-lg focus:outline-none"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <motion.button
            whileHover={!loading ? { scale: 1.05 } : {}}
            whileTap={!loading ? { scale: 0.97 } : {}}
            type="submit"
            disabled={loading}
            className={`w-3/5 py-2 rounded-full font-semibold shadow-md cursor-pointer transition ${
              loading
                ? 'bg-gray-400 text-gray-800 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#c0e640] to-lime-400 text-[#0f172a] hover:shadow-lg'
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-4 w-4 text-[#0f172a]"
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
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                  ></path>
                </svg>
                Loading...
              </div>
            ) : (
              'Login'
            )}
          </motion.button>
        </form>

        <p className="text-center mt-6 text-sm text-white/60">
          Don&apos;t have an account?{' '}
          <Link
            to="/employee-signup"
            className="text-[#c0e640] hover:underline hover:text-lime-300 transition"
          >
            Signup here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
