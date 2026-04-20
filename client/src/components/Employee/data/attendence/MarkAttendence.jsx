import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SEO from '../../../SEO';

export default function MarkAttendance() {
  const webcamRef = useRef(null);
  const [image, setImage] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const TOAST_DURATION = 4000;

  const toggleCamera = () => {
    setCameraOn(true);
    setImage(null);
  };

  const showToast = (message, type = 'success') => {
    toast(message, {
      type: type,
      position: 'top-center',
      autoClose: TOAST_DURATION,
      hideProgressBar: false,
      pauseOnHover: true,
      closeOnClick: true,
      transition: Slide,
      draggable: false,
      style: {
        backgroundColor: type === 'success' ? '#d1fae5' : '#fee2e2',
        color: type === 'success' ? '#065f46' : '#991b1b',
        fontWeight: 600,
        textAlign: 'center',
        fontSize: '1rem',
      },
    });
  };

  const captureImage = async () => {
    const currentDate = new Date();
    const currentDay = currentDate.getDay(); // 0 = Sunday
    const currentHour = currentDate.getHours();

    const isWeekday = currentDay >= 1 && currentDay <= 6;
    const isInTimeRange = currentHour >= 9 && currentHour < 18;

    if (!isWeekday) {
      showToast('❌ Attendance is only allowed from Monday to Saturday.', 'error');
      setTimeout(() => navigate('/home'), TOAST_DURATION);
      return;
    }

    if (!isInTimeRange) {
      showToast('❌ Attendance is allowed between 9:00 AM and 6:00 PM.', 'error');
      setTimeout(() => navigate('/home'), TOAST_DURATION);
      return;
    }

    const screenshot = webcamRef.current.getScreenshot();
    const employeeId = localStorage.getItem('employee-id');

    if (!employeeId) {
      showToast('❌ Employee not logged in.', 'error');
      setTimeout(() => navigate('/employee-login'), TOAST_DURATION);
      return;
    }

    if (screenshot) {
      setLoading(true);
      try {
        const res = await axios.post('https://attendence-backend-production-06a7.up.railway.app/api/attendance/mark', {
          employeeId,
          image: screenshot,
        });

        showToast(res.data.message || '✅ Attendance marked.', 'success');
        setImage(screenshot);
        setTimeout(() => navigate('/home'), TOAST_DURATION);
      } catch (err) {
        const message = err?.response?.data?.message || '❌ Failed to mark attendance.';
        showToast(message, 'error');
        setTimeout(() => navigate('/home'), TOAST_DURATION);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#033a45] flex items-center justify-center px-4">
      <SEO title="Mark Attendance | BroshTech Attendance System" description="Mark your attendance easily with BroshTech attendance system. Secure, fast, and reliable attendance for employees." />
      <ToastContainer />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-xl text-white text-center"
      >
        <h2 className="text-3xl font-bold mb-2 text-[#c0e640] drop-shadow">
          📷 Mark Your Attendance
        </h2>
        <p className="text-gray-300 mb-6 text-sm">
          Just smile and capture your face. Attendance is active on weekdays from{' '}
          <span className="text-[#c0e640] font-semibold">9:00 AM to 6:00 PM</span>
        </p>

        {!cameraOn ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={toggleCamera}
            className="px-6 py-2 rounded-full bg-[#c0e640] text-[#033a45] font-semibold shadow-md hover:shadow-lg transition mb-4"
          >
            🎥 Open Camera
          </motion.button>
        ) : (
          <>
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="rounded-lg w-full border border-white/20 mb-4"
            />
            <motion.button
              whileHover={{ scale: !loading ? 1.05 : 1 }}
              whileTap={{ scale: !loading ? 0.97 : 1 }}
              onClick={captureImage}
              disabled={loading}
              className={`px-6 py-2 rounded-full font-semibold shadow-md transition ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-[#c0e640] hover:shadow-lg text-[#033a45]'
              }`}
            >
              {loading ? '⏳ Processing...' : '✅ Capture & Mark'}
            </motion.button>
          </>
        )}

        {image && (
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={image}
            alt="Captured"
            className="mt-6 rounded-lg border border-white/10 shadow-md"
          />
        )}
      </motion.div>
    </div>
  );
}
