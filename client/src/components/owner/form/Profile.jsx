import React, { useEffect, useState } from 'react';
import { FaUserShield } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Profile() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchProfile = async () => {
    try {
      const res = await fetch('https://attendence-backend-production-06a7.up.railway.app/api/owner/profile', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('owner-token')}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setFormData({ email: data.email, password: '' });
      } else {
        setMessage(data.message || '❌ Failed to load profile');
      }
    } catch (err) {
      setMessage('❌ Server error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('https://attendence-backend-production-06a7.up.railway.app/api/owner/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('owner-token')}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('✅ Profile updated successfully');
        setFormData({ ...formData, password: '' }); // clear password field
      } else {
        setMessage(data.message || '❌ Update failed');
      }
    } catch (err) {
      setMessage('❌ Server error');
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#033a45] text-white">
        <p className="text-lg">Loading profile...</p>
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#033a45] px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-[#022e36] text-white p-8 rounded-xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        <div className="flex items-center gap-3 mb-6 justify-center">
          <FaUserShield className="text-[#c0e640] text-3xl bg-white p-1 rounded-full" />
          <h2 className="text-2xl font-bold tracking-wide text-[#c0e640]">
            Admin Profile
          </h2>
        </div>

        {message && (
          <p
            className={`text-center mb-4 text-sm font-semibold ${
              message.startsWith('✅') ? 'text-[#c0e640]' : 'text-red-400'
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white text-black placeholder-gray-400 border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              New Password (optional)
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white text-black placeholder-gray-500 border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
              placeholder="••••••••"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-[#c0e640] text-[#033a45] py-2 rounded-lg font-semibold hover:brightness-110 transition"
          >
            Update Profile
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
