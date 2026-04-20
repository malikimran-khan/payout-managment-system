import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaUserTie, FaUsers } from 'react-icons/fa';
import { motion } from 'framer-motion';
import SEO from './SEO';

const MotionNavLink = motion(NavLink);

export default function EmployeeOwner() {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] flex items-center justify-center p-4">
      <SEO title="Home Page" description="This is home page"/>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-4xl p-10 bg-white/5 border border-white/10 backdrop-blur-md text-white rounded-3xl shadow-xl hover:shadow-2xl transition-all"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-center mb-6 text-white drop-shadow-md">
          Welcome to <span className="text-[#c0e640]">BroshTech</span> Software House
        </h1>

        <p className="text-white/90 text-lg sm:text-xl leading-relaxed text-center mb-4">
          <strong>BroshTech Software House</strong> is your partner in digital transformation. We engineer modern
          web and mobile applications, AI-driven solutions, cloud infrastructure, and enterprise systems with precision,
          creativity, and a passion for performance.
        </p>

        <p className="text-white/80 text-md text-center mb-6">
          Whether you're an employee or an owner, BroshTech ensures you have the tools and access needed to thrive. 
          Owners can manage HR, analytics, and system settings, while employees can track their tasks, attendance, 
          and growth in a secure and user-friendly environment.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-6">
          <MotionNavLink
            to="/employee-login"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#c0e640] to-lime-400 text-[#0f172a] font-semibold shadow-lg hover:shadow-2xl transition"
          >
            <FaUsers className="text-xl" />
            Employee Login
          </MotionNavLink>

          <MotionNavLink
            to="/owner-login"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#1dd1a1] to-emerald-400 text-[#0f172a] font-semibold shadow-lg hover:shadow-2xl transition"
          >
            <FaUserTie className="text-xl" />
            Owner Login
          </MotionNavLink>
        </div>

        <p className="mt-10 text-center text-sm text-white/60">
          © 2025 BroshTech Pvt Ltd. Empowering Innovation, One Line of Code at a Time.
        </p>
      </motion.div>
    </div>
  );
}
