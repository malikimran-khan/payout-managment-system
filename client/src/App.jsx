import React from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import EmployeeLogin from './components/Employee/form/EmployeeLogin';
import EmployeeSignup from './components/Employee/form/EmployeeSignup';
import MarkAttendance from './components/Employee/data/attendence/MarkAttendence';
import ShowData from './components/Employee/data/attendence/ShowData';
import DashBoard from './components/owner/DashBoard';
import ShowAnnouncement from './components/Employee/data/announcment/ShowAnnoucement';
import ShowEvent from './components/Employee/data/event/ShowEvent';
import UserNavbar from './components/navbar/UserNavbar';
import EmplyeeHome from './components/Employee/data/home/EmplyeeHome';
import OwnerLogin from './components/owner/form/OwnerLogin';
import EmployeeOwner from './components/EmployeeOwner';
import {  HelmetProvider } from 'react-helmet-async';
import EmployeeOtp from './components/Employee/form/EmployeeOtp';

function AppRoutes() {
  const location = useLocation();

  // List of routes where navbar should be hidden
  const hideNavbarPaths = ['/', '/employee-signup' , '/employee-login' ,'/owner-login' ];
  const shouldHideNavbar =
    hideNavbarPaths.includes(location.pathname) || location.pathname.startsWith('/dashboard');

  return (
    <>
      {!shouldHideNavbar && <UserNavbar />}
      <Routes>
       <Route path="/" element={<EmployeeOwner/>} />
       <Route path="/employee-login" element={<EmployeeLogin />} />
       <Route path='/owner-login' element={<OwnerLogin/>}></Route>
        <Route path="/attendance" element={<MarkAttendance />} />
        <Route path="/show-data" element={<ShowData />} />
        <Route path="/home" element={<EmplyeeHome/>}></Route>
        <Route path="/employee-otp" element={<EmployeeOtp/>} />
        <Route path="/employee-signup" element={<EmployeeSignup />} />
        <Route path="/announcements" element={<ShowAnnouncement />} />
        <Route path="/event" element={<ShowEvent />} />
        <Route path="/dashboard/*" element={<DashBoard />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
      <HelmetProvider>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
    </HelmetProvider>
  );
}
