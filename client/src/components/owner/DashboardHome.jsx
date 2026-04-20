import React from 'react';
import { FaBullhorn, FaCalendarAlt, FaUsers, FaMoneyCheckAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function DashboardHome() {
  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto bg-gray-900 p-10 rounded-xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-400">
          🕒 Attendance System Dashboard
        </h2>

        <p className="text-gray-300 mb-6 text-center text-lg">
          Welcome to your Admin Panel! This system allows you to manage employee attendance, events, announcements, and calculate accurate salary data.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-blue-500/40 transition"
          >
            <div className="flex items-center gap-4 mb-3">
              <FaBullhorn className="text-yellow-400 text-2xl" />
              <h3 className="text-xl font-semibold text-white">Announcements</h3>
            </div>
            <p className="text-gray-400">
              Instantly post updates, alerts, or important messages for all employees through the announcement panel.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-blue-500/40 transition"
          >
            <div className="flex items-center gap-4 mb-3">
              <FaCalendarAlt className="text-green-400 text-2xl" />
              <h3 className="text-xl font-semibold text-white">Events</h3>
            </div>
            <p className="text-gray-400">
              Create and manage internal events like meetings, workshops, or training sessions for your team.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-blue-500/40 transition"
          >
            <div className="flex items-center gap-4 mb-3">
              <FaUsers className="text-blue-400 text-2xl" />
              <h3 className="text-xl font-semibold text-white">Attendance</h3>
            </div>
            <p className="text-gray-400">
              Track when employees clock in and calculate their working hours with smart date-time logic.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-blue-500/40 transition"
          >
            <div className="flex items-center gap-4 mb-3">
              <FaMoneyCheckAlt className="text-pink-400 text-2xl" />
              <h3 className="text-xl font-semibold text-white">Salary</h3>
            </div>
            <p className="text-gray-400">
              Automatically compute monthly salaries based on attendance, hourly rates, and working hours.
            </p>
          </motion.div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-10">
          Built with 💙 by BroshTech Pvt Ltd © 2025
        </p>
      </motion.div>
    </div>
  );
}
