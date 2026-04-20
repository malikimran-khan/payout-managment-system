import React, { useState } from 'react';
import axios from 'axios';
import { FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Event() {
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://attendence-backend-production-06a7.up.railway.app/api/events/add', formData);
      setMessage('✅ Event added successfully');
      setFormData({ title: '', description: '' });
    } catch (err) {
      setError('❌ Failed to add event' , err);
    }
  };

  return (
    <div className="min-h-screen bg-[#033a45] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-[#022e36] text-white p-8 rounded-2xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        <div className="flex items-center gap-3 mb-6">
          <FaCalendarAlt className="text-[#c0e640] text-3xl" />
          <h2 className="text-3xl font-bold tracking-wide text-[#c0e640]">Add New Event</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="🎯 Event Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full bg-[#04414f] text-white placeholder-gray-300 border border-[#05525f] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
          />
          <textarea
            name="description"
            placeholder="📝 Event Description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            className="w-full bg-[#04414f] text-white placeholder-gray-300 border border-[#05525f] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
          ></textarea>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-[#c0e640] text-[#033a45] py-2 rounded-lg font-semibold hover:brightness-110 transition"
          >
            📌 Add Event
          </motion.button>
        </form>

        {message && <p className="mt-4 text-[#c0e640] text-sm">{message}</p>}
        {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}
      </motion.div>
    </div>
  );
}
