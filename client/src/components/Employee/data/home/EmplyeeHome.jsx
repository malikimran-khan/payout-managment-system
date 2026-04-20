import React from "react";
import {
  FaBullhorn,
  FaCalendarAlt,
  FaFingerprint,
  FaChartLine,
  FaUsers,
  FaShieldAlt,
  FaMobileAlt,
  FaCloud,
} from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Footer from "../../../footer/UserFooter";
import axios from "axios";
import SEO from '../../../SEO';
export default function LandingPage() {
  const navigate = useNavigate();
  const checkAndNavigateAttendance = async () => {
    try {
      const res = await axios.get(
        "https://attendence-backend-production-06a7.up.railway.app/api/attendance/ping"
      );
      if (res.status === 200) {
        navigate("/attendance");
      }
    } catch (err) {
      const errorMessage =
        err?.response?.data?.message || "❌ Unknown error occurred";
      alert(errorMessage);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <SEO title="Employee Portal | BroshTech Attendance System" description="Access your BroshTech employee portal for attendance, announcements, events, and more. BroshTech attendance system for modern workplaces." />
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#033a45] to-[#033a45] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                Empowering <span className="text-[#c0e640]">BroshTech</span>{" "}
                Employees
              </h1>
              <p className="text-xl text-[#c0e640] mb-8 max-w-2xl">
                Streamlined tools for announcements, events, and attendance
                management. Our employee portal enhances productivity and
                connectivity across your organization.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-[#c0e640] hover:bg-[#c0e640]/90 text-[#033a45] font-bold py-3 px-8 rounded-lg transition-all shadow-lg transform hover:-translate-y-1">
                  <NavLink to="/event">BroshTech Events</NavLink>
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-lg transition-all backdrop-blur-sm">
                  <NavLink to="/announcements">BroshTech Announcements</NavLink>
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-[#c0e640] rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#033a45] rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden shadow-2xl">
                <div className="p-1 bg-gradient-to-r from-[#c0e640] to-[#c0e640]"></div>
                <div className="p-6">
                  <div className="flex justify-between mb-6">
                    <div className="flex items-center">
                      <div className="bg-[#c0e640] text-[#033a45] p-2 rounded-lg mr-3">
                        <FaUsers />
                      </div>
                      <h3 className="font-bold">Employee Portal</h3>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center p-3 bg-white/5 rounded-lg">
                      <FaBullhorn className="text-[#c0e640] mr-3" />
                      <div>
                        <a href="/announcements">
                          <h4 className="font-medium">Announcements</h4>
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center p-3 bg-white/5 rounded-lg">
                      <FaCalendarAlt className="text-[#c0e640] mr-3" />
                      <div>
                        <a href="/event">
                          <h4 className="font-medium">Events</h4>
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center p-3 bg-white/5 rounded-lg">
                      <FaFingerprint className="text-[#c0e640] mr-3" />
                      <div
                        onClick={checkAndNavigateAttendance}
                        className="cursor-pointer  p-2 rounded transition"
                      >
                        <h4 className="font-medium">Attendance</h4>
                        <p className="text-sm text-[#c0e640]">
                          Mark your attendance
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <div className="flex justify-between text-sm">
                      {/* <button className="text-[#c0e640] hover:text-[#033a45]">
                        View profile →
                      </button> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-[#033a45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Streamlined{" "}
              <span className="text-[#c0e640]">Employee Experience</span>
            </h2>
            <p className="text-xl text-[#c0e640]/90 max-w-3xl mx-auto">
              Our comprehensive portal brings all essential tools together in
              one place
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Announcements */}
            <div className="bg-[#033a45]/80 rounded-2xl shadow-lg p-8 border border-[#c0e640]/40 hover:shadow-xl transition-all">
              <div className="bg-[#c0e640]/20 text-[#c0e640] w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <FaBullhorn className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Announcements
              </h3>
              <p className="text-[#c0e640]/90 mb-4">
                Stay updated with the latest company news and important updates
                in real-time.
              </p>
              <ul className="space-y-2 mb-6 text-[#c0e640]/90">
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Real-time
                  notifications
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Priority
                  tagging system
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Searchable
                  archives
                </li>
              </ul>
              <Link
                to="/announcements"
                className="text-[#c0e640] font-medium hover:underline flex items-center"
              >
                Explore Announcements <FaArrowRight className="ml-2 text-sm" />
              </Link>
            </div>

            {/* Events */}
            <div className="bg-[#033a45]/80 rounded-2xl shadow-lg p-8 border border-[#c0e640]/40 hover:shadow-xl transition-all">
              <div className="bg-[#c0e640]/20 text-[#c0e640] w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <FaCalendarAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Events</h3>
              <p className="text-[#c0e640]/90 mb-4">
                Discover company events, workshops, and meetings. RSVP and add
                to your calendar.
              </p>
              <ul className="space-y-2 mb-6 text-[#c0e640]/90">
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Calendar
                  integration
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Automated
                  reminders
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Attendance
                  tracking
                </li>
              </ul>
              <Link
                to="/event"
                className="text-[#c0e640] font-medium hover:underline flex items-center"
              >
                Browse Events <FaArrowRight className="ml-2 text-sm" />
              </Link>
            </div>

            {/* Attendance */}
            <div className="bg-[#033a45]/80 rounded-2xl shadow-lg p-8 border border-[#c0e640]/40 hover:shadow-xl transition-all">
              <div className="bg-[#c0e640]/20 text-[#c0e640] w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <FaFingerprint className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Attendance</h3>
              <p className="text-[#c0e640]/90 mb-4">
                Modern biometric attendance system with facial recognition and
                detailed reporting.
              </p>
              <ul className="space-y-2 mb-6 text-[#c0e640]/90">
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Facial
                  recognition
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Real-time
                  tracking
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-2">✓</span> Detailed
                  analytics
                </li>
              </ul>
               <div
                        onClick={checkAndNavigateAttendance}
                        className="cursor-pointer  p-2 rounded transition"
                      >
                        <p className="text-[#c0e640] font-medium hover:underline flex items-center">
                          View Attendance System <FaArrowRight className="ml-2 text-sm" />
                        </p>
                      </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-[#033a45] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* LEFT SIDE */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                <span className="text-[#c0e640]">Secure</span> and{" "}
                <span className="text-[#c0e640]">Reliable</span> Platform
              </h2>
              <p className="text-lg text-[#c0e640]/90 mb-8">
                Our employee portal is built with enterprise-grade security and
                reliability to protect your data and ensure continuous access.
              </p>

              <div className="space-y-6">
                {/* Security */}
                <div className="flex">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mr-4 bg-[#c0e640]/20 text-[#c0e640]">
                    <FaShieldAlt className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Military-Grade Security
                    </h3>
                    <p className="text-[#c0e640]/90">
                      End-to-end encryption and multi-factor authentication to
                      protect sensitive employee data.
                    </p>
                  </div>
                </div>

                {/* Responsive */}
                <div className="flex">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mr-4 bg-[#c0e640]/20 text-[#c0e640]">
                    <FaMobileAlt className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Mobile Responsive
                    </h3>
                    <p className="text-[#c0e640]/90">
                      Access all features from any device, anywhere. Our
                      platform works seamlessly on mobile and desktop.
                    </p>
                  </div>
                </div>

                {/* Cloud */}
                <div className="flex">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mr-4 bg-[#c0e640]/20 text-[#c0e640]">
                    <FaCloud className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Cloud Powered
                    </h3>
                    <p className="text-[#c0e640]/90">
                      Scalable cloud infrastructure ensures high performance
                      even during peak usage times.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {/* Biometric Auth */}
                <div className="bg-[#033a45]/90 rounded-2xl shadow-lg p-6 border border-[#c0e640]/40">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 bg-[#c0e640]/20 text-[#c0e640]">
                    <FaFingerprint className="text-2xl" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Biometric Authentication
                  </h3>
                  <p className="text-[#c0e640]/90">
                    Secure login with facial recognition technology.
                  </p>
                </div>

                {/* Analytics */}
                <div className="bg-[#033a45]/90 rounded-2xl shadow-lg p-6 border border-[#c0e640]/40 mt-8">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 bg-[#c0e640]/20 text-[#c0e640]">
                    <FaChartLine className="text-2xl" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Real-Time Analytics
                  </h3>
                  <p className="text-[#c0e640]/90">
                    Monitor attendance and engagement metrics.
                  </p>
                </div>

                {/* Data Protection */}
                <div className="bg-[#033a45]/90 rounded-2xl shadow-lg p-6 border border-[#c0e640]/40">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 bg-[#c0e640]/20 text-[#c0e640]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Data Protection
                  </h3>
                  <p className="text-[#c0e640]/90">
                    GDPR compliant data handling practices.
                  </p>
                </div>

                {/* Live Support */}
                <div className="bg-[#033a45]/90 rounded-2xl shadow-lg p-6 border border-[#c0e640]/40 mt-8">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 bg-[#c0e640]/20 text-[#c0e640]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Live Support
                  </h3>
                  <p className="text-[#c0e640]/90">
                    24/7 assistance for all employees.
                  </p>
                </div>
              </div>

              {/* Decorations */}
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full mix-blend-multiply filter blur-xl opacity-20 bg-[#c0e640]"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full mix-blend-multiply filter blur-xl opacity-20 bg-[#c0e640]"></div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
