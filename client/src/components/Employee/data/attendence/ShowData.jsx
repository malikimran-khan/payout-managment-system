import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SEO from '../../../SEO';

export default function ShowData() {
  const [attendanceData, setAttendanceData] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get('/api/attendance/all');
        setAttendanceData(res.data);
        console.log(res.data);
      } catch (err) {
        setError('❌ Failed to load attendance data');
        console.error(err);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <SEO title="Attendance Records | BroshTech Attendance System" description="View all employee attendance records in BroshTech attendance system. Transparent and accessible attendance data for HR and employees." />
      <div className="max-w-6xl mx-auto bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-center">📋 Attendance Records</h2>

        {error && <p className="text-red-600">{error}</p>}

        {attendanceData.length === 0 ? (
          <p className="text-center">No attendance records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border text-sm">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="border px-4 py-2">#</th>
                  <th className="border px-4 py-2">Name</th>
                  <th className="border px-4 py-2">Email</th>
                  <th className="border px-4 py-2">Image</th>
                  <th className="border px-4 py-2">Date</th>
                  <th className="border px-4 py-2">Time</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((entry, index) => {
                  const timestamp = new Date(entry.timestamp || entry.createdAt);
                  const formattedDate = timestamp.toLocaleDateString();
                  const formattedTime = timestamp.toLocaleTimeString();

                  return (
                    <tr key={entry._id} className="text-center hover:bg-gray-100">
                      <td className="border px-4 py-2">{index + 1}</td>
                      <td className="border px-4 py-2">
                        {entry.employeeId?.firstName} {entry.employeeId?.lastName}
                      </td>
                      <td className="border px-4 py-2">{entry.employeeId?.email}</td>
                      <td className="border px-4 py-2">
                        <img
                          src={entry.image}
                          alt="Captured"
                          className="h-12 w-12 object-cover rounded-full mx-auto"
                        />
                      </td>
                      <td className="border px-4 py-2">{formattedDate}</td>
                      <td className="border px-4 py-2">{formattedTime}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
