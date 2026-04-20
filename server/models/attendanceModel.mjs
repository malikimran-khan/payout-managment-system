import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    image: {
      type: String,
    },
    date: {
      type: String, // e.g. "2025-06-19"
    },
    time: {
      type: String, // e.g. "13:47:12"
    },
  },
  {
    timestamps: true, // ✅ This adds createdAt and updatedAt automatically
  }
);

const Attendance = mongoose.model('Attendance', attendanceSchema);
export default Attendance;
