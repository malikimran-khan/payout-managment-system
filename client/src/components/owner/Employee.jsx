import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUsers, FaTrashAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Employee() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('https://attendence-backend-production-06a7.up.railway.app/api/employee/all');
      setEmployees(res.data);
    } catch (err) {
      setError('❌ Failed to load employees');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`https://attendence-backend-production-06a7.up.railway.app/api/employee/delete/${id}`);
        setEmployees(employees.filter(emp => emp._id !== id));
      } catch (err) {
        console.error('❌ Delete failed:', err);
        setError('❌ Failed to delete employee');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#033a45] text-white px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto bg-[#022e36] p-8 rounded-xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <FaUsers className="text-[#c0e640] text-3xl bg-white p-1 rounded-full" />
          <h2 className="text-3xl font-bold tracking-wide text-[#c0e640]">All Employees</h2>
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
        ) : employees.length === 0 ? (
          <p className="text-gray-300 text-center">No employees found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm text-center">
              <thead className="bg-[#c0e640] text-[#033a45]">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Salary</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, index) => (
                  <tr
                    key={emp._id}
                    className="text-gray-200 border-b border-[#04414f] hover:bg-[#04414f] transition duration-200"
                  >
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{emp.firstName} {emp.lastName}</td>
                    <td className="px-4 py-2">{emp.email}</td>
                    <td className="px-4 py-2">Rs {emp.salary}</td>
                    <td className="px-4 py-2">
                      <FaTrashAlt
                        className="text-red-500 hover:text-red-700 cursor-pointer text-lg mx-auto"
                        onClick={() => handleDelete(emp._id)}
                        title="Delete Employee"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </div>
  );
}
