import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBullhorn } from 'react-icons/fa';

export default function Announcement() {
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

 const handleSubmit = async () => {
  if (!description.trim()) {
    setMessage('❌ Please enter an announcement');
    return;
  }

  try {
    const res = await fetch('https://attendence-backend-production-06a7.up.railway.app/api/announcements/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ description }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage('✅ Announcement posted successfully!');
      setDescription('');
    } else {
      setMessage(`❌ ${data.message || 'Failed to post announcement'}`);
    }
  } catch (error) {
    console.error(error);
    setMessage('❌ Error while posting announcement');
  }
};


  return (
    <div className="min-h-screen bg-[#033a45] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-[#022e37] text-white p-8 rounded-2xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        <div className="flex items-center gap-3 mb-6">
          <FaBullhorn className="text-[#c0e640] text-3xl bg-white p-1 rounded-full" />
          <h2 className="text-3xl font-bold tracking-wide text-[#c0e640]">Post Announcement</h2>
        </div>

        <textarea
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            setMessage('');
          }}
          rows="5"
          placeholder="📢 Type your announcement here..."
          className="w-full bg-[#04414f] text-white placeholder-gray-300 border border-[#c0e640] rounded-lg p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-[#c0e640] transition"
          style={{ fontSize: '1rem', fontFamily: 'inherit' }}
        ></textarea>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          className="bg-[#c0e640] hover:bg-lime-400 text-[#033a45] px-6 py-2 rounded-lg font-semibold transition"
        >
          🚀 Post Announcement
        </motion.button>

        {message && (
          <p
            className={`mt-4 text-sm ${
              message.startsWith('✅') ? 'text-[#c0e640]' : 'text-red-400'
            }`}
          >
            {message}
          </p>
        )}
      </motion.div>
    </div>
  );
}
