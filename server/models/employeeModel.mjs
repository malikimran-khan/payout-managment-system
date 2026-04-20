import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  }, 
   verified:  { type: Boolean, default: false }, // 🆕 NEW FIELD
    salary:    { type: Number } , // ✅ New field
   otp: String,
  otpExpires: Date,
  isOtpVerified: { type: Boolean, default: false }

});

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;
