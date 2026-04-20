// components/Footer.jsx
import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const Footer = () => {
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
    <footer style={{ backgroundColor: "#033a45" }} className="text-white pt-16 pb-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/*  Grid Section: Company Info | Quick Links | Contact  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">

          {/* Company Info Section */}
          <div className="space-y-5">
            <div className="flex items-center justify-center">
              <div className="bg-white w-10 h-10 rounded-lg flex items-center justify-center">
                <span style={{ color: "#033a45" }} className="font-bold text-xl">BT</span>
              </div>
              <h2 className="text-2xl font-bold ml-3 text-center">BroshTech</h2>
            </div>
            <p className="leading-relaxed text-left px-5" style={{ color: "#c0e640" }}>
              Innovating software solutions that transform businesses and create exceptional digital experiences.
            </p>
            <div className="flex space-x-4 justify-center">
              <a href="#" style={{ color: "#c0e640" }} className="hover:text-white transition">
                <FaGithub className="text-xl" />
              </a>
              <a href="#" style={{ color: "#c0e640" }} className="hover:text-white transition">
                <FaLinkedin className="text-xl" />
              </a>
              <a href="#" style={{ color: "#c0e640" }} className="hover:text-white transition">
                <FaTwitter className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-5 border-l-4 pl-3 text-center" style={{ borderColor: "#c0e640" }}>
              Quick Links
            </h3>
            <ul className="space-y-3 text-center">
              <li><a href="/home" style={{ color: "#c0e640" }} className="hover:text-white transition">Home</a></li>
              <li><a href="/announcements" style={{ color: "#c0e640" }} className="hover:text-white transition">Announcement</a></li>
              <li><a href="/event" style={{ color: "#c0e640" }} className="hover:text-white transition">Events</a></li>

              <li>
                  <div
                                      onClick={checkAndNavigateAttendance}
                                      
                                    >
                                      <p  style={{ color: "#c0e640" }} className="hover:text-white transition cursor-pointer">
                                        Attendance 
                                      </p>
                                    </div>
              </li>
            </ul>
          </div>

          {/* Contact Info Section */}
          <div>
            <h3 className="text-lg font-semibold mb-5 border-l-4 pl-3 text-center" style={{ borderColor: "#c0e640" }}>
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm text-center px-20" style={{ color: "#c0e640" }}>
              <li className="flex items-start text-left">
                <FaMapMarkerAlt style={{ color: "#c0e640" }} className="mt-1 mr-2" />
                <span>
                  Office 113, Mall of Faisalabad,<br />
                  Zia Colony Nasar Ullah Khan Town, Faisalabad, 38000
                </span>
              </li>
              <li className="flex items-start text-left">
                <FaPhone style={{ color: "#c0e640" }} className="mt-1 mr-2" />
                <span>+923364987786</span>
              </li>
              <li className="flex items-start text-left">
                <FaEnvelope style={{ color: "#c0e640" }} className="mt-1 mr-2" />
                <span>hr@broshtech.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* === Footer Bottom Section === */}
        <div className="pt-8 border-t text-center" style={{ borderColor: "#0b4e5c" }}>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <p className="text-sm" style={{ color: "#c0e640" }}>
              © {new Date().getFullYear()} BroshTech. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" style={{ color: "#c0e640" }} className="text-sm hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" style={{ color: "#c0e640" }} className="text-sm hover:text-white transition">
                Terms of Service
              </a>
              <a href="#" style={{ color: "#c0e640" }} className="text-sm hover:text-white transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
