import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaClipboardList } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Attendance() {
  const [attendanceData, setAttendanceData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalImage, setModalImage] = useState(null);
  const [searchDate, setSearchDate] = useState('');

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => new Date().toISOString().split('T')[0];

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get('https://attendence-backend-production-06a7.up.railway.app/api/attendance/all');
        const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setAttendanceData(sorted);

        // Filter today's records by default
        const today = getTodayDate();
        const todaysRecords = sorted.filter((entry) => entry.date === today);
        setFilteredData(todaysRecords);
      } catch (err) {
        setError('❌ Failed to load attendance data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  useEffect(() => {
    if (searchDate.trim() === '') {
      const today = getTodayDate();
      const todaysRecords = attendanceData.filter((entry) => entry.date === today);
      setFilteredData(todaysRecords);
    } else {
      const filtered = attendanceData.filter((entry) =>
        entry.date?.toLowerCase().includes(searchDate.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchDate, attendanceData]);

  const handleImageClick = (imgUrl) => {
    setModalImage(imgUrl);
  };

  const closeModal = () => {
    setModalImage(null);
  };

  return (
    <div className="min-h-screen bg-[#033a45] text-white py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto bg-[#022e36] p-8 rounded-xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        {/* Header and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <FaClipboardList className="text-[#c0e640] text-3xl bg-white p-1 rounded-full" />
            <h2 className="text-3xl font-bold tracking-wide text-[#c0e640]">
              Attendance Records
            </h2>
          </div>
          <input
            type="text"
            placeholder="Search by date (e.g. 2025-06-24)"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            className="px-4 py-2 text-[#FFF] rounded-full w-full sm:w-72 border border-[#c0e640] focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
          />
        </div>

        {error && <p className="text-red-400 text-center mb-4 text-sm">{error}</p>}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <svg
              className="animate-spin h-8 w-8 text-[#c0e640]"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
              ></path>
            </svg>
          </div>
        ) : filteredData.length === 0 ? (
          <p className="text-gray-300 text-center">No attendance records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead className="bg-[#c0e640] text-[#033a45] text-left">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((entry, index) => {
                  const emp = entry.employeeId || {};
                  return (
                    <tr
                      key={entry._id}
                      className="hover:bg-[#04414f] transition duration-200 text-gray-200 text-center"
                    >
                      <td className="px-4 py-3">{index + 1}</td>
                      <td className="px-4 py-3">
                        <img
                          src={entry.image}
                          alt="Capture"
                          onClick={() => handleImageClick(entry.image)}
                          className="h-12 w-12 object-cover rounded-full mx-auto border border-[#c0e640] cursor-pointer hover:scale-110 transition"
                        />
                      </td>
                      <td className="px-4 py-3">{emp.firstName} {emp.lastName}</td>
                      <td className="px-4 py-3">{emp.email}</td>
                      <td className="px-4 py-3">{entry.date}</td>
                      <td className="px-4 py-3">{entry.time}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Image Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div className="relative max-w-3xl w-full p-4">
            <img
              src={modalImage}
              alt="Full"
              className="w-full h-auto rounded-lg shadow-lg border-4 border-white"
            />
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
