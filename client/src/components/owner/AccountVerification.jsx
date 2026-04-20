import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUserCheck } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function AccountVerification() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [salaries, setSalaries] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUnverified = async () => {
      try {
        const res = await axios.get('https://attendence-backend-production-06a7.up.railway.app/api/employee/unverified');
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUnverified();
  }, []);

  const handleSalaryChange = (id, value) => {
    setSalaries({ ...salaries, [id]: value });
  };

  const handleVerify = async (id) => {
    const salary = salaries[id];
    if (!salary || isNaN(salary)) {
      setMessage('❌ Please enter a valid salary before verifying.');
      return;
    }

    try {
      const res = await axios.put(
        `https://attendence-backend-production-06a7.up.railway.app/api/employee/verify/${id}`,
        { salary }
      );
      setMessage(res.data.message);
      setUsers(users.filter((u) => u._id !== id));
      setSalaries((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    } catch (err) {
      console.error(err);
      setMessage('❌ Error verifying user');
    }
  };

  return (
    <div className="min-h-screen bg-[#033a45] text-white px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto bg-[#022e36] p-8 rounded-xl shadow-lg"
        style={{ fontFamily: `'Segoe UI', sans-serif` }}
      >
        <div className="flex items-center gap-3 mb-6 justify-center">
          <FaUserCheck className="text-[#c0e640] text-3xl bg-white p-1 rounded-full" />
          <h2 className="text-3xl font-bold tracking-wide text-[#c0e640]">
            Pending Employee Verifications
          </h2>
        </div>

        {message && (
          <p className="text-center mb-4 text-sm font-semibold text-[#c0e640]">
            {message}
          </p>
        )}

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
        ) : users.length === 0 ? (
          <p className="text-center text-gray-300">No unverified accounts found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse text-center">
              <thead className="bg-[#c0e640] text-[#033a45] font-semibold">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Salary</th>
                  <th className="px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-[#04414f] border-b border-[#04414f] text-gray-200 transition"
                  >
                    <td className="px-4 py-2">
                      {user.firstName} {user.lastName}
                    </td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        placeholder="Salary"
                        value={salaries[user._id] || ''}
                        onChange={(e) => handleSalaryChange(user._id, e.target.value)}
                        className="w-28 px-2 py-1 rounded border border-[#c0e640] bg-white text-black outline-none focus:ring-2 focus:ring-[#c0e640]"
                      />
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => handleVerify(user._id)}
                        className="bg-[#c0e640] text-[#033a45] px-4 py-1 rounded hover:brightness-110 font-semibold transition"
                      >
                        ✅ Verify
                      </button>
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
