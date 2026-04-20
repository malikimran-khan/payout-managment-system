import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaBullhorn,
  FaCalendarAlt,
  FaUserClock,
  FaUsers,
  FaCheckCircle,
  FaMoneyCheckAlt,
  FaUserShield,
} from 'react-icons/fa';

export default function DashboardSideBar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'flex items-center gap-3 px-4 py-2 bg-[#c0e640] text-[#033a45] font-semibold rounded mb-2'
      : 'flex items-center gap-3 px-4 py-2 text-white hover:bg-[#c0e640] hover:text-[#033a45] rounded mb-2 transition-all duration-200';

  const iconClass = 'p-1 rounded bg-[#c0e640] text-[#033a45] text-lg';

  return (
    <div className="w-64 min-h-screen bg-[#042025] p-4 text-white">
      <h2 className="text-2xl font-bold mb-6 text-center text-[#c0e640]">BroshTech</h2>

      <NavLink to="/dashboard/announcements" className={linkClass}>
        <span className={iconClass}><FaBullhorn /></span> Announcements
      </NavLink>

      <NavLink to="/dashboard/events" className={linkClass}>
        <span className={iconClass}><FaCalendarAlt /></span> Events
      </NavLink>

      <NavLink to="/dashboard/attendance" className={linkClass}>
        <span className={iconClass}><FaUserClock /></span> Attendance
      </NavLink>

      <NavLink to="/dashboard/employee" className={linkClass}>
        <span className={iconClass}><FaUsers /></span> Employees
      </NavLink>

      <NavLink to="/dashboard/verify" className={linkClass}>
        <span className={iconClass}><FaCheckCircle /></span> Verify Accounts
      </NavLink>

      <NavLink to="/dashboard/salary" className={linkClass}>
        <span className={iconClass}><FaMoneyCheckAlt /></span> Salary
      </NavLink>

      <NavLink to="/dashboard/profile" className={linkClass}>
        <span className={iconClass}><FaUserShield /></span> Profile
      </NavLink>
    </div>
  );
}
