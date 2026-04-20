import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaMoneyCheckAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

// Set salary cycle to start from the 10th of each month
const getSalaryMonth = (dateStr) => {
  const date = new Date(dateStr);
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  const adjMonth = day < 10 ? (month === 0 ? 11 : month - 1) : month;
  const adjYear = day < 10 && month === 0 ? year - 1 : year;
  return `${adjYear}-${String(adjMonth + 1).padStart(2, '0')}`;
};

export default function Salary() {
  const [groupedData, setGroupedData] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const MONTHLY_HOURS = 225;
  const END_HOUR = 18;

  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        const res = await axios.get('https://attendence-backend-production-06a7.up.railway.app/api/attendance/all');
        const records = res.data;

        const employeeMap = new Map();

        records.forEach((att) => {
          const emp = att.employeeId;
          const key = emp._id;
          const [hour] = att.time.split(':').map(Number);
          const workingHours = Math.max(0, END_HOUR - hour);
          const salaryMonth = getSalaryMonth(att.date);

          if (!employeeMap.has(key)) {
            employeeMap.set(key, {
              _id: emp._id,
              firstName: emp.firstName,
              lastName: emp.lastName,
              email: emp.email,
              salary: emp.salary,
              months: {},
            });
          }

          if (!employeeMap.get(key).months[salaryMonth]) {
            employeeMap.get(key).months[salaryMonth] = [];
          }

          employeeMap.get(key).months[salaryMonth].push({
            date: att.date,
            time: att.time,
            workingHours,
          });
        });

        setGroupedData(Array.from(employeeMap.values()));
      } catch (err) {
        setError('❌ Failed to fetch attendance data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendanceData();
  }, []);

  return (
    <div className="min-h-screen bg-[#033a45] text-white px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto bg-[#022e36] p-8 rounded-xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <FaMoneyCheckAlt className="text-[#c0e640] text-3xl bg-white p-1 rounded-full" />
          <h2 className="text-3xl font-bold tracking-wide text-[#c0e640]">
            Salary Overview
          </h2>
        </div>

        {error && <p className="text-red-400 text-center mb-4 text-sm">{error}</p>}

        {loading ? (
          <div className="flex justify-center items-center py-10">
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
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
              />
            </svg>
          </div>
        ) : groupedData.length === 0 ? (
          <p className="text-gray-300 text-center">No data exists in database.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-center text-sm border-collapse">
              <thead className="bg-[#c0e640] text-[#033a45] font-semibold">
                <tr>
                  <th className="px-4 py-2">#</th>
                  <th className="px-4 py-2">Full Name</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Month Records</th>
                </tr>
              </thead>
              <tbody>
                {groupedData.map((emp, index) => (
                  <tr
                    key={emp._id}
                    className="border-b border-[#04414f] hover:bg-[#04414f] transition text-gray-200"
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{emp.firstName} {emp.lastName}</td>
                    <td className="px-4 py-2">{emp.email}</td>
                    <td className="px-4 py-2 text-[#c0e640] font-medium">
                      {Object.keys(emp.months).sort().reverse().map((monthKey, i) => (
                        <button
                          key={i}
                          className="underline text-sm mr-3 hover:text-white"
                          onClick={() => {
                            setSelectedEmployee(emp);
                            setSelectedMonth(monthKey);
                          }}
                        >
                          {monthKey}
                        </button>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Salary Modal */}
      {selectedEmployee && selectedMonth && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white text-gray-800 w-full max-w-4xl p-6 rounded-lg shadow-lg overflow-auto max-h-[90vh]"
          >
            <h3 className="text-xl font-bold mb-4 text-center text-[#033a45]">
              💳 {selectedEmployee.firstName} {selectedEmployee.lastName} – {selectedMonth}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full table-auto text-sm text-center border-collapse">
                <thead className="bg-[#c0e640] text-[#033a45]">
                  <tr>
                    <th className="px-3 py-2 border">Date</th>
                    <th className="px-3 py-2 border">Time</th>
                    <th className="px-3 py-2 border">Hours</th>
                    <th className="px-3 py-2 border">Per Hour</th>
                    <th className="px-3 py-2 border">Day Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedEmployee.months[selectedMonth].map((att, idx) => {
                    const perHourSalary = selectedEmployee.salary / MONTHLY_HOURS;
                    const daySalary = perHourSalary * att.workingHours;
                    return (
                      <tr key={idx} className="hover:bg-[#eefaf0] text-black">
                        <td className="px-3 py-2 border">{att.date}</td>
                        <td className="px-3 py-2 border">{att.time}</td>
                        <td className="px-3 py-2 border">{att.workingHours}</td>
                        <td className="px-3 py-2 border">Rs {perHourSalary.toFixed(2)}</td>
                        <td className="px-3 py-2 border">Rs {daySalary.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="text-right mt-4 font-semibold text-[#033a45] text-lg">
              Total: Rs{' '}
              {selectedEmployee.months[selectedMonth]
                .reduce((total, att) => (
                  total + (selectedEmployee.salary / MONTHLY_HOURS) * att.workingHours
                ), 0).toFixed(2)}
            </div>

            <div className="text-center mt-6">
              <button
                onClick={() => {
                  setSelectedEmployee(null);
                  setSelectedMonth('');
                }}
                className="px-5 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
