// src/pages/DashBoard.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardSideBar from './DashboardSideBar';
import Announcement from './Announcement';
import Attendence from './Attendence';
import Event from './Event';
import Employee from './Employee';
import AccountVerification from './AccountVerification';
import Salary from './Salary';
import Profile from './form/Profile';
import DashboardHome from './DashboardHome';
import SEO from '../SEO';

export default function DashBoard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <SEO title="Owner Dashboard | BroshTech Attendance System" description="BroshTech owner dashboard for managing employees, attendance, announcements, events, and analytics. BroshTech attendance system for business owners." />
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <DashboardSideBar />
      </div>

      {/* Main content area */}
      <div className="flex-1 ">
        <Routes>
          <Route path="announcements" element={<Announcement />} />
          <Route path="events" element={<Event />} />
          <Route path="attendance" element={<Attendence />} />
          <Route path='employee' element={<Employee/>}></Route>
          <Route path='/verify' element={<AccountVerification/>}></Route>
          <Route path='/salary' element={<Salary/>}></Route>
          <Route path='/profile' element={<Profile/>}></Route>
          <Route path="*" element={<DashboardHome/>} />
        </Routes>
      </div>
    </div>
  );
}
