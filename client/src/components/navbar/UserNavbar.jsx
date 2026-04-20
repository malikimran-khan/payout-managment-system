import React, { useState, useEffect } from 'react';
import {
  FaHome,
  FaUserCircle,
  FaCalendarAlt,
  FaBullhorn,
  FaFingerprint,
  FaTimes,
  FaBars,
} from 'react-icons/fa';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function UserNavbar() {
  const [showDrawer, setShowDrawer] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const toggleDrawer = () => setShowDrawer(!showDrawer);
  const toggleMenu = () => setShowMenu(!showMenu);

  const logout = () => {
    localStorage.removeItem('employee-token');
    localStorage.removeItem('employee-id');
    navigate('/employee-login');
  };

  const checkAndNavigateAttendance = async () => {
    try {
      const res = await axios.get('https://attendence-backend-production-06a7.up.railway.app/api/attendance/ping');
      if (res.status === 200) {
        navigate('/attendance');
      }
    } catch (err) {
      alert(err?.response?.data?.message || '❌ Unknown error occurred');
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const id = localStorage.getItem('employee-id');
        const token = localStorage.getItem('employee-token');
        if (id && token) {
          const res = await axios.get(`https://attendence-backend-production-06a7.up.railway.app/api/employee/profile/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(res.data);
        }
        setIsLoading(false);
      } catch (err) {
        console.error('Error fetching user profile', err);
        setIsLoading(false);
      }
    };
    fetchUser();
  }, []);

  const navItems = [
    { to: '/home', label: 'Home', icon: FaHome },
    { to: '/announcements', label: 'Announcements', icon: FaBullhorn },
    { to: '/event', label: 'Events', icon: FaCalendarAlt },
    { to: null, label: 'Attendance', icon: FaFingerprint, action: checkAndNavigateAttendance },
  ];

  return (
    <>
      <nav className="bg-[#033a45] text-white shadow-xl sticky top-0 z-50 py-3 rounded-b-[15px]">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full">
            {/* Top Row: Brand + Toggle */}
            <div className="flex justify-between items-center w-full md:w-auto">
              <div className="text-xl font-bold">BroshTech</div>
              <button className="md:hidden text-2xl" onClick={toggleMenu}>
                {showMenu ? <FaTimes /> : <FaBars />}
              </button>
            </div>

            {/* Center Nav Links */}
            <div
              className={`${
                showMenu ? 'block' : 'hidden'
              } md:flex md:items-center md:gap-6 text-sm font-medium mt-4 md:mt-0`}
            >
              {navItems.map(({ to, label, icon: Icon, action }) =>
                to ? (
                  <NavLink
                    key={label}
                    to={to}
                    onClick={() => setShowMenu(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                        isActive ? 'bg-white/10' : 'hover:bg-white/5'
                      }`
                    }
                  >
                    <Icon className="text-[#c0e640]" />
                    <span>{label}</span>
                  </NavLink>
                ) : (
                  <button
                    key={label}
                    onClick={() => {
                      action();
                      setShowMenu(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5 transition"
                  >
                    <Icon className="text-[#c0e640]" />
                    <span>{label}</span>
                  </button>
                )
              )}
            </div>

            {/* Right: Profile */}
            <div className="hidden md:block">
              <button
                onClick={toggleDrawer}
                className="flex items-center space-x-2 p-2 rounded-full hover:bg-[#c0e640] hover:text-[#033a45] hover:bg-opacity-10 transition"
              >
                {user ? (
                  <div className="flex items-center">
                    <div className="bg-[#c0e640] border-2 border-dashed rounded-full w-10 h-10 flex items-center justify-center mr-2">
                      <span className="font-bold text-[#033a45]">
                        {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                      </span>
                    </div>
                    <span className="hidden md:block font-medium">{user.firstName}</span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <FaUserCircle className="text-2xl text-[#c0e640]" />
                    <span className="hidden md:block ml-2">profile</span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 w-full sm:w-96 h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
          showDrawer ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#c0e640] flex items-center">
              <span className="bg-[#033a45]/10 p-2 rounded-lg mr-3">👤</span>
              Employee Profile
            </h2>
            <button onClick={toggleDrawer} className="text-xl text-gray-500 hover:text-[#033a45]">
              <FaTimes />
            </button>
          </div>

          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#033a45]"></div>
            </div>
          ) : user ? (
            <>
              <div className="bg-gradient-to-br from-[#c0e640]/5 to-[#c0e640]/10 p-6 rounded-xl border border-[#033a45]/10 mb-6">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-[#c0e640] text-white rounded-full flex items-center justify-center text-2xl font-bold mr-4">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#033a45]">
                      {user.firstName} {user.lastName}
                    </h3>
                    <p className="text-[#033a45]/70">{user.position || 'Employee'}</p>
                  </div>
                </div>

                {[{ label: 'Email', value: user.email }, { label: 'Department', value: user.department }, { label: 'Employee ID', value: user.employeeId }]
                  .filter(item => item.value)
                  .map(({ label, value }) => (
                    <div key={label} className="bg-white/50 p-3 rounded-lg mb-2">
                      <p className="text-sm text-[#033a45]/60">{label}</p>
                      <p className="font-medium text-[#033a45]">{value}</p>
                    </div>
                  ))}
              </div>

              <button
                onClick={logout}
                className="w-full py-3 bg-gradient-to-r from-[#c0e640] to-lime-400 text-[#033a45] font-semibold rounded-lg hover:from-[#033a45]/90 hover:to-[#033a45] transition shadow-md hover:shadow-lg flex items-center justify-center"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="bg-[#033a45]/10 border-2 border-dashed border-[#033a45]/30 rounded-full w-16 h-16 mb-4 flex items-center justify-center">
                <FaUserCircle className="w-8 h-8 text-[#033a45]/50" />
              </div>
              <p className="text-[#033a45]/60 mb-4 text-center text-sm">
                No profile information available
              </p>
              <button
                onClick={logout}
                className="px-6 py-2 bg-gradient-to-r from-[#033a45] to-[#033a45]/90 text-white rounded-lg hover:from-[#033a45]/90 hover:to-[#033a45] transition shadow-md flex items-center"
              >
                Login Again
              </button>
            </div>
          )}

          <div className="pt-6 border-t border-[#033a45]/10 mt-auto text-center text-[#033a45]/60 text-sm">
            <span className="bg-[#c0e640]/10 text-[#c0e640] px-2 py-1 rounded text-xs mr-2">
              v1.2 BroshTech Employee Portal
            </span>
          </div>
        </div>
      </div>

      {/* Drawer backdrop */}
      {showDrawer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={toggleDrawer}></div>
      )}
    </>
  );
}
