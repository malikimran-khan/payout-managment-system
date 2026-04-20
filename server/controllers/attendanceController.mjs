import Attendance from '../models/attendanceModel.mjs';
import { publicIpv4 } from 'public-ip';
import moment from 'moment-timezone'; // Install via: npm install moment-timezone


export const markAttendance = async (req, res) => {
  try {
    const { employeeId, image } = req.body;

    if (!employeeId || !image) {
      return res.status(400).json({ message: 'Employee ID and image are required.' });
    }

    const now = moment().tz('Asia/Karachi');

    // Check if the employee has marked attendance in the last 12 hours
    const lastAttendance = await Attendance.findOne({ employeeId })
      .sort({ createdAt: -1 });

    if (lastAttendance) {
      const lastTime = moment(lastAttendance.createdAt).tz('Asia/Karachi');
      const diffInHours = moment.duration(now.diff(lastTime)).asHours();
       console.log(diffInHours)

      if (diffInHours < 12) {
        return res.status(400).json({
          message: `❌ You can only mark attendance once every 12 hours. Please try again later.`,
        });
      }
    }

    // Save new attendance
    const attendance = await Attendance.create({
      employeeId,
      image,
      date: now.format('YYYY-MM-DD'),
      time: now.format('HH:mm:ss'),
    });

    res.status(201).json({
      message: '✅ Attendance marked successfully.',
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: '❌ Server error while marking attendance.',
      error: error.message,
    });
  }
};



export const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().populate('employeeId', '-password');
    res.status(200).json(records);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch attendance data', error: err.message });
  }
};


export const checkAttendance = async (req, res) => {
  console.log("api hit");

  const ALLOWED_PUBLIC_IP = "58.65.221.134"; // your actual office IP

  // Get client IP
  const clientIp = req.headers["x-forwarded-for"]?.split(",")[0] || req.connection.remoteAddress;

  console.log("Client Public IP:", clientIp);

  if (!clientIp.includes(ALLOWED_PUBLIC_IP)) {
    console.log("❌ Access denied: Not from allowed network.");
    return res.status(403).json({ message: `Access denied. Please connect to the office internet. Your IP is ${clientIp}` });
  }

  res.status(200).json({ message: `✅ Connected to office network from ${clientIp}` });
};


