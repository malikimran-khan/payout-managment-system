import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function EmployeeOtp() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedEmail = localStorage.getItem("employee_email");
    if (!storedEmail) {
      setError("Email not found. Please signup again.");
      return;
    }
    setEmail(storedEmail);
  }, []);

  const handleVerify = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axios.post("https://attendence-backend-production-06a7.up.railway.app/api/employee/verify-otp", {
        email,
        otp,
      });
      setMessage(res.data.message);
      setTimeout(() => {
        navigate("/employee-login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <div className="bg-gray-800 p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">🔐 Verify OTP</h2>
        {message && <p className="text-green-400 mb-3">{message}</p>}
        {error && <p className="text-red-400 mb-3">{error}</p>}
        <form onSubmit={handleVerify}>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
            className="w-full px-4 py-2 mb-4 rounded bg-gray-700 border border-gray-600 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full py-2 bg-yellow-400 text-black font-bold rounded hover:bg-yellow-300"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}
