import Employee from '../models/employeeModel.mjs';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Attendance from '../models/attendanceModel.mjs';
import nodemailer from 'nodemailer';
import crypto from 'crypto';

export const registerEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;
    if (!firstName || !lastName || !email || !password || !confirmPassword)
      return res.status(400).json({ message: 'All fields are required' });
    if (password !== confirmPassword)
      return res.status(400).json({ message: 'Passwords do not match' });
    const existing = await Employee.findOne({ email });
    if (existing)
      return res.status(409).json({ message: 'Employee already exists' });
    const hashedPassword = await bcrypt.hash(password, 10);
    // 🔐 Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    const employee = await Employee.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      otp,
      otpExpires,
      isOtpVerified: false
    });
    // 📧 Send OTP via Email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // sender email
        pass: process.env.EMAIL_PASS
      }
    });
    
   await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: email,
  subject: 'Your OTP Code',
  html: `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2 style="font-size: 28px; color: #333;">🔐 Your OTP Code</h2>
      <p style="font-size: 22px; font-weight: bold; color: #2b2b2b; margin-top: 20px;">
        ${otp}
      </p>
      <p style="margin-top: 10px; font-size: 16px; color: #555;">
        This code will expire in <strong>10 minutes</strong>. Please do not share this code with anyone.
      </p>
<p style="margin-top: 30px; font-size: 18px; color: #00cc66; font-weight: 600;">
  ☁️ — BroshTech Security Team
</p>
    </div>
  `
});


    res.status(201).json({ message: 'Signup successful. OTP sent to email.' });

  } catch (error) {
    res.status(500).json({ message: 'Signup failed', error: error.message });
  }
};

export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  
  const employee = await Employee.findOne({ email });
  if (!employee)
    return res.status(404).json({ message: 'User not found' });
  if (employee.isOtpVerified)
    return res.status(400).json({ message: 'Already verified' });
  if (employee.otp !== otp || employee.otpExpires < Date.now()) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }
  employee.isOtpVerified = true;
  employee.otp = undefined;
  employee.otpExpires = undefined;
  await employee.save();
  res.status(200).json({ message: 'OTP verified. Awaiting admin approval.' });
};

export const loginEmployee = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Step 1: Check required fields
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    // Step 2: Find user
    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    // // Step 3: OTP verification check
    // if (!employee.isOtpVerified) {
    //   return res.status(403).json({ message: 'OTP verification required' });
    // }
    // Step 4: Admin verification check
    if (!employee.verified) {
      return res.status(403).json({ message: 'Account not verified by admin yet' });
    }
    // Step 5: Check password
    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    // Step 6: Generate JWT Token
    const token = jwt.sign(
      { id: employee._id },
      process.env.JWT_SECRET || 'mysecretkey',
      { expiresIn: '1h' }
    );

    // Step 7: Return success response
    res.status(200).json({
      message: '✅ Login successful',
      token,
      id: employee._id,
      name: `${employee.firstName} ${employee.lastName}`,
      email: employee.email
    });

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: '❌ Server error', error: error.message });
  }
};





export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).select('-password');
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().select('-password'); // Don't return passwords
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// controllers/employeeController.js

// Get all unverified employees
export const getUnverifiedEmployees = async (req, res) => {
  try {
    const unverified = await Employee.find({ verified: false }).select('-password');
    res.status(200).json(unverified);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch unverified users', error: err.message });
  }
};


// Admin verifies employee by ID
export const verifyEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { salary } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      id,
      { verified: true, salary },
      { new: true }
    );

    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    res.status(200).json({ message: '✅ Employee verified with salary added', employee });
  } catch (err) {
    res.status(500).json({ message: '❌ Verification failed', error: err.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    // Delete employee
    const deletedEmployee = await Employee.findByIdAndDelete(id);
    if (!deletedEmployee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    // Delete all attendance records for this employee
    await Attendance.deleteMany({ employeeId: id });

    res.status(200).json({ message: 'Employee and related records deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete employee and records', error: err.message });
  }
};

